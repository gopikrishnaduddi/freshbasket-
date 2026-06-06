-- ===========================================
-- FreshBasket Database Functions
-- Migration: 003_functions
-- ===========================================

-- ===========================================
-- Full-text search for products
-- ===========================================
CREATE OR REPLACE FUNCTION public.search_products(search_query TEXT, result_limit INTEGER DEFAULT 20)
RETURNS SETOF public.products AS $$
BEGIN
  RETURN QUERY
  SELECT *
  FROM public.products
  WHERE status = 'active'
    AND (
      name ILIKE '%' || search_query || '%'
      OR description ILIKE '%' || search_query || '%'
      OR short_description ILIKE '%' || search_query || '%'
      OR search_query ILIKE ANY(tags)
    )
  ORDER BY
    CASE WHEN name ILIKE search_query || '%' THEN 0
         WHEN name ILIKE '%' || search_query || '%' THEN 1
         ELSE 2
    END,
    rating_avg DESC,
    is_bestseller DESC
  LIMIT result_limit;
END;
$$ LANGUAGE plpgsql STABLE;

-- ===========================================
-- Get product recommendations (same category)
-- ===========================================
CREATE OR REPLACE FUNCTION public.get_product_recommendations(
  target_product_id UUID,
  result_limit INTEGER DEFAULT 10
)
RETURNS SETOF public.products AS $$
BEGIN
  RETURN QUERY
  SELECT p.*
  FROM public.products p
  WHERE p.status = 'active'
    AND p.id != target_product_id
    AND p.category_id = (
      SELECT category_id FROM public.products WHERE id = target_product_id
    )
  ORDER BY p.is_bestseller DESC, p.rating_avg DESC, RANDOM()
  LIMIT result_limit;
END;
$$ LANGUAGE plpgsql STABLE;

-- ===========================================
-- Validate and apply coupon
-- ===========================================
CREATE OR REPLACE FUNCTION public.validate_coupon(
  coupon_code TEXT,
  order_total NUMERIC
)
RETURNS TABLE (
  is_valid BOOLEAN,
  coupon_id UUID,
  discount_amount NUMERIC,
  error_message TEXT
) AS $$
DECLARE
  v_coupon RECORD;
  v_discount NUMERIC;
BEGIN
  -- Find the coupon
  SELECT * INTO v_coupon
  FROM public.coupons
  WHERE code = UPPER(coupon_code)
    AND is_active = true
    AND NOW() BETWEEN starts_at AND expires_at;

  IF NOT FOUND THEN
    RETURN QUERY SELECT false, NULL::UUID, 0::NUMERIC, 'Invalid or expired coupon code'::TEXT;
    RETURN;
  END IF;

  -- Check usage limit
  IF v_coupon.usage_limit IS NOT NULL AND v_coupon.used_count >= v_coupon.usage_limit THEN
    RETURN QUERY SELECT false, NULL::UUID, 0::NUMERIC, 'Coupon usage limit reached'::TEXT;
    RETURN;
  END IF;

  -- Check minimum order
  IF order_total < v_coupon.min_order THEN
    RETURN QUERY SELECT false, NULL::UUID, 0::NUMERIC,
      format('Minimum order amount is ₹%s', v_coupon.min_order)::TEXT;
    RETURN;
  END IF;

  -- Calculate discount
  IF v_coupon.type = 'percentage' THEN
    v_discount := (order_total * v_coupon.value) / 100;
    IF v_coupon.max_discount IS NOT NULL AND v_discount > v_coupon.max_discount THEN
      v_discount := v_coupon.max_discount;
    END IF;
  ELSE
    v_discount := v_coupon.value;
  END IF;

  -- Don't discount more than order total
  IF v_discount > order_total THEN
    v_discount := order_total;
  END IF;

  RETURN QUERY SELECT true, v_coupon.id, ROUND(v_discount, 2), NULL::TEXT;
END;
$$ LANGUAGE plpgsql STABLE;

-- ===========================================
-- Update inventory with stock check
-- ===========================================
CREATE OR REPLACE FUNCTION public.update_inventory_stock(
  p_product_id UUID,
  p_quantity INTEGER,
  p_operation TEXT DEFAULT 'decrease' -- 'decrease' or 'increase'
)
RETURNS TABLE (
  success BOOLEAN,
  remaining_stock INTEGER,
  error_message TEXT
) AS $$
DECLARE
  v_inventory RECORD;
  v_new_quantity INTEGER;
BEGIN
  -- Lock the inventory row
  SELECT * INTO v_inventory
  FROM public.inventory
  WHERE product_id = p_product_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN QUERY SELECT false, 0, 'Product not found in inventory'::TEXT;
    RETURN;
  END IF;

  IF p_operation = 'decrease' THEN
    v_new_quantity := v_inventory.stock_quantity - p_quantity;
    IF v_new_quantity < 0 THEN
      RETURN QUERY SELECT false, v_inventory.stock_quantity, 'Insufficient stock'::TEXT;
      RETURN;
    END IF;
  ELSE
    v_new_quantity := v_inventory.stock_quantity + p_quantity;
  END IF;

  -- Update stock and status
  UPDATE public.inventory
  SET
    stock_quantity = v_new_quantity,
    status = CASE
      WHEN v_new_quantity = 0 THEN 'out_of_stock'
      WHEN v_new_quantity <= low_stock_threshold THEN 'low_stock'
      ELSE 'in_stock'
    END
  WHERE product_id = p_product_id;

  -- Update product status if out of stock
  IF v_new_quantity = 0 THEN
    UPDATE public.products SET status = 'out_of_stock' WHERE id = p_product_id;
  ELSIF p_operation = 'increase' THEN
    UPDATE public.products SET status = 'active' WHERE id = p_product_id AND status = 'out_of_stock';
  END IF;

  RETURN QUERY SELECT true, v_new_quantity, NULL::TEXT;
END;
$$ LANGUAGE plpgsql;

-- ===========================================
-- Update product rating after review
-- ===========================================
CREATE OR REPLACE FUNCTION public.update_product_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.products
  SET
    rating_avg = (
      SELECT COALESCE(AVG(rating), 0)
      FROM public.reviews
      WHERE product_id = COALESCE(NEW.product_id, OLD.product_id)
        AND is_approved = true
    ),
    rating_count = (
      SELECT COUNT(*)
      FROM public.reviews
      WHERE product_id = COALESCE(NEW.product_id, OLD.product_id)
        AND is_approved = true
    )
  WHERE id = COALESCE(NEW.product_id, OLD.product_id);

  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_product_rating_on_review
AFTER INSERT OR UPDATE OR DELETE ON public.reviews
FOR EACH ROW
EXECUTE FUNCTION public.update_product_rating();

-- ===========================================
-- Admin dashboard stats
-- ===========================================
CREATE OR REPLACE FUNCTION public.get_admin_dashboard_stats()
RETURNS TABLE (
  total_orders BIGINT,
  total_revenue NUMERIC,
  total_customers BIGINT,
  total_products BIGINT,
  pending_orders BIGINT,
  today_orders BIGINT,
  today_revenue NUMERIC,
  low_stock_count BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    (SELECT COUNT(*) FROM public.orders)::BIGINT,
    (SELECT COALESCE(SUM(total), 0) FROM public.orders WHERE status != 'cancelled')::NUMERIC,
    (SELECT COUNT(*) FROM public.users WHERE role = 'customer')::BIGINT,
    (SELECT COUNT(*) FROM public.products WHERE status = 'active')::BIGINT,
    (SELECT COUNT(*) FROM public.orders WHERE status = 'pending')::BIGINT,
    (SELECT COUNT(*) FROM public.orders WHERE DATE(created_at) = CURRENT_DATE)::BIGINT,
    (SELECT COALESCE(SUM(total), 0) FROM public.orders WHERE DATE(created_at) = CURRENT_DATE AND status != 'cancelled')::NUMERIC,
    (SELECT COUNT(*) FROM public.inventory WHERE status IN ('low_stock', 'out_of_stock'))::BIGINT;
END;
$$ LANGUAGE plpgsql STABLE;

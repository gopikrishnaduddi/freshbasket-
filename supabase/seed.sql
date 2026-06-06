-- ===========================================
-- FreshBasket Seed Data
-- ===========================================

-- ===========================================
-- CATEGORIES (8 categories)
-- ===========================================
INSERT INTO public.categories (id, name, slug, description, icon_name, sort_order) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'Vegetables', 'vegetables', 'Fresh farm vegetables delivered daily', 'Carrot', 1),
  ('c1000000-0000-0000-0000-000000000002', 'Fruits', 'fruits', 'Seasonal and exotic fresh fruits', 'Apple', 2),
  ('c1000000-0000-0000-0000-000000000003', 'Groceries', 'groceries', 'Daily essentials and staples', 'ShoppingBasket', 3),
  ('c1000000-0000-0000-0000-000000000004', 'Dairy & Eggs', 'dairy-eggs', 'Farm-fresh dairy products and eggs', 'Milk', 4),
  ('c1000000-0000-0000-0000-000000000005', 'Beverages', 'beverages', 'Juices, drinks, tea, and coffee', 'Coffee', 5),
  ('c1000000-0000-0000-0000-000000000006', 'Household', 'household', 'Cleaning supplies and household essentials', 'Home', 6),
  ('c1000000-0000-0000-0000-000000000007', 'Snacks', 'snacks', 'Chips, namkeen, biscuits, and more', 'Cookie', 7),
  ('c1000000-0000-0000-0000-000000000008', 'Personal Care', 'personal-care', 'Health, hygiene, and beauty products', 'Heart', 8);

-- ===========================================
-- SUBCATEGORIES
-- ===========================================
INSERT INTO public.subcategories (id, category_id, name, slug, sort_order) VALUES
  -- Vegetables
  ('s1000000-0000-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000001', 'Leafy Greens', 'leafy-greens', 1),
  ('s1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000001', 'Root Vegetables', 'root-vegetables', 2),
  ('s1000000-0000-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000001', 'Exotic Vegetables', 'exotic-vegetables', 3),
  -- Fruits
  ('s1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000002', 'Seasonal Fruits', 'seasonal-fruits', 1),
  ('s1000000-0000-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000002', 'Exotic Fruits', 'exotic-fruits', 2),
  ('s1000000-0000-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000002', 'Dry Fruits', 'dry-fruits', 3),
  -- Groceries
  ('s1000000-0000-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000003', 'Rice & Atta', 'rice-atta', 1),
  ('s1000000-0000-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000003', 'Dals & Pulses', 'dals-pulses', 2),
  ('s1000000-0000-0000-0000-000000000009', 'c1000000-0000-0000-0000-000000000003', 'Oils & Ghee', 'oils-ghee', 3),
  ('s1000000-0000-0000-0000-000000000010', 'c1000000-0000-0000-0000-000000000003', 'Spices & Masalas', 'spices-masalas', 4),
  -- Dairy
  ('s1000000-0000-0000-0000-000000000011', 'c1000000-0000-0000-0000-000000000004', 'Milk', 'milk', 1),
  ('s1000000-0000-0000-0000-000000000012', 'c1000000-0000-0000-0000-000000000004', 'Curd & Yogurt', 'curd-yogurt', 2),
  ('s1000000-0000-0000-0000-000000000013', 'c1000000-0000-0000-0000-000000000004', 'Cheese & Butter', 'cheese-butter', 3),
  -- Beverages
  ('s1000000-0000-0000-0000-000000000014', 'c1000000-0000-0000-0000-000000000005', 'Tea & Coffee', 'tea-coffee', 1),
  ('s1000000-0000-0000-0000-000000000015', 'c1000000-0000-0000-0000-000000000005', 'Juices', 'juices', 2),
  ('s1000000-0000-0000-0000-000000000016', 'c1000000-0000-0000-0000-000000000005', 'Soft Drinks', 'soft-drinks', 3),
  -- Household
  ('s1000000-0000-0000-0000-000000000017', 'c1000000-0000-0000-0000-000000000006', 'Cleaning', 'cleaning', 1),
  ('s1000000-0000-0000-0000-000000000018', 'c1000000-0000-0000-0000-000000000006', 'Detergents', 'detergents', 2),
  -- Snacks
  ('s1000000-0000-0000-0000-000000000019', 'c1000000-0000-0000-0000-000000000007', 'Chips & Crisps', 'chips-crisps', 1),
  ('s1000000-0000-0000-0000-000000000020', 'c1000000-0000-0000-0000-000000000007', 'Biscuits', 'biscuits', 2),
  -- Personal Care
  ('s1000000-0000-0000-0000-000000000021', 'c1000000-0000-0000-0000-000000000008', 'Bath & Body', 'bath-body', 1),
  ('s1000000-0000-0000-0000-000000000022', 'c1000000-0000-0000-0000-000000000008', 'Hair Care', 'hair-care', 2);

-- ===========================================
-- PRODUCTS (80+ products)
-- ===========================================

-- --- VEGETABLES ---
INSERT INTO public.products (id, name, slug, description, short_description, category_id, subcategory_id, price, sale_price, unit, weight, is_organic, is_bestseller, is_featured, rating_avg, rating_count, tags) VALUES
  ('p1000000-0000-0000-0000-000000000001', 'Fresh Spinach (Palak)', 'fresh-spinach-palak', 'Farm-fresh spinach leaves, rich in iron and vitamins. Perfect for palak paneer, smoothies, and salads. Sourced directly from local farms.', 'Rich in iron, farm-fresh', 'c1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000001', 30, 25, 'bunch', '250g', true, true, true, 4.5, 128, ARRAY['spinach', 'palak', 'leafy', 'iron']),
  ('p1000000-0000-0000-0000-000000000002', 'Organic Tomatoes', 'organic-tomatoes', 'Juicy, vine-ripened organic tomatoes. Great for curries, salads, and sauces. Naturally grown without pesticides.', 'Vine-ripened, pesticide-free', 'c1000000-0000-0000-0000-000000000001', NULL, 45, 38, 'kg', '500g', true, true, true, 4.3, 256, ARRAY['tomato', 'organic', 'salad']),
  ('p1000000-0000-0000-0000-000000000003', 'Green Capsicum', 'green-capsicum', 'Crunchy green bell peppers, perfect for stir-fries, salads, and stuffed recipes.', 'Crunchy and fresh', 'c1000000-0000-0000-0000-000000000001', NULL, 35, NULL, 'piece', '200g', false, false, false, 4.1, 89, ARRAY['capsicum', 'pepper', 'bell pepper']),
  ('p1000000-0000-0000-0000-000000000004', 'Fresh Coriander (Dhaniya)', 'fresh-coriander', 'Aromatic fresh coriander leaves for garnishing and flavoring your dishes.', 'Aromatic, freshly cut', 'c1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000001', 15, 10, 'bunch', '100g', false, true, false, 4.6, 310, ARRAY['coriander', 'dhaniya', 'garnish', 'herbs']),
  ('p1000000-0000-0000-0000-000000000005', 'Potato (Aloo)', 'potato-aloo', 'Premium quality potatoes, ideal for every Indian dish. Clean and sorted.', 'Versatile staple vegetable', 'c1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000002', 40, 35, 'kg', '1kg', false, true, true, 4.4, 520, ARRAY['potato', 'aloo', 'staple']),
  ('p1000000-0000-0000-0000-000000000006', 'Onion (Pyaaz)', 'onion-pyaaz', 'Fresh red onions, essential for every kitchen. Firm texture with strong flavor.', 'Kitchen essential', 'c1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000002', 35, 30, 'kg', '1kg', false, true, true, 4.2, 680, ARRAY['onion', 'pyaaz', 'essential']),
  ('p1000000-0000-0000-0000-000000000007', 'Carrot (Gajar)', 'carrot-gajar', 'Sweet and crunchy orange carrots. Great for salads, juices, and halwa.', 'Sweet and crunchy', 'c1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000002', 50, 42, 'kg', '500g', false, false, false, 4.3, 190, ARRAY['carrot', 'gajar', 'root']),
  ('p1000000-0000-0000-0000-000000000008', 'Broccoli', 'broccoli', 'Imported fresh broccoli florets, rich in fiber and vitamins. Steam, stir-fry, or enjoy raw.', 'Nutrient-rich superfood', 'c1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000003', 85, 72, 'piece', '300g', false, false, true, 4.0, 78, ARRAY['broccoli', 'exotic', 'superfood']),
  ('p1000000-0000-0000-0000-000000000009', 'Cucumber (Kheera)', 'cucumber-kheera', 'Cool and refreshing cucumbers, perfect for salads and raita.', 'Cool and refreshing', 'c1000000-0000-0000-0000-000000000001', NULL, 30, 25, 'kg', '500g', false, false, false, 4.1, 145, ARRAY['cucumber', 'kheera', 'salad']),
  ('p1000000-0000-0000-0000-000000000010', 'Lady Finger (Bhindi)', 'lady-finger-bhindi', 'Tender and fresh okra. Ideal for bhindi masala, fry, and curries.', 'Tender and fresh', 'c1000000-0000-0000-0000-000000000001', NULL, 45, 40, 'kg', '500g', false, false, false, 4.2, 167, ARRAY['okra', 'bhindi', 'lady finger']),

  -- --- FRUITS ---
  ('p1000000-0000-0000-0000-000000000011', 'Shimla Apple', 'shimla-apple', 'Premium Shimla apples with a perfect balance of sweet and tart. Rich in antioxidants.', 'Premium Himalayan apples', 'c1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000004', 180, 149, 'kg', '1kg', false, true, true, 4.5, 340, ARRAY['apple', 'shimla', 'fruit']),
  ('p1000000-0000-0000-0000-000000000012', 'Banana (Robusta)', 'banana-robusta', 'Fresh yellow bananas, a great source of potassium and instant energy.', 'Energy-packed fruit', 'c1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000004', 45, 39, 'dozen', '1 dozen', false, true, true, 4.6, 890, ARRAY['banana', 'energy', 'fruit']),
  ('p1000000-0000-0000-0000-000000000013', 'Alphonso Mango', 'alphonso-mango', 'King of mangoes! Premium Alphonso mangoes from Ratnagiri. Sweet, aromatic, and pulpy.', 'King of Mangoes', 'c1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000004', 450, 399, 'kg', '1kg', false, true, true, 4.8, 230, ARRAY['mango', 'alphonso', 'seasonal']),
  ('p1000000-0000-0000-0000-000000000014', 'Watermelon (Tarbooz)', 'watermelon-tarbooz', 'Sweet and juicy seedless watermelon. Perfect summer refreshment.', 'Summer refresher', 'c1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000004', 55, 45, 'kg', '2-3kg', false, false, false, 4.2, 156, ARRAY['watermelon', 'summer', 'tarbooz']),
  ('p1000000-0000-0000-0000-000000000015', 'Pomegranate (Anar)', 'pomegranate-anar', 'Ruby red pomegranate seeds bursting with antioxidants and flavor.', 'Antioxidant powerhouse', 'c1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000004', 160, 139, 'kg', '500g', false, false, true, 4.4, 198, ARRAY['pomegranate', 'anar', 'antioxidant']),
  ('p1000000-0000-0000-0000-000000000016', 'Dragon Fruit', 'dragon-fruit', 'Exotic dragon fruit with vibrant pink skin and speckled white flesh. Mild, sweet taste.', 'Exotic superfruit', 'c1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000005', 120, 99, 'piece', '1 piece', false, false, true, 4.1, 67, ARRAY['dragon fruit', 'exotic', 'superfruit']),
  ('p1000000-0000-0000-0000-000000000017', 'Kiwi (Imported)', 'kiwi-imported', 'Tangy and sweet kiwi fruit from New Zealand. Rich in Vitamin C.', 'Vitamin C rich', 'c1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000005', 180, 155, 'pack', '3 pieces', false, false, false, 4.3, 95, ARRAY['kiwi', 'imported', 'vitamin c']),
  ('p1000000-0000-0000-0000-000000000018', 'Premium Cashews', 'premium-cashews', 'Whole premium cashew nuts. Perfectly roasted and lightly salted.', 'Premium whole cashews', 'c1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000006', 380, 329, 'pack', '250g', false, true, false, 4.7, 245, ARRAY['cashew', 'dry fruit', 'nuts']),
  ('p1000000-0000-0000-0000-000000000019', 'California Almonds', 'california-almonds', 'Premium quality California almonds. Raw, unsalted, and perfect for daily nutrition.', 'Raw California almonds', 'c1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000006', 350, 299, 'pack', '250g', false, true, false, 4.6, 312, ARRAY['almond', 'badam', 'dry fruit']),
  ('p1000000-0000-0000-0000-000000000020', 'Papaya', 'papaya', 'Sweet, ripe papaya. Excellent for digestion and skin health.', 'Digestion-friendly fruit', 'c1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000004', 60, 49, 'piece', '1 piece', false, false, false, 4.0, 112, ARRAY['papaya', 'digestion', 'fruit']),

  -- --- GROCERIES ---
  ('p1000000-0000-0000-0000-000000000021', 'India Gate Basmati Rice', 'india-gate-basmati-rice', 'Premium aged basmati rice with long grains. Perfect for biryani and pulao.', 'Premium long-grain basmati', 'c1000000-0000-0000-0000-000000000003', 's1000000-0000-0000-0000-000000000007', 450, 399, 'pack', '5kg', false, true, true, 4.7, 456, ARRAY['rice', 'basmati', 'india gate']),
  ('p1000000-0000-0000-0000-000000000022', 'Aashirvaad Whole Wheat Atta', 'aashirvaad-atta', 'India''s most trusted atta brand. Makes soft and fluffy rotis every time.', 'Soft roti guaranteed', 'c1000000-0000-0000-0000-000000000003', 's1000000-0000-0000-0000-000000000007', 280, 245, 'pack', '5kg', false, true, true, 4.6, 678, ARRAY['atta', 'wheat', 'flour', 'aashirvaad']),
  ('p1000000-0000-0000-0000-000000000023', 'Toor Dal (Arhar)', 'toor-dal-arhar', 'Premium quality toor dal. Clean, sorted, and ready to cook.', 'Premium polished toor', 'c1000000-0000-0000-0000-000000000003', 's1000000-0000-0000-0000-000000000008', 160, 139, 'kg', '1kg', false, true, false, 4.4, 345, ARRAY['dal', 'toor', 'arhar', 'pulses']),
  ('p1000000-0000-0000-0000-000000000024', 'Moong Dal', 'moong-dal', 'Yellow moong dal, rich in protein. Quick cooking and easy to digest.', 'Protein-rich yellow moong', 'c1000000-0000-0000-0000-000000000003', 's1000000-0000-0000-0000-000000000008', 140, 125, 'kg', '1kg', false, false, false, 4.3, 210, ARRAY['dal', 'moong', 'protein']),
  ('p1000000-0000-0000-0000-000000000025', 'Fortune Sunflower Oil', 'fortune-sunflower-oil', 'Light and healthy sunflower oil for everyday cooking. Enriched with Vitamin E.', 'Heart-healthy cooking oil', 'c1000000-0000-0000-0000-000000000003', 's1000000-0000-0000-0000-000000000009', 180, 159, 'bottle', '1L', false, true, false, 4.2, 289, ARRAY['oil', 'sunflower', 'cooking']),
  ('p1000000-0000-0000-0000-000000000026', 'Pure Desi Ghee', 'pure-desi-ghee', 'Traditional hand-churned pure desi ghee. Rich aroma and taste.', 'Hand-churned, pure', 'c1000000-0000-0000-0000-000000000003', 's1000000-0000-0000-0000-000000000009', 550, 489, 'jar', '500ml', false, true, true, 4.8, 567, ARRAY['ghee', 'desi ghee', 'pure']),
  ('p1000000-0000-0000-0000-000000000027', 'MDH Garam Masala', 'mdh-garam-masala', 'Authentic blend of premium spices. Adds rich flavor to any dish.', 'Authentic spice blend', 'c1000000-0000-0000-0000-000000000003', 's1000000-0000-0000-0000-000000000010', 85, 72, 'pack', '100g', false, true, false, 4.5, 890, ARRAY['masala', 'spices', 'mdh']),
  ('p1000000-0000-0000-0000-000000000028', 'Turmeric Powder (Haldi)', 'turmeric-powder-haldi', 'Premium quality turmeric powder with high curcumin content. Pure and unadulterated.', 'High curcumin content', 'c1000000-0000-0000-0000-000000000003', 's1000000-0000-0000-0000-000000000010', 60, 49, 'pack', '200g', true, false, false, 4.4, 345, ARRAY['turmeric', 'haldi', 'spice']),
  ('p1000000-0000-0000-0000-000000000029', 'Red Chilli Powder', 'red-chilli-powder', 'Hot and vibrant red chilli powder. Adds heat and color to your recipes.', 'Hot and vibrant', 'c1000000-0000-0000-0000-000000000003', 's1000000-0000-0000-0000-000000000010', 70, 59, 'pack', '200g', false, false, false, 4.3, 267, ARRAY['chilli', 'mirch', 'spice']),
  ('p1000000-0000-0000-0000-000000000030', 'Sugar (Cheeni)', 'sugar-cheeni', 'Fine grain white sugar for everyday use in cooking and beverages.', 'Fine grain white sugar', 'c1000000-0000-0000-0000-000000000003', NULL, 48, 42, 'kg', '1kg', false, false, false, 4.0, 178, ARRAY['sugar', 'cheeni', 'sweetener']),

  -- --- DAIRY & EGGS ---
  ('p1000000-0000-0000-0000-000000000031', 'Amul Taaza Toned Milk', 'amul-taaza-milk', 'Pasteurized toned milk by Amul. Fresh, nutritious, and perfect for daily consumption.', 'Fresh pasteurized milk', 'c1000000-0000-0000-0000-000000000004', 's1000000-0000-0000-0000-000000000011', 30, 27, 'pack', '500ml', false, true, true, 4.5, 1200, ARRAY['milk', 'amul', 'dairy']),
  ('p1000000-0000-0000-0000-000000000032', 'Full Cream Milk', 'full-cream-milk', 'Rich and creamy full cream milk. Perfect for tea, coffee, and cooking.', 'Rich and creamy', 'c1000000-0000-0000-0000-000000000004', 's1000000-0000-0000-0000-000000000011', 36, 32, 'pack', '500ml', false, false, false, 4.3, 560, ARRAY['milk', 'full cream', 'dairy']),
  ('p1000000-0000-0000-0000-000000000033', 'Fresh Curd (Dahi)', 'fresh-curd-dahi', 'Thick, creamy fresh curd made from pasteurized milk. Set curd with natural taste.', 'Thick and creamy', 'c1000000-0000-0000-0000-000000000004', 's1000000-0000-0000-0000-000000000012', 35, 30, 'cup', '400g', false, true, false, 4.4, 450, ARRAY['curd', 'dahi', 'yogurt']),
  ('p1000000-0000-0000-0000-000000000034', 'Greek Yogurt', 'greek-yogurt', 'High-protein Greek yogurt. Thick, creamy, and perfect for fitness enthusiasts.', 'High-protein, thick', 'c1000000-0000-0000-0000-000000000004', 's1000000-0000-0000-0000-000000000012', 80, 69, 'cup', '200g', false, false, true, 4.2, 134, ARRAY['yogurt', 'greek', 'protein']),
  ('p1000000-0000-0000-0000-000000000035', 'Amul Butter', 'amul-butter', 'Utterly Butterly Delicious! Amul''s iconic salted butter for bread and cooking.', 'Utterly butterly delicious', 'c1000000-0000-0000-0000-000000000004', 's1000000-0000-0000-0000-000000000013', 56, 49, 'pack', '100g', false, true, true, 4.7, 890, ARRAY['butter', 'amul', 'dairy']),
  ('p1000000-0000-0000-0000-000000000036', 'Mozzarella Cheese', 'mozzarella-cheese', 'Stretchy, melty mozzarella cheese. Perfect for pizzas, pasta, and sandwiches.', 'Stretchy, melty cheese', 'c1000000-0000-0000-0000-000000000004', 's1000000-0000-0000-0000-000000000013', 120, 99, 'pack', '200g', false, false, false, 4.3, 234, ARRAY['cheese', 'mozzarella', 'pizza']),
  ('p1000000-0000-0000-0000-000000000037', 'Farm Fresh Eggs', 'farm-fresh-eggs', 'Free-range farm fresh eggs. Rich in protein and omega-3.', 'Free-range, protein-rich', 'c1000000-0000-0000-0000-000000000004', NULL, 90, 79, 'tray', '12 eggs', false, true, false, 4.5, 678, ARRAY['eggs', 'protein', 'farm fresh']),
  ('p1000000-0000-0000-0000-000000000038', 'Paneer (Cottage Cheese)', 'paneer-cottage-cheese', 'Fresh, soft paneer made from full cream milk. Ready to cook for any dish.', 'Fresh, soft paneer', 'c1000000-0000-0000-0000-000000000004', NULL, 90, 79, 'pack', '200g', false, true, true, 4.6, 567, ARRAY['paneer', 'cottage cheese', 'protein']),

  -- --- BEVERAGES ---
  ('p1000000-0000-0000-0000-000000000039', 'Tata Tea Gold', 'tata-tea-gold', 'India''s favorite premium tea. 15% long leaves for richer, stronger taste.', 'Premium tea with long leaves', 'c1000000-0000-0000-0000-000000000005', 's1000000-0000-0000-0000-000000000014', 250, 219, 'pack', '500g', false, true, true, 4.5, 890, ARRAY['tea', 'tata', 'chai']),
  ('p1000000-0000-0000-0000-000000000040', 'Nescafe Gold Coffee', 'nescafe-gold-coffee', 'Premium instant coffee with a smooth, rich taste. Perfect morning pick-me-up.', 'Smooth, rich instant coffee', 'c1000000-0000-0000-0000-000000000005', 's1000000-0000-0000-0000-000000000014', 450, 399, 'jar', '200g', false, true, false, 4.6, 456, ARRAY['coffee', 'nescafe', 'instant']),
  ('p1000000-0000-0000-0000-000000000041', 'Real Mixed Fruit Juice', 'real-mixed-fruit-juice', 'No added sugar fruit juice blend. Made from real fruit pulp.', 'Real fruit, no added sugar', 'c1000000-0000-0000-0000-000000000005', 's1000000-0000-0000-0000-000000000015', 110, 95, 'pack', '1L', false, false, false, 4.1, 234, ARRAY['juice', 'fruit', 'real']),
  ('p1000000-0000-0000-0000-000000000042', 'Tropicana Orange Juice', 'tropicana-orange-juice', '100% pure orange juice. Not from concentrate. Vitamin C rich.', '100% pure orange juice', 'c1000000-0000-0000-0000-000000000005', 's1000000-0000-0000-0000-000000000015', 120, 99, 'pack', '1L', false, false, false, 4.3, 189, ARRAY['juice', 'orange', 'tropicana']),
  ('p1000000-0000-0000-0000-000000000043', 'Coca-Cola', 'coca-cola', 'The original taste of Coca-Cola. Ice cold refreshment in every sip.', 'Original refreshment', 'c1000000-0000-0000-0000-000000000005', 's1000000-0000-0000-0000-000000000016', 40, 35, 'bottle', '750ml', false, false, false, 4.0, 567, ARRAY['cola', 'soft drink', 'coca cola']),
  ('p1000000-0000-0000-0000-000000000044', 'Sprite', 'sprite', 'Clear, crisp, and refreshing lemon-lime flavored drink.', 'Clear lemon-lime drink', 'c1000000-0000-0000-0000-000000000005', 's1000000-0000-0000-0000-000000000016', 40, 35, 'bottle', '750ml', false, false, false, 4.0, 345, ARRAY['sprite', 'lemon', 'soft drink']),
  ('p1000000-0000-0000-0000-000000000045', 'Bisleri Water', 'bisleri-water', 'Purified packaged drinking water you can trust. Safe and clean.', 'Pure packaged water', 'c1000000-0000-0000-0000-000000000005', NULL, 20, NULL, 'bottle', '1L', false, false, false, 4.0, 123, ARRAY['water', 'bisleri', 'drinking']),

  -- --- HOUSEHOLD ---
  ('p1000000-0000-0000-0000-000000000046', 'Vim Dishwash Liquid', 'vim-dishwash-liquid', 'Powerful dishwash liquid with lemon freshness. Cuts through tough grease easily.', 'Lemon freshness, tough on grease', 'c1000000-0000-0000-0000-000000000006', 's1000000-0000-0000-0000-000000000017', 120, 99, 'bottle', '500ml', false, true, false, 4.3, 345, ARRAY['dishwash', 'vim', 'cleaning']),
  ('p1000000-0000-0000-0000-000000000047', 'Harpic Toilet Cleaner', 'harpic-toilet-cleaner', '10X better cleaning power. Kills 99.9% germs. Original fragrance.', '10X cleaning power', 'c1000000-0000-0000-0000-000000000006', 's1000000-0000-0000-0000-000000000017', 95, 82, 'bottle', '500ml', false, false, false, 4.2, 267, ARRAY['toilet cleaner', 'harpic', 'bathroom']),
  ('p1000000-0000-0000-0000-000000000048', 'Surf Excel Matic', 'surf-excel-matic', 'Top load washing machine detergent. Superior stain removal with fresh fragrance.', 'Superior stain removal', 'c1000000-0000-0000-0000-000000000006', 's1000000-0000-0000-0000-000000000018', 350, 299, 'pack', '2kg', false, true, false, 4.5, 456, ARRAY['detergent', 'surf excel', 'washing']),
  ('p1000000-0000-0000-0000-000000000049', 'Lizol Floor Cleaner', 'lizol-floor-cleaner', 'Citrus fragrance floor cleaner. Disinfects and leaves floors sparkling.', 'Citrus disinfectant', 'c1000000-0000-0000-0000-000000000006', 's1000000-0000-0000-0000-000000000017', 160, 139, 'bottle', '975ml', false, false, false, 4.1, 178, ARRAY['floor cleaner', 'lizol', 'disinfectant']),
  ('p1000000-0000-0000-0000-000000000050', 'Colin Glass Cleaner', 'colin-glass-cleaner', 'Streak-free glass cleaner spray. Crystal clear shine every time.', 'Streak-free glass shine', 'c1000000-0000-0000-0000-000000000006', 's1000000-0000-0000-0000-000000000017', 110, 95, 'bottle', '500ml', false, false, false, 4.0, 123, ARRAY['glass cleaner', 'colin', 'cleaning']),

  -- --- SNACKS ---
  ('p1000000-0000-0000-0000-000000000051', 'Lays Classic Salted', 'lays-classic-salted', 'Crispy potato chips with the perfect amount of salt. Irresistibly crunchy.', 'Irresistibly crunchy', 'c1000000-0000-0000-0000-000000000007', 's1000000-0000-0000-0000-000000000019', 20, NULL, 'pack', '52g', false, true, false, 4.3, 890, ARRAY['chips', 'lays', 'snacks']),
  ('p1000000-0000-0000-0000-000000000052', 'Kurkure Masala Munch', 'kurkure-masala-munch', 'Crunchy corn puffs with tangy masala flavor. India''s favorite tea-time snack.', 'Tangy masala crunch', 'c1000000-0000-0000-0000-000000000007', 's1000000-0000-0000-0000-000000000019', 20, NULL, 'pack', '75g', false, true, false, 4.2, 678, ARRAY['kurkure', 'masala', 'snacks']),
  ('p1000000-0000-0000-0000-000000000053', 'Haldiram Aloo Bhujia', 'haldiram-aloo-bhujia', 'Traditional potato noodle namkeen. Crispy, spicy, and utterly addictive.', 'Crispy traditional namkeen', 'c1000000-0000-0000-0000-000000000007', 's1000000-0000-0000-0000-000000000019', 85, 72, 'pack', '200g', false, true, false, 4.5, 567, ARRAY['bhujia', 'namkeen', 'haldiram']),
  ('p1000000-0000-0000-0000-000000000054', 'Parle-G Biscuits', 'parle-g-biscuits', 'India''s iconic glucose biscuit. Dunked in chai since 1939.', 'India''s iconic biscuit', 'c1000000-0000-0000-0000-000000000007', 's1000000-0000-0000-0000-000000000020', 10, NULL, 'pack', '80g', false, true, false, 4.4, 1200, ARRAY['biscuit', 'parle g', 'glucose']),
  ('p1000000-0000-0000-0000-000000000055', 'Oreo Original Cookies', 'oreo-original-cookies', 'Chocolate sandwich cookies with vanilla cream filling. Twist, lick, dunk!', 'Twist, lick, dunk!', 'c1000000-0000-0000-0000-000000000007', 's1000000-0000-0000-0000-000000000020', 30, 25, 'pack', '120g', false, false, false, 4.3, 567, ARRAY['oreo', 'cookies', 'chocolate']),
  ('p1000000-0000-0000-0000-000000000056', 'Britannia Good Day', 'britannia-good-day', 'Butter cookies with a rich, buttery taste. Perfect with tea or coffee.', 'Rich butter cookies', 'c1000000-0000-0000-0000-000000000007', 's1000000-0000-0000-0000-000000000020', 35, 30, 'pack', '150g', false, false, false, 4.2, 345, ARRAY['biscuit', 'good day', 'butter']),

  -- --- PERSONAL CARE ---
  ('p1000000-0000-0000-0000-000000000057', 'Dove Body Wash', 'dove-body-wash', 'Nourishing body wash with deep moisture. Leaves skin soft and smooth.', 'Deep moisture nourishment', 'c1000000-0000-0000-0000-000000000008', 's1000000-0000-0000-0000-000000000021', 250, 219, 'bottle', '250ml', false, false, false, 4.4, 234, ARRAY['body wash', 'dove', 'shower']),
  ('p1000000-0000-0000-0000-000000000058', 'Dettol Handwash', 'dettol-handwash', 'Antibacterial handwash. Protects against 100 illness-causing germs.', 'Kills 99.9% germs', 'c1000000-0000-0000-0000-000000000008', 's1000000-0000-0000-0000-000000000021', 95, 82, 'bottle', '200ml', false, true, false, 4.3, 567, ARRAY['handwash', 'dettol', 'antibacterial']),
  ('p1000000-0000-0000-0000-000000000059', 'Head & Shoulders Shampoo', 'head-shoulders-shampoo', 'Anti-dandruff shampoo. Clinically proven to fight dandruff from the first wash.', 'Anti-dandruff formula', 'c1000000-0000-0000-0000-000000000008', 's1000000-0000-0000-0000-000000000022', 220, 189, 'bottle', '340ml', false, false, false, 4.2, 345, ARRAY['shampoo', 'head shoulders', 'dandruff']),
  ('p1000000-0000-0000-0000-000000000060', 'Colgate MaxFresh Toothpaste', 'colgate-maxfresh-toothpaste', 'Cooling crystal toothpaste for fresh breath that lasts. Cavity protection included.', 'Fresh breath, cavity protection', 'c1000000-0000-0000-0000-000000000008', NULL, 95, 82, 'tube', '150g', false, true, false, 4.5, 678, ARRAY['toothpaste', 'colgate', 'dental']);

-- ===========================================
-- INVENTORY (for all products)
-- ===========================================
INSERT INTO public.inventory (product_id, stock_quantity, low_stock_threshold, status)
SELECT id, 
  CASE 
    WHEN RANDOM() < 0.1 THEN FLOOR(RANDOM() * 5)::INTEGER  -- 10% low/out of stock
    ELSE FLOOR(50 + RANDOM() * 200)::INTEGER
  END,
  10,
  'in_stock'
FROM public.products;

-- Update status based on actual stock
UPDATE public.inventory SET status = 'out_of_stock' WHERE stock_quantity = 0;
UPDATE public.inventory SET status = 'low_stock' WHERE stock_quantity > 0 AND stock_quantity <= low_stock_threshold;

-- ===========================================
-- BANNERS
-- ===========================================
INSERT INTO public.banners (title, subtitle, image_url, link_url, position, sort_order) VALUES
  ('Fresh Vegetables', 'Farm to table in 30 minutes', '/images/banners/vegetables-banner.jpg', '/category/vegetables', 'hero', 1),
  ('Mango Season Sale', 'Up to 30% off on Alphonso Mangoes', '/images/banners/mango-banner.jpg', '/product/alphonso-mango', 'hero', 2),
  ('Daily Essentials', 'Stock up on grocery staples', '/images/banners/grocery-banner.jpg', '/category/groceries', 'hero', 3),
  ('Free Delivery', 'On orders above ₹499', '/images/banners/delivery-banner.jpg', '/shop', 'strip', 1);

-- ===========================================
-- COUPONS
-- ===========================================
INSERT INTO public.coupons (code, description, type, value, min_order, max_discount, usage_limit, starts_at, expires_at) VALUES
  ('FRESH50', 'Get ₹50 off on your first order', 'fixed', 50, 299, NULL, 1000, NOW(), NOW() + INTERVAL '90 days'),
  ('SAVE20', '20% off on orders above ₹500', 'percentage', 20, 500, 200, 500, NOW(), NOW() + INTERVAL '60 days'),
  ('VEGGIE10', '10% off on all vegetables', 'percentage', 10, 200, 100, NULL, NOW(), NOW() + INTERVAL '30 days'),
  ('WELCOME100', 'Welcome bonus - ₹100 off', 'fixed', 100, 499, NULL, 5000, NOW(), NOW() + INTERVAL '180 days'),
  ('SUMMER15', 'Summer special - 15% off', 'percentage', 15, 399, 150, 2000, NOW(), NOW() + INTERVAL '45 days');

-- ===========================================
-- DELIVERY SLOTS (next 7 days)
-- ===========================================
INSERT INTO public.delivery_slots (date, start_time, end_time, max_orders)
SELECT
  d::DATE,
  t.start_time,
  t.end_time,
  50
FROM generate_series(CURRENT_DATE, CURRENT_DATE + INTERVAL '6 days', INTERVAL '1 day') d
CROSS JOIN (
  VALUES
    ('07:00'::TIME, '09:00'::TIME),
    ('09:00'::TIME, '11:00'::TIME),
    ('11:00'::TIME, '13:00'::TIME),
    ('14:00'::TIME, '16:00'::TIME),
    ('16:00'::TIME, '18:00'::TIME),
    ('18:00'::TIME, '20:00'::TIME),
    ('20:00'::TIME, '22:00'::TIME)
) t(start_time, end_time);

-- ===========================================
-- OFFERS
-- ===========================================
INSERT INTO public.offers (title, description, image_url, discount_type, discount_value, applicable_to, starts_at, ends_at) VALUES
  ('Weekend Special', '25% off on all fruits this weekend', NULL, 'percentage', 25, 'category', NOW(), NOW() + INTERVAL '7 days'),
  ('Buy Fresh, Save More', 'Flat ₹50 off on vegetables above ₹200', NULL, 'fixed', 50, 'category', NOW(), NOW() + INTERVAL '14 days'),
  ('Dairy Delight', '15% off on all dairy products', NULL, 'percentage', 15, 'category', NOW(), NOW() + INTERVAL '10 days');

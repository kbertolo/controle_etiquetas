-- Seed data for testing the label system
-- Execute this after running schema.sql to populate with sample data

-- Insert sample products
INSERT INTO products (name, category, label_size, material_type, price, notes) VALUES
('Etiqueta Adesiva Pequena', 'Adesivos', '5x3cm', 'Papel couché', 0.50, 'Ideal para produtos pequenos'),
('Etiqueta Adesiva Média', 'Adesivos', '10x7cm', 'Papel couché', 1.00, 'Tamanho padrão'),
('Etiqueta Adesiva Grande', 'Adesivos', '15x10cm', 'Papel couché', 1.50, 'Para embalagens maiores'),
('Etiqueta Transparente', 'Premium', '8x5cm', 'Vinil transparente', 2.00, 'Acabamento premium'),
('Etiqueta Kraft', 'Rústico', '7x5cm', 'Papel kraft', 0.80, 'Estilo artesanal'),
('Etiqueta Redonda', 'Especiais', '5cm diâmetro', 'Papel couché', 0.60, 'Formato circular'),
('Etiqueta Personalizada', 'Premium', '10x8cm', 'Papel fotográfico', 2.50, 'Alta qualidade de impressão'),
('Etiqueta Térmica', 'Técnicas', '10x5cm', 'Papel térmico', 0.70, 'Para impressoras térmicas'),
('Etiqueta Holográfica', 'Premium', '8x6cm', 'Vinil holográfico', 3.00, 'Efeito especial'),
('Etiqueta Branca Simples', 'Básicos', '6x4cm', 'Papel offset', 0.40, 'Econômica');

-- Insert sample orders
INSERT INTO orders (customer_name, customer_phone, total_amount, deadline, notes, status) VALUES
('Maria Silva', '(11) 98765-4321', 50.00, CURRENT_DATE + INTERVAL '7 days', 'Entrega urgente', 'pending'),
('João Santos', '(11) 91234-5678', 120.00, CURRENT_DATE + INTERVAL '10 days', 'Cliente preferencial', 'production'),
('Ana Costa', '(11) 99876-5432', 75.00, CURRENT_DATE + INTERVAL '5 days', 'Primeira compra', 'printed'),
('Pedro Oliveira', '(11) 97654-3210', 200.00, CURRENT_DATE + INTERVAL '15 days', 'Pedido grande', 'finished'),
('Carla Souza', '(11) 96543-2109', 30.00, CURRENT_DATE - INTERVAL '2 days', 'Cliente antigo', 'delivered');

-- Get product IDs for order items
DO $$
DECLARE
    product1_id UUID;
    product2_id UUID;
    product3_id UUID;
    product4_id UUID;
    product5_id UUID;
    order1_id UUID;
    order2_id UUID;
    order3_id UUID;
    order4_id UUID;
    order5_id UUID;
BEGIN
    -- Get product IDs
    SELECT id INTO product1_id FROM products WHERE name = 'Etiqueta Adesiva Pequena' LIMIT 1;
    SELECT id INTO product2_id FROM products WHERE name = 'Etiqueta Adesiva Média' LIMIT 1;
    SELECT id INTO product3_id FROM products WHERE name = 'Etiqueta Transparente' LIMIT 1;
    SELECT id INTO product4_id FROM products WHERE name = 'Etiqueta Premium' LIMIT 1;
    SELECT id INTO product5_id FROM products WHERE name = 'Etiqueta Kraft' LIMIT 1;

    -- Get order IDs
    SELECT id INTO order1_id FROM orders WHERE customer_name = 'Maria Silva' LIMIT 1;
    SELECT id INTO order2_id FROM orders WHERE customer_name = 'João Santos' LIMIT 1;
    SELECT id INTO order3_id FROM orders WHERE customer_name = 'Ana Costa' LIMIT 1;
    SELECT id INTO order4_id FROM orders WHERE customer_name = 'Pedro Oliveira' LIMIT 1;
    SELECT id INTO order5_id FROM orders WHERE customer_name = 'Carla Souza' LIMIT 1;

    -- Insert order items for Order 1 (Maria Silva)
    INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal) VALUES
    (order1_id, product1_id, 100, 0.50, 50.00);

    -- Insert order items for Order 2 (João Santos)
    INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal) VALUES
    (order2_id, product2_id, 80, 1.00, 80.00),
    (order2_id, product1_id, 80, 0.50, 40.00);

    -- Insert order items for Order 3 (Ana Costa)
    INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal) VALUES
    (order3_id, product3_id, 30, 2.00, 60.00),
    (order3_id, product1_id, 30, 0.50, 15.00);

    -- Insert order items for Order 4 (Pedro Oliveira)
    INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal) VALUES
    (order4_id, product2_id, 100, 1.00, 100.00),
    (order4_id, product3_id, 50, 2.00, 100.00);

    -- Insert order items for Order 5 (Carla Souza)
    INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal) VALUES
    (order5_id, product1_id, 60, 0.50, 30.00);
END $$;

-- Verify data
SELECT 'Products created:' as info, COUNT(*) as count FROM products
UNION ALL
SELECT 'Orders created:' as info, COUNT(*) as count FROM orders
UNION ALL
SELECT 'Order items created:' as info, COUNT(*) as count FROM order_items;

-- Made with Bob

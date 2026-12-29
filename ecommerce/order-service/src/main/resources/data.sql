-- Orders
INSERT INTO orders (id, order_status, total_price) VALUES
                                                       (1, 'PENDING',  2597.00),
                                                       (2, 'CONFIRMED', 65000.00),
                                                       (3, 'PENDING',  14997.00),
                                                       (4, 'CANCELLED', 8995.00),
                                                       (5, 'CONFIRMED', 10500.00),
                                                       (6, 'PENDING',  9598.00),
                                                       (7, 'CONFIRMED', 25000.00),
                                                       (8, 'CANCELLED', 3999.00);


-- Order Items
INSERT INTO order_item (id, product_id, quantity, price, order_id) VALUES

-- Order 1: Mouse + Keyboard
(1, 2, 1, 799.00, 1),
(2, 3, 1, 1798.00, 1),

-- Order 2: Laptop
(3, 1, 1, 65000.00, 2),

-- Order 3: Headphones x3
(4, 5, 3, 4999.00, 3),

-- Order 4: Keyboard x2 + Mouse x5
(5, 3, 2, 2499.00, 4),
(6, 2, 5, 799.00, 4),

-- Order 5: Monitor
(7, 4, 1, 10500.00, 5),

-- Order 6: Webcam + Headphones
(8, 7, 2, 1999.00, 6),
(9, 5, 1, 5600.00, 6),

-- Order 7: Smartphone
(10, 8, 1, 25000.00, 7),

-- Order 8: Router
(11, 12, 1, 3999.00, 8);
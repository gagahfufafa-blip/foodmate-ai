CREATE DATABASE IF NOT EXISTS foodmate_ai;
USE foodmate_ai;

CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
);

CREATE TABLE restaurants (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(150) NOT NULL,
  alamat TEXT NOT NULL,
  rating DECIMAL(2,1) DEFAULT 0,
  maps_link TEXT NOT NULL,
  image TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
);

CREATE TABLE menus (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  restaurant_id BIGINT UNSIGNED NOT NULL,
  nama_menu VARCHAR(150) NOT NULL,
  harga INT UNSIGNED NOT NULL,
  kategori VARCHAR(50) NOT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
);

CREATE TABLE reviews (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  restaurant_id BIGINT UNSIGNED NOT NULL,
  rating TINYINT UNSIGNED NOT NULL,
  komentar TEXT NOT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
);

INSERT INTO restaurants (nama, alamat, rating, maps_link, image) VALUES
('Ayam Hijau Sambal Matah', 'Jl. Sudirman No. 14, Jakarta', 4.8, 'https://maps.google.com/?q=Jl.+Sudirman+Jakarta', 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=1200&q=80'),
('Mie Ayam Pak Raka', 'Jl. Melati No. 8, Bandung', 4.7, 'https://maps.google.com/?q=Jl.+Melati+Bandung', 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1200&q=80'),
('Green Bowl Daily', 'Jl. Asia Afrika No. 22, Bandung', 4.9, 'https://maps.google.com/?q=Jl.+Asia+Afrika+Bandung', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80'),
('Seblak Ngebul', 'Jl. Kaliurang KM 5, Yogyakarta', 4.6, 'https://maps.google.com/?q=Jl.+Kaliurang+Yogyakarta', 'https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=1200&q=80');

INSERT INTO menus (restaurant_id, nama_menu, harga, kategori) VALUES
(1, 'Ayam Geprek Sambal Ijo', 18000, 'Ayam'),
(1, 'Ayam Bakar Madu', 24000, 'Ayam'),
(1, 'Ayam Geprek Level 5', 19000, 'Pedas'),
(2, 'Mie Ayam Original', 15000, 'Mie'),
(2, 'Mie Yamin Pedas', 17000, 'Pedas'),
(2, 'Bakso Urat', 20000, 'Mie'),
(3, 'Chicken Salad Bowl', 28000, 'Sehat'),
(3, 'Tofu Veggie Rice', 22000, 'Sehat'),
(3, 'Protein Wrap', 26000, 'Sehat'),
(4, 'Seblak Komplit', 18000, 'Pedas'),
(4, 'Seblak Mie Ceker', 20000, 'Pedas'),
(4, 'Nasi Padang Mini', 19000, 'Pedas');

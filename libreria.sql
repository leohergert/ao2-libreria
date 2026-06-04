-- ==========================================
-- Base de datos: libreria
-- ==========================================

DROP DATABASE IF EXISTS libreria;

CREATE DATABASE libreria;

USE libreria;

-- ==========================================
-- Tabla: libros
-- ==========================================

CREATE TABLE libros (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    genero VARCHAR(50),
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL
);

-- ==========================================
-- Datos de ejemplo (opcional)
-- ==========================================

INSERT INTO libros (titulo, autor, genero, precio, stock) VALUES
('El Principito', 'Antoine de Saint-Exupery', 'Novela', 15000.00, 10),
('1984', 'George Orwell', 'Ciencia Ficcion', 22000.00, 5),
('Don Quijote de la Mancha', 'Miguel de Cervantes', 'Clasico', 30000.00, 3);
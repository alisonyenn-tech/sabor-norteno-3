CREATE DATABASE IF NOT EXISTS sabor_norteno CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sabor_norteno;

CREATE TABLE IF NOT EXISTS usuarios (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre     VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  telefono   VARCHAR(20)  DEFAULT NULL,
  created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS reservas (
  id              INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  usuario_id      INT UNSIGNED     NOT NULL,
  fecha           DATE             NOT NULL,
  hora            TIME             NOT NULL,
  numero_personas TINYINT UNSIGNED NOT NULL DEFAULT 1,
  nombre_contacto VARCHAR(100)     NOT NULL,
  telefono        VARCHAR(20)      NOT NULL,
  notas           TEXT             DEFAULT NULL,
  estado          ENUM('pendiente','confirmada','cancelada') NOT NULL DEFAULT 'confirmada',
  created_at      TIMESTAMP        DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP        DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_reservas_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE ON UPDATE CASCADE,
  UNIQUE KEY uq_fecha_hora (fecha, hora)
) ENGINE=InnoDB;

CREATE INDEX idx_reservas_fecha  ON reservas (fecha);
CREATE INDEX idx_reservas_estado ON reservas (estado);

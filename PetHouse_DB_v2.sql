-- ============================================================
-- PetHouse Database v2 — Complete Schema + Seed Data
-- MySQL 8.0+ | InnoDB | utf8mb4
-- Generated: 2026-11-22
-- ============================================================

DROP DATABASE IF EXISTS pethouse_db;
CREATE DATABASE pethouse_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE pethouse_db;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ============================================================
-- DROP TABLES (child-first order)
-- ============================================================

DROP TABLE IF EXISTS `reservation_payments`;
DROP TABLE IF EXISTS `breeding_requests`;
DROP TABLE IF EXISTS `breeding_profiles`;
DROP TABLE IF EXISTS `notifications`;
DROP TABLE IF EXISTS `order_items`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `cart_items`;
DROP TABLE IF EXISTS `product_badges`;
DROP TABLE IF EXISTS `products`;
DROP TABLE IF EXISTS `product_diets`;
DROP TABLE IF EXISTS `product_categories`;
DROP TABLE IF EXISTS `bookings`;
DROP TABLE IF EXISTS `clinic_slots`;
DROP TABLE IF EXISTS `doctor_schedules`;
DROP TABLE IF EXISTS `doctor_service_categories`;
DROP TABLE IF EXISTS `doctors`;
DROP TABLE IF EXISTS `service_package_features`;
DROP TABLE IF EXISTS `service_packages`;
DROP TABLE IF EXISTS `service_categories`;
DROP TABLE IF EXISTS `pets`;
DROP TABLE IF EXISTS `addresses`;
DROP TABLE IF EXISTS `branches`;
DROP TABLE IF EXISTS `users`;

-- ============================================================
-- 1. users
-- ============================================================

CREATE TABLE `users` (
  `id`              VARCHAR(36)   NOT NULL,
  `name`            VARCHAR(255)  NOT NULL,
  `email`           VARCHAR(255)  NOT NULL,
  `password`        VARCHAR(255)  NOT NULL,
  `phone`           VARCHAR(25)   DEFAULT NULL,
  `avatar_url`      TEXT          DEFAULT NULL,
  `loyalty_points`  INT           NOT NULL DEFAULT 0,
  `member_tier`     ENUM('bronze','silver','gold') NOT NULL DEFAULT 'bronze',
  `role`            ENUM('customer','cashier','admin') NOT NULL DEFAULT 'customer',
  `created_at`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 2. branches
-- ============================================================

CREATE TABLE `branches` (
  `id`         VARCHAR(50)   NOT NULL,
  `name`       VARCHAR(255)  NOT NULL,
  `area`       VARCHAR(100)  NOT NULL,
  `address`    TEXT          NOT NULL,
  `is_main`    TINYINT(1)    NOT NULL DEFAULT 0,
  `sort_order` INT           NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 3. addresses
-- ============================================================

CREATE TABLE `addresses` (
  `id`              VARCHAR(36)   NOT NULL,
  `user_id`         VARCHAR(36)   NOT NULL,
  `label`           VARCHAR(100)  NOT NULL DEFAULT 'Rumah',
  `recipient_name`  VARCHAR(255)  NOT NULL,
  `phone`           VARCHAR(25)   NOT NULL,
  `full_address`    TEXT          NOT NULL,
  `branch_id`       VARCHAR(50)   DEFAULT NULL,
  `is_default`      TINYINT(1)    NOT NULL DEFAULT 0,
  `created_at`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_addresses_user` (`user_id`),
  KEY `idx_addresses_branch` (`branch_id`),
  CONSTRAINT `fk_addresses_user`   FOREIGN KEY (`user_id`)   REFERENCES `users`(`id`)    ON DELETE CASCADE,
  CONSTRAINT `fk_addresses_branch` FOREIGN KEY (`branch_id`) REFERENCES `branches`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 4. pets
-- ============================================================

CREATE TABLE `pets` (
  `id`             VARCHAR(36)   NOT NULL,
  `user_id`        VARCHAR(36)   NOT NULL,
  `name`           VARCHAR(100)  NOT NULL,
  `breed`          VARCHAR(100)  NOT NULL,
  `species_label`  VARCHAR(100)  NOT NULL,
  `weight_label`   VARCHAR(50)   DEFAULT NULL,
  `record_label`   VARCHAR(100)  NOT NULL DEFAULT 'Profil Baru',
  `record_status`  ENUM('healthy','due','new') NOT NULL DEFAULT 'new',
  `avatar_url`     TEXT          DEFAULT NULL,
  `created_at`     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_pets_user` (`user_id`),
  CONSTRAINT `fk_pets_user` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 5. service_categories
-- ============================================================

CREATE TABLE `service_categories` (
  `id`               VARCHAR(50)   NOT NULL,
  `tab_label`        VARCHAR(255)  NOT NULL,
  `tab_icon`         VARCHAR(100)  NOT NULL,
  `title`            VARCHAR(255)  NOT NULL,
  `subtitle`         VARCHAR(255)  NOT NULL,
  `category_name`    VARCHAR(100)  NOT NULL,
  `badge`            VARCHAR(100)  NOT NULL,
  `specialist_role`  VARCHAR(100)  NOT NULL,
  `sort_order`       INT           NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 6. service_packages
-- ============================================================

CREATE TABLE `service_packages` (
  `id`                   VARCHAR(36)    NOT NULL,
  `service_category_id`  VARCHAR(50)    NOT NULL,
  `slug`                 VARCHAR(100)   NOT NULL,
  `name`                 VARCHAR(255)   NOT NULL,
  `price`                DECIMAL(12,2)  NOT NULL,
  `price_unit`           VARCHAR(50)    DEFAULT NULL,
  `duration_label`       VARCHAR(100)   NOT NULL,
  `description`          TEXT           NOT NULL,
  `is_general_consult`   TINYINT(1)     NOT NULL DEFAULT 0,
  `sort_order`           INT            NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_service_packages_slug` (`slug`),
  KEY `idx_sp_category` (`service_category_id`),
  CONSTRAINT `fk_sp_category` FOREIGN KEY (`service_category_id`) REFERENCES `service_categories`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 7. service_package_features
-- ============================================================

CREATE TABLE `service_package_features` (
  `id`                  VARCHAR(36)   NOT NULL,
  `service_package_id`  VARCHAR(36)   NOT NULL,
  `feature_text`        VARCHAR(255)  NOT NULL,
  `sort_order`          INT           NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_spf_package` (`service_package_id`),
  CONSTRAINT `fk_spf_package` FOREIGN KEY (`service_package_id`) REFERENCES `service_packages`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 8. doctors
-- ============================================================

CREATE TABLE `doctors` (
  `id`                 VARCHAR(36)   NOT NULL,
  `name`               VARCHAR(255)  NOT NULL,
  `title`              VARCHAR(100)  NOT NULL,
  `role_description`   TEXT          DEFAULT NULL,
  `rating`             DECIMAL(2,1)  DEFAULT NULL,
  `rating_count_label` VARCHAR(100)  DEFAULT NULL,
  `avatar_url`         TEXT          DEFAULT NULL,
  `branch_id`          VARCHAR(50)   DEFAULT NULL,
  `is_active`          TINYINT(1)    NOT NULL DEFAULT 1,
  `created_at`         DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_doctors_branch` (`branch_id`),
  CONSTRAINT `fk_doctors_branch` FOREIGN KEY (`branch_id`) REFERENCES `branches`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 9. doctor_schedules
-- ============================================================

CREATE TABLE `doctor_schedules` (
  `id`         VARCHAR(36) NOT NULL,
  `doctor_id`  VARCHAR(36) NOT NULL,
  `weekday`    ENUM('Sen','Sel','Rab','Kam','Jum','Sab','Min') NOT NULL,
  `start_time` TIME        NOT NULL,
  `end_time`   TIME        NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_ds_doctor` (`doctor_id`),
  CONSTRAINT `fk_ds_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `doctors`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 10. doctor_service_categories
-- ============================================================

CREATE TABLE `doctor_service_categories` (
  `doctor_id`           VARCHAR(36)  NOT NULL,
  `service_category_id` VARCHAR(50)  NOT NULL,
  `sort_order`          INT          NOT NULL DEFAULT 0,
  PRIMARY KEY (`doctor_id`, `service_category_id`),
  KEY `idx_dsc_category` (`service_category_id`),
  CONSTRAINT `fk_dsc_doctor`   FOREIGN KEY (`doctor_id`)           REFERENCES `doctors`(`id`)             ON DELETE CASCADE,
  CONSTRAINT `fk_dsc_category` FOREIGN KEY (`service_category_id`) REFERENCES `service_categories`(`id`)  ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 11. clinic_slots
-- ============================================================

CREATE TABLE `clinic_slots` (
  `id`                   VARCHAR(36)  NOT NULL,
  `service_category_id`  VARCHAR(50)  NOT NULL,
  `slot_date`            DATE         NOT NULL,
  `slot_time`            TIME         NOT NULL,
  `capacity`             INT          NOT NULL DEFAULT 4,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_clinic_slots` (`service_category_id`, `slot_date`, `slot_time`),
  CONSTRAINT `fk_cs_category` FOREIGN KEY (`service_category_id`) REFERENCES `service_categories`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 12. bookings
-- ============================================================

CREATE TABLE `bookings` (
  `id`                     VARCHAR(36)    NOT NULL,
  `booking_code`           VARCHAR(50)    NOT NULL,
  `user_id`                VARCHAR(36)    NOT NULL,
  `pet_id`                 VARCHAR(36)    DEFAULT NULL,
  `pet_name_snapshot`      VARCHAR(255)   NOT NULL,
  `service_category_id`    VARCHAR(50)    NOT NULL,
  `service_package_id`     VARCHAR(36)    DEFAULT NULL,
  `package_name_snapshot`  VARCHAR(255)   NOT NULL,
  `price_at_booking`       DECIMAL(12,2)  NOT NULL,
  `deposit_amount`         DECIMAL(12,2)  NOT NULL DEFAULT 0,
  `deposit_status`         ENUM('unpaid','pending','paid','forfeited') NOT NULL DEFAULT 'unpaid',
  `service_status`         ENUM('waiting','in_progress','completed') NOT NULL DEFAULT 'waiting',
  `final_amount`           DECIMAL(12,2)  DEFAULT NULL,
  `cashier_paid_at`        DATETIME       DEFAULT NULL,
  `doctor_id`              VARCHAR(36)    DEFAULT NULL,
  `doctor_name_snapshot`   VARCHAR(255)   NOT NULL DEFAULT 'PetHouse Team',
  `clinic_slot_id`         VARCHAR(36)    DEFAULT NULL,
  `slot_date`              DATE           NOT NULL,
  `slot_time`              TIME           NOT NULL,
  `mode`                   ENUM('fast','scheduled') NOT NULL,
  `is_package_auto`        TINYINT(1)     NOT NULL DEFAULT 0,
  `is_schedule_auto`       TINYINT(1)     NOT NULL DEFAULT 0,
  `notes`                  TEXT           DEFAULT NULL,
  `check_in_date`          DATE           DEFAULT NULL,
  `check_out_date`         DATE           DEFAULT NULL,
  `nights`                 INT            DEFAULT NULL,
  `status`                 ENUM('pending','confirmed','completed','cancelled') NOT NULL DEFAULT 'pending',
  `created_at`             DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_bookings_code` (`booking_code`),
  KEY `idx_bookings_user`     (`user_id`),
  KEY `idx_bookings_pet`      (`pet_id`),
  KEY `idx_bookings_sc`       (`service_category_id`),
  KEY `idx_bookings_sp`       (`service_package_id`),
  KEY `idx_bookings_doctor`   (`doctor_id`),
  KEY `idx_bookings_slot`     (`clinic_slot_id`),
  CONSTRAINT `fk_bookings_user`     FOREIGN KEY (`user_id`)              REFERENCES `users`(`id`)               ON DELETE RESTRICT,
  CONSTRAINT `fk_bookings_pet`      FOREIGN KEY (`pet_id`)               REFERENCES `pets`(`id`)                ON DELETE SET NULL,
  CONSTRAINT `fk_bookings_sc`       FOREIGN KEY (`service_category_id`)  REFERENCES `service_categories`(`id`)  ON DELETE RESTRICT,
  CONSTRAINT `fk_bookings_sp`       FOREIGN KEY (`service_package_id`)   REFERENCES `service_packages`(`id`)    ON DELETE SET NULL,
  CONSTRAINT `fk_bookings_doctor`   FOREIGN KEY (`doctor_id`)            REFERENCES `doctors`(`id`)             ON DELETE SET NULL,
  CONSTRAINT `fk_bookings_slot`     FOREIGN KEY (`clinic_slot_id`)       REFERENCES `clinic_slots`(`id`)        ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 13. reservation_payments
-- ============================================================

CREATE TABLE `reservation_payments` (
  `id`                   VARCHAR(36)    NOT NULL,
  `booking_id`           VARCHAR(36)    NOT NULL,
  `payment_type`         ENUM('deposit','settlement') NOT NULL,
  `amount`               DECIMAL(12,2)  NOT NULL,
  `status`               ENUM('pending','paid','failed','refunded') NOT NULL DEFAULT 'pending',
  `provider_reference`   VARCHAR(255)   DEFAULT NULL,
  `paid_at`              DATETIME       DEFAULT NULL,
  `created_at`           DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rp_booking` (`booking_id`, `payment_type`),
  CONSTRAINT `fk_rp_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 14. product_categories
-- ============================================================

CREATE TABLE `product_categories` (
  `id`         VARCHAR(50)   NOT NULL,
  `label`      VARCHAR(100)  NOT NULL,
  `sort_order` INT           NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 15. product_diets
-- ============================================================

CREATE TABLE `product_diets` (
  `id`         VARCHAR(50)   NOT NULL,
  `label`      VARCHAR(100)  NOT NULL,
  `caption`    VARCHAR(255)  NOT NULL,
  `sort_order` INT           NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 16. products
-- ============================================================

CREATE TABLE `products` (
  `id`              VARCHAR(36)    NOT NULL,
  `slug`            VARCHAR(150)   NOT NULL,
  `name`            VARCHAR(255)   NOT NULL,
  `brand_label`     VARCHAR(100)   NOT NULL,
  `species`         ENUM('cat','dog','rabbit','bird') NOT NULL,
  `category_id`     VARCHAR(50)    NOT NULL,
  `diet_id`         VARCHAR(50)    DEFAULT NULL,
  `netto`           VARCHAR(50)    NOT NULL,
  `price`           DECIMAL(12,2)  NOT NULL,
  `original_price`  DECIMAL(12,2)  DEFAULT NULL,
  `is_prescription` TINYINT(1)     NOT NULL DEFAULT 0,
  `rating`          DECIMAL(2,1)   NOT NULL DEFAULT 0.0,
  `review_count`    INT            NOT NULL DEFAULT 0,
  `popularity`      INT            NOT NULL DEFAULT 0,
  `description`     TEXT           NOT NULL,
  `image_url`       TEXT           DEFAULT NULL,
  `stock_quantity`  INT            NOT NULL DEFAULT 0,
  `created_at`      DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`      DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_products_slug` (`slug`),
  KEY `idx_products_category` (`category_id`),
  KEY `idx_products_diet` (`diet_id`),
  CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `product_categories`(`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_products_diet`     FOREIGN KEY (`diet_id`)     REFERENCES `product_diets`(`id`)       ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 17. product_badges
-- ============================================================

CREATE TABLE `product_badges` (
  `id`          VARCHAR(36)   NOT NULL,
  `product_id`  VARCHAR(36)   NOT NULL,
  `label`       VARCHAR(100)  NOT NULL,
  `icon`        VARCHAR(100)  NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_pb_product` (`product_id`),
  CONSTRAINT `fk_pb_product` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 18. cart_items
-- ============================================================

CREATE TABLE `cart_items` (
  `id`          VARCHAR(36)  NOT NULL,
  `user_id`     VARCHAR(36)  NOT NULL,
  `product_id`  VARCHAR(36)  NOT NULL,
  `quantity`    INT          NOT NULL,
  `created_at`  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_cart_user_product` (`user_id`, `product_id`),
  KEY `idx_cart_product` (`product_id`),
  CONSTRAINT `fk_cart_user`    FOREIGN KEY (`user_id`)    REFERENCES `users`(`id`)    ON DELETE CASCADE,
  CONSTRAINT `fk_cart_product` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 19. orders
-- ============================================================

CREATE TABLE `orders` (
  `id`               VARCHAR(36)    NOT NULL,
  `order_code`       VARCHAR(50)    NOT NULL,
  `user_id`          VARCHAR(36)    NOT NULL,
  `recipient_name`   VARCHAR(255)   NOT NULL,
  `recipient_phone`  VARCHAR(25)    NOT NULL,
  `shipping_address` TEXT           NOT NULL,
  `payment_method`   VARCHAR(50)    NOT NULL,
  `shipping_method`  VARCHAR(50)    NOT NULL DEFAULT 'standard',
  `subtotal`         DECIMAL(12,2)  NOT NULL,
  `shipping_fee`     DECIMAL(12,2)  NOT NULL DEFAULT 0.00,
  `total`            DECIMAL(12,2)  NOT NULL,
  `status`           ENUM('menunggu_pembayaran','diproses','dikirim','selesai','dibatalkan') NOT NULL DEFAULT 'menunggu_pembayaran',
  `created_at`       DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_orders_code` (`order_code`),
  KEY `idx_orders_user` (`user_id`),
  CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 20. order_items
-- ============================================================

CREATE TABLE `order_items` (
  `id`                     VARCHAR(36)    NOT NULL,
  `order_id`               VARCHAR(36)    NOT NULL,
  `product_id`             VARCHAR(36)    DEFAULT NULL,
  `product_name_snapshot`  VARCHAR(255)   NOT NULL,
  `unit_price_snapshot`    DECIMAL(12,2)  NOT NULL,
  `quantity`               INT            NOT NULL,
  `line_total`             DECIMAL(12,2)  NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_oi_order`   (`order_id`),
  KEY `idx_oi_product` (`product_id`),
  CONSTRAINT `fk_oi_order`   FOREIGN KEY (`order_id`)   REFERENCES `orders`(`id`)   ON DELETE CASCADE,
  CONSTRAINT `fk_oi_product` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 21. breeding_profiles
-- ============================================================

CREATE TABLE `breeding_profiles` (
  `id`                     VARCHAR(36)    NOT NULL,
  `pet_id`                 VARCHAR(36)    NOT NULL,
  `owner_user_id`          VARCHAR(36)    NOT NULL,
  `gender`                 ENUM('jantan','betina') NOT NULL,
  `is_pedigree_certified`  TINYINT(1)     NOT NULL DEFAULT 0,
  `certificate_number`     VARCHAR(100)   DEFAULT NULL,
  `health_check_status`    ENUM('verified','pending','unverified') NOT NULL DEFAULT 'pending',
  `stud_fee`               DECIMAL(12,2)  DEFAULT NULL,
  `description`            TEXT           DEFAULT NULL,
  `photo_url`              TEXT           DEFAULT NULL,
  `is_active`              TINYINT(1)     NOT NULL DEFAULT 1,
  `created_at`             DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_bp_pet`   (`pet_id`),
  KEY `idx_bp_owner` (`owner_user_id`),
  CONSTRAINT `fk_bp_pet`   FOREIGN KEY (`pet_id`)        REFERENCES `pets`(`id`)  ON DELETE CASCADE,
  CONSTRAINT `fk_bp_owner` FOREIGN KEY (`owner_user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 22. breeding_requests
-- ============================================================

CREATE TABLE `breeding_requests` (
  `id`                    VARCHAR(36)  NOT NULL,
  `requester_user_id`     VARCHAR(36)  NOT NULL,
  `requester_profile_id`  VARCHAR(36)  NOT NULL,
  `target_profile_id`     VARCHAR(36)  NOT NULL,
  `message`               TEXT         DEFAULT NULL,
  `requested_date`        DATE         DEFAULT NULL,
  `requested_end_date`    DATE         DEFAULT NULL,
  `status`                ENUM('pending','accepted','declined','completed') NOT NULL DEFAULT 'pending',
  `responded_at`          DATETIME     DEFAULT NULL,
  `created_at`            DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_br_requester`      (`requester_user_id`),
  KEY `idx_br_req_profile`    (`requester_profile_id`),
  KEY `idx_br_target_profile` (`target_profile_id`),
  CONSTRAINT `fk_br_requester`      FOREIGN KEY (`requester_user_id`)    REFERENCES `users`(`id`)             ON DELETE CASCADE,
  CONSTRAINT `fk_br_req_profile`    FOREIGN KEY (`requester_profile_id`) REFERENCES `breeding_profiles`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_br_target_profile` FOREIGN KEY (`target_profile_id`)    REFERENCES `breeding_profiles`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- 23. notifications
-- ============================================================

CREATE TABLE `notifications` (
  `id`                    VARCHAR(36)   NOT NULL,
  `user_id`               VARCHAR(36)   NOT NULL,
  `type`                  ENUM('order','booking','promo','system','breeding') NOT NULL,
  `title`                 VARCHAR(255)  NOT NULL,
  `body`                  TEXT          NOT NULL,
  `is_read`               TINYINT(1)    NOT NULL DEFAULT 0,
  `related_entity_type`   VARCHAR(50)   DEFAULT NULL,
  `related_entity_id`     VARCHAR(36)   DEFAULT NULL,
  `created_at`            DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_notif_user` (`user_id`),
  CONSTRAINT `fk_notif_user` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- ============================================================
--                     S E E D   D A T A
-- ============================================================
-- ============================================================

-- ------------------------------------------------------------
-- users
-- password for all: "password123" (plain-text, no hashing)
-- ------------------------------------------------------------

INSERT INTO `users` (`id`,`name`,`email`,`password`,`phone`,`avatar_url`,`loyalty_points`,`member_tier`,`role`) VALUES
('usr-admin-01',   'Admin PetHouse',  'admin@pethouse.com',       'password123', '+62 800-1122-3344', NULL, 9999, 'gold',   'admin'),
('usr-cashier-01', 'Kasir PetHouse',  'cashier@pethouse.com',     'password123', '+62 800-5566-7788', NULL,  500, 'silver', 'cashier'),
('usr-demo-01',    'Anisa Putri',     'anisa.putri@email.com',    'password123', '+62 812-3456-7890', NULL, 1280, 'gold',   'customer'),
('usr-demo-02',    'Budi Prakoso',    'budi.prakoso@email.com',   'password123', '+62 813-2211-0099', NULL,   60, 'bronze', 'customer');

-- ------------------------------------------------------------
-- branches
-- ------------------------------------------------------------

INSERT INTO `branches` (`id`,`name`,`area`,`address`,`is_main`,`sort_order`) VALUES
('kelapa-gading',   'PetHouse Kelapa Gading',   'Jakarta Utara',      'Jl. Boulevard Barat Raya Blok LC No. 12, Kelapa Gading',  1, 1),
('kebayoran-baru',  'PetHouse Kebayoran Baru',  'Jakarta Selatan',    'Jl. Wijaya I No. 45, Kebayoran Baru',                     0, 2),
('bsd-city',        'PetHouse BSD City',        'Tangerang',          'Kawasan BSD City, Tangerang Selatan',                      0, 3),
('puri-indah',      'PetHouse Puri Indah',      'Jakarta Barat',      'Jl. Puri Indah Raya, Kembangan, Jakarta Barat',           0, 4),
('dago-heritage',   'PetHouse Dago Heritage',   'Bandung',            'Jl. Ir. H. Juanda (Dago), Bandung',                       0, 5);

-- ------------------------------------------------------------
-- addresses
-- ------------------------------------------------------------

INSERT INTO `addresses` (`id`,`user_id`,`label`,`recipient_name`,`phone`,`full_address`,`branch_id`,`is_default`) VALUES
('addr-01', 'usr-demo-01', 'Rumah',   'Anisa Putri',   '+62 812-3456-7890', 'Jl. Melati No. 8, RT 03/RW 05, Kebayoran Baru, Jakarta Selatan, 12180', 'kebayoran-baru', 1),
('addr-02', 'usr-demo-02', 'Rumah',   'Budi Prakoso',  '+62 813-2211-0099', 'Jl. Kenanga No. 21, Kelapa Gading, Jakarta Utara, 14240',               'kelapa-gading',  1),
('addr-03', 'usr-demo-01', 'Kantor',  'Anisa Putri',   '+62 812-3456-7890', 'Jl. Sudirman No. 52, Lantai 15, Jakarta Pusat, 10210',                  NULL,             0);

-- ------------------------------------------------------------
-- pets
-- ------------------------------------------------------------

INSERT INTO `pets` (`id`,`user_id`,`name`,`breed`,`species_label`,`weight_label`,`record_label`,`record_status`,`avatar_url`) VALUES
('pet-01', 'usr-demo-01', 'Mochi',  'British Shorthair',  'Kucing (Feline)', '4.2 kg',  'Sehat',        'healthy', NULL),
('pet-02', 'usr-demo-01', 'Bruno',  'Golden Retriever',   'Anjing (Canine)', '28.5 kg', 'Vaksin Segera','due',     NULL),
('pet-03', 'usr-demo-02', 'Luna',   'Persian',            'Kucing (Feline)', '3.6 kg',  'Sehat',        'healthy', NULL);

-- ------------------------------------------------------------
-- service_categories
-- ------------------------------------------------------------

INSERT INTO `service_categories` (`id`,`tab_label`,`tab_icon`,`title`,`subtitle`,`category_name`,`badge`,`specialist_role`,`sort_order`) VALUES
('klinik',   '1. Klinik & Vaksinasi',    'stethoscope',    'Pilih Paket Layanan Klinik',                    'Dukungan peralatan medis mutakhir, farmasi lengkap, dan dokter spesialis ber-SIP',                                                                 'Klinik & Vaksinasi',    'Klinik Umum & Spesialis',   'Dokter Hewan Bertugas',    1),
('grooming', '2. Grooming & Spa Salon',   'content_cut',    'Pilih Paket Perawatan Grooming & Spa',          'Menggunakan sampo hypoallergenic premium, pengeringan suhu hangat bebas stres, dan handuk sekali pakai',                                           'Grooming & Spa Salon',  'Salon Higienis',            'Master Groomer Bertugas',  2),
('boarding', '3. Pet Hotel & Boarding',   'holiday_village', 'Pilih Tipe Kamar & Hotel Boarding',             'Fasilitas AC 24 jam dengan filter HEPA, akses kamera CCTV realtime pribadi, serta sesi bermain harian',                                            'Pet Hotel & Boarding',  'Kamar Mewah Bebas Stres',   'Pet Care Supervisor',      3);

-- ------------------------------------------------------------
-- service_packages
-- ------------------------------------------------------------

INSERT INTO `service_packages` (`id`,`service_category_id`,`slug`,`name`,`price`,`price_unit`,`duration_label`,`description`,`is_general_consult`,`sort_order`) VALUES
('pkg-01', 'klinik',   'konsultasi-umum',      'Konsultasi Dokter Umum',          150000.00, NULL,       '30 Menit',  'Pemeriksaan fisik komprehensif, cek vitalitas, suhu, telinga, mata, dan konsultasi nutrisi.',                   1, 1),
('pkg-02', 'klinik',   'vaksin-tahunan',       'Vaksinasi Tahunan Lengkap',       320000.00, NULL,       '45 Menit',  'Imunisasi inti beserta vitamin dan buku vaksin resmi.',                                                         0, 2),
('pkg-03', 'grooming', 'basic-bath',           'Basic Fresh Bath',                 95000.00, NULL,       '45 Menit',  'Mandi sampo herbal aroma berry, blow dry hangat, sisir bulu rontok, potong kuku.',                              0, 1),
('pkg-04', 'grooming', 'aromatherapy-spa',     'Spa Aromaterapi & Masker Bulu',   270000.00, NULL,       '80 Menit',  'Perendaman air hangat berkhasiat lavender, pijat relaksasi, dan kondisioner sutra.',                            0, 2),
('pkg-05', 'boarding', 'deluxe-suite-ac',      'Deluxe Suite AC (Anjing / Kucing)',180000.00, '/ malam', 'Per 24 Jam','Kamar privat lapang dengan kasur ortopedi, suhu terkontrol 22°C.',                                              0, 1);

-- ------------------------------------------------------------
-- service_package_features
-- ------------------------------------------------------------

INSERT INTO `service_package_features` (`id`,`service_package_id`,`feature_text`,`sort_order`) VALUES
-- pkg-01: Konsultasi Dokter Umum
('spf-01', 'pkg-01', 'Pemeriksaan fisik lengkap',       1),
('spf-02', 'pkg-01', 'Cek vitalitas & suhu tubuh',      2),
('spf-03', 'pkg-01', 'Konsultasi nutrisi',               3),
-- pkg-02: Vaksinasi Tahunan Lengkap
('spf-04', 'pkg-02', 'Vaksin inti lengkap',              1),
('spf-05', 'pkg-02', 'Vitamin injeksi',                  2),
('spf-06', 'pkg-02', 'Buku vaksin resmi',                3),
-- pkg-03: Basic Fresh Bath
('spf-07', 'pkg-03', 'Mandi sampo herbal',               1),
('spf-08', 'pkg-03', 'Blow dry hangat',                  2),
('spf-09', 'pkg-03', 'Potong kuku',                      3),
('spf-10', 'pkg-03', 'Sisir bulu rontok',                4),
-- pkg-04: Spa Aromaterapi
('spf-11', 'pkg-04', 'Perendaman air hangat lavender',   1),
('spf-12', 'pkg-04', 'Pijat relaksasi',                  2),
('spf-13', 'pkg-04', 'Kondisioner sutra',                3),
('spf-14', 'pkg-04', 'Aromaterapi premium',              4),
-- pkg-05: Deluxe Suite AC
('spf-15', 'pkg-05', 'Kamar privat AC 22°C',             1),
('spf-16', 'pkg-05', 'Kasur ortopedi',                   2),
('spf-17', 'pkg-05', 'Sesi bermain harian',              3),
('spf-18', 'pkg-05', 'CCTV realtime',                    4);

-- ------------------------------------------------------------
-- doctors
-- ------------------------------------------------------------

INSERT INTO `doctors` (`id`,`name`,`title`,`role_description`,`rating`,`rating_count_label`,`avatar_url`,`branch_id`,`is_active`) VALUES
('doc-01', 'drh. Sarah Paramitha, M.Si',       'drh.',              'Spesialis Medis Feline & Vaksinologi',                       4.9, '420+ Pasien',    NULL, 'kelapa-gading',  1),
('doc-02', 'drh. Dimas Anggoro, Sp.B.Vet',     'drh.',              'Bedah Lunak & Perawatan Gigi',                               4.8, '310+ Pasien',    NULL, 'kelapa-gading',  1),
('doc-03', 'Budi Setiawan',                     'Certified Groomer', 'Juara Asian Grooming Contest 2023 - Handling Kucing & Anjing Lembut', 4.9, '580+ Anabul', NULL, 'kelapa-gading',  1),
('doc-04', 'Rina Oktavia',                      'Groomer',           'Stylist Khusus Poodle & Long-hair Cat Cut',                  4.8, '340+ Anabul',    NULL, 'kebayoran-baru', 1),
('doc-05', 'Ferry Nugroho',                     'Pet Care Supervisor','Kepala Fasilitas Boarding & Ahli Pengawasan Hewan',         5.0, '400+ Hari Rawat', NULL, 'kelapa-gading',  1),
('doc-06', 'drh. Amalia',                       'drh.',              'Dokter Penanggung Jawab Kebugaran Penitipan',                4.9, 'Siaga Ronda Malam',NULL,'kelapa-gading',  1);

-- ------------------------------------------------------------
-- doctor_service_categories
-- ------------------------------------------------------------

INSERT INTO `doctor_service_categories` (`doctor_id`,`service_category_id`,`sort_order`) VALUES
('doc-01', 'klinik',   1),
('doc-02', 'klinik',   2),
('doc-03', 'grooming', 1),
('doc-04', 'grooming', 2),
('doc-05', 'boarding', 1),
('doc-06', 'boarding', 2);

-- ------------------------------------------------------------
-- doctor_schedules
-- ------------------------------------------------------------

INSERT INTO `doctor_schedules` (`id`,`doctor_id`,`weekday`,`start_time`,`end_time`) VALUES
-- doc-01: Mon-Sat
('ds-0101','doc-01','Sen','08:00','16:00'),
('ds-0102','doc-01','Sel','08:00','16:00'),
('ds-0103','doc-01','Rab','08:00','16:00'),
('ds-0104','doc-01','Kam','08:00','16:00'),
('ds-0105','doc-01','Jum','08:00','15:00'),
('ds-0106','doc-01','Sab','09:00','14:00'),
-- doc-02: Mon-Sat
('ds-0201','doc-02','Sen','09:00','17:00'),
('ds-0202','doc-02','Sel','09:00','17:00'),
('ds-0203','doc-02','Rab','09:00','17:00'),
('ds-0204','doc-02','Kam','09:00','17:00'),
('ds-0205','doc-02','Jum','09:00','16:00'),
('ds-0206','doc-02','Sab','09:00','13:00'),
-- doc-03: Mon-Sat
('ds-0301','doc-03','Sen','08:00','17:00'),
('ds-0302','doc-03','Sel','08:00','17:00'),
('ds-0303','doc-03','Rab','08:00','17:00'),
('ds-0304','doc-03','Kam','08:00','17:00'),
('ds-0305','doc-03','Jum','08:00','16:00'),
('ds-0306','doc-03','Sab','09:00','15:00'),
-- doc-04: Mon-Fri
('ds-0401','doc-04','Sen','09:00','17:00'),
('ds-0402','doc-04','Sel','09:00','17:00'),
('ds-0403','doc-04','Rab','09:00','17:00'),
('ds-0404','doc-04','Kam','09:00','17:00'),
('ds-0405','doc-04','Jum','09:00','16:00'),
-- doc-05: Mon-Sat (boarding supervisor)
('ds-0501','doc-05','Sen','07:00','19:00'),
('ds-0502','doc-05','Sel','07:00','19:00'),
('ds-0503','doc-05','Rab','07:00','19:00'),
('ds-0504','doc-05','Kam','07:00','19:00'),
('ds-0505','doc-05','Jum','07:00','19:00'),
('ds-0506','doc-05','Sab','08:00','17:00'),
-- doc-06: Mon-Sat
('ds-0601','doc-06','Sen','08:00','16:00'),
('ds-0602','doc-06','Sel','08:00','16:00'),
('ds-0603','doc-06','Rab','08:00','16:00'),
('ds-0604','doc-06','Kam','08:00','16:00'),
('ds-0605','doc-06','Jum','08:00','15:00'),
('ds-0606','doc-06','Sab','09:00','14:00');

-- ------------------------------------------------------------
-- product_categories
-- ------------------------------------------------------------

INSERT INTO `product_categories` (`id`,`label`,`sort_order`) VALUES
('dry-food',     'Makanan Kering (Dry Kibble)',    1),
('wet-food',     'Makanan Basah & Pouch',          2),
('med-vitamin',  'Obat, Vitamin & Suplemen',       3),
('accessories',  'Aksesoris & Mainan Dental',      4),
('hygiene',      'Pasir Kucing, Litter & Hygiene', 5);

-- ------------------------------------------------------------
-- product_diets
-- ------------------------------------------------------------

INSERT INTO `product_diets` (`id`,`label`,`caption`,`sort_order`) VALUES
('grain-free', 'Grain-Free & Sensitif',      'Bebas alergen gandum/jagung',         1),
('renal',      'Renal & Urinary Care',        'Kesehatan ginjal & saluran kemih',   2),
('weight',     'Weight Management / Steril',  'Kalori terukur untuk pasca steril',  3),
('puppy',      'Kitten & Puppy Growth',       'Kaya DHA & kalsium tulang',          4);

-- ------------------------------------------------------------
-- products
-- ------------------------------------------------------------

INSERT INTO `products` (`id`,`slug`,`name`,`brand_label`,`species`,`category_id`,`diet_id`,`netto`,`price`,`original_price`,`is_prescription`,`rating`,`review_count`,`popularity`,`description`,`image_url`,`stock_quantity`) VALUES
('2b1f388f-dba7-11f1-92be-0250c73a54e1', 'royal-canin-renal-feline',    'Royal Canin Renal Feline Special Dry Food',                             'Royal Canin Veterinary', 'cat',    'dry-food',    'renal',      'Netto: 2.0 kg',    385000.00, 450000.00, 1, 4.9, 234, 98, 'Mendukung fungsi ginjal kucing dewasa dengan kandungan fosfor rendah dan antioksidan kompleks.',                    NULL, 120),
('2b1f3cc5-dba7-11f1-92be-0250c73a54e1', 'pro-plan-medium-puppy',       'Pro Plan Medium Puppy with OptiStart Kolostrum',                        'Purina Pro Plan',        'dog',    'dry-food',    'puppy',      'Netto: 3.0 kg',    540000.00, 600000.00, 0, 4.8, 185, 92, 'Kandungan antibodi alami kolostrum sapi untuk imunitas anak anjing usia 2 - 12 bulan.',                             NULL,  80),
('2b1f3d45-dba7-11f1-92be-0250c73a54e1', 'orijen-original-cat',         'Orijen Original Grain-Free Cat & Kitten 85% Daging Asli',               'Orijen WholePrey',       'cat',    'dry-food',    'grain-free', 'Netto: 1.8 kg',    780000.00, 820000.00, 0, 5.0, 312, 96, 'Resep biologis dengan ayam kampung segar, kalkun, telur sarang, dan ikan tangkapan liar.',                          NULL,  60),
('2b1f3dac-dba7-11f1-92be-0250c73a54e1', 'hills-prescription-cd-urinary','Hill\'s Prescription Diet c/d Multicare Urinary Feline',                'Hill\'s Science Diet',   'cat',    'dry-food',    'renal',      'Netto: 1.5 kg',    425000.00, 530000.00, 1, 4.9, 142, 88, 'Teruji secara klinis melarutkan batu struvit hanya dalam kurun waktu 7 hari pengobatan teratur.',                   NULL,  45),
('2b1f3e0c-dba7-11f1-92be-0250c73a54e1', 'oxbow-western-timothy-hay',   'Oxbow Western Timothy Hay Premium Hay Alami',                           'Oxbow Animal Health',    'rabbit', 'dry-food',    'grain-free', 'Netto: 1.13 kg',   195000.00, NULL,      0, 4.9,  98, 75, 'Serat kasar murni berkualitas tinggi penting untuk saluran pencernaan dan mengasah gigi kelinci.',                   NULL,  70),
('2b1f3e68-dba7-11f1-92be-0250c73a54e1', 'royal-canin-satiety-canine',  'Royal Canin Satiety Weight Management Canine',                          'Royal Canin Veterinary', 'dog',    'dry-food',    'weight',     'Netto: 3.0 kg',    620000.00, 756000.00, 1, 4.7, 110, 90, 'Membantu penurunan berat badan yang sehat dan mempertahankan rasa kenyang lebih lama.',                             NULL,  55),
('2b1f3ecf-dba7-11f1-92be-0250c73a54e1', 'virbac-nutri-plus-gel',       'Virbac Nutri-Plus Gel Suplemen Energi & Nafsu Makan',                    'Virbac Farmasi',         'cat',    'med-vitamin', 'weight',     'Netto: 120.5 gr',  135000.00, 150000.00, 1, 4.9, 640, 85, 'Pasta nutrisi kaya energi untuk pemulihan pasca operasi atau hewan dengan kondisi sakit lemas.',                    NULL, 150),
('2b1f3f28-dba7-11f1-92be-0250c73a54e1', 'whiskas-pouch-salmon',        'Whiskas Pouch Makanan Basah Ikan Salmon Panggang',                      'Whiskas Selections',     'cat',    'wet-food',    'puppy',      'Netto: 6 x 85 gr',  48000.00, NULL,      0, 4.6, 520, 80, 'Potongan daging ikan segar dengan kuah gravy beraroma tinggi, kaya akan kelembapan dan mineral.',                   NULL, 300);

-- ------------------------------------------------------------
-- product_badges
-- ------------------------------------------------------------

INSERT INTO `product_badges` (`id`,`product_id`,`label`,`icon`) VALUES
('badge-01', '2b1f388f-dba7-11f1-92be-0250c73a54e1', 'Resep Dokter',   'medical_services'),
('badge-02', '2b1f388f-dba7-11f1-92be-0250c73a54e1', 'Diskon 14%',     'discount'),
('badge-03', '2b1f3cc5-dba7-11f1-92be-0250c73a54e1', 'Diskon 10%',     'discount'),
('badge-04', '2b1f3d45-dba7-11f1-92be-0250c73a54e1', 'Grain-Free',     'eco'),
('badge-05', '2b1f3d45-dba7-11f1-92be-0250c73a54e1', 'Rating 5.0',     'star'),
('badge-06', '2b1f3dac-dba7-11f1-92be-0250c73a54e1', 'Resep Dokter',   'medical_services'),
('badge-07', '2b1f3dac-dba7-11f1-92be-0250c73a54e1', 'Diskon 20%',     'discount'),
('badge-08', '2b1f3e0c-dba7-11f1-92be-0250c73a54e1', 'Hay Premium',    'grass'),
('badge-09', '2b1f3e68-dba7-11f1-92be-0250c73a54e1', 'Resep Dokter',   'medical_services'),
('badge-10', '2b1f3e68-dba7-11f1-92be-0250c73a54e1', 'Diskon 18%',     'discount'),
('badge-11', '2b1f3ecf-dba7-11f1-92be-0250c73a54e1', 'Resep Dokter',   'medical_services'),
('badge-12', '2b1f3f28-dba7-11f1-92be-0250c73a54e1', 'Bestseller',     'trending_up');

-- ------------------------------------------------------------
-- cart_items (demo)
-- ------------------------------------------------------------

INSERT INTO `cart_items` (`id`,`user_id`,`product_id`,`quantity`) VALUES
('crt-01', 'usr-demo-01', '2b1f3dac-dba7-11f1-92be-0250c73a54e1', 1),
('crt-02', 'usr-demo-01', '2b1f3f28-dba7-11f1-92be-0250c73a54e1', 2);

-- ------------------------------------------------------------
-- orders (demo)
-- ------------------------------------------------------------

INSERT INTO `orders` (`id`,`order_code`,`user_id`,`recipient_name`,`recipient_phone`,`shipping_address`,`payment_method`,`shipping_method`,`subtotal`,`shipping_fee`,`total`,`status`) VALUES
('ord-01', 'PTH-20261018-214', 'usr-demo-01', 'Anisa Putri', '+62 812-3456-7890', 'Jl. Melati No. 8, Kebayoran Baru, Jakarta Selatan', 'bank-transfer', 'standard', 520000.00, 0.00, 520000.00, 'selesai');

-- ------------------------------------------------------------
-- order_items (demo)
-- ------------------------------------------------------------

INSERT INTO `order_items` (`id`,`order_id`,`product_id`,`product_name_snapshot`,`unit_price_snapshot`,`quantity`,`line_total`) VALUES
('itm-01', 'ord-01', '2b1f388f-dba7-11f1-92be-0250c73a54e1', 'Royal Canin Renal Feline Special Dry Food',             385000.00, 1, 385000.00),
('itm-02', 'ord-01', '2b1f3ecf-dba7-11f1-92be-0250c73a54e1', 'Virbac Nutri-Plus Gel Suplemen Energi & Nafsu Makan',   135000.00, 1, 135000.00);

-- ------------------------------------------------------------
-- breeding_profiles
-- ------------------------------------------------------------

INSERT INTO `breeding_profiles` (`id`,`pet_id`,`owner_user_id`,`gender`,`is_pedigree_certified`,`certificate_number`,`health_check_status`,`stud_fee`,`description`,`photo_url`,`is_active`) VALUES
('bp-01', 'pet-01', 'usr-demo-01', 'betina', 1, 'PED-BSH-2024-0421',  'verified',  NULL,       'British Shorthair betina blue, vaksin lengkap, siap kawin.', NULL, 1),
('bp-02', 'pet-03', 'usr-demo-02', 'betina', 0, NULL,                  'pending',   NULL,       'Persian silver tabby, baru pertama kali breeding.',           NULL, 1);

-- ------------------------------------------------------------
-- notifications
-- ------------------------------------------------------------

INSERT INTO `notifications` (`id`,`user_id`,`type`,`title`,`body`,`is_read`,`related_entity_type`,`related_entity_id`) VALUES
('notif-01', 'usr-demo-01', 'system',   'Selamat Datang!',          'Selamat bergabung dengan PetHouse! Jelajahi layanan kami.',                    1, NULL,    NULL),
('notif-02', 'usr-demo-01', 'order',    'Pesanan Selesai',          'Pesanan PTH-20261018-214 telah berhasil diantar.',                             0, 'order', 'ord-01'),
('notif-03', 'usr-demo-01', 'promo',    'Diskon 25% Grooming!',     'Nikmati promo grooming akhir bulan. Gunakan kode GROOM25 saat booking.',       0, NULL,    NULL),
('notif-04', 'usr-demo-01', 'breeding', 'Profil Breeding Aktif',    'Profil breeding Mochi sudah terverifikasi dan aktif.',                         0, 'breeding_profile', 'bp-01');

-- ============================================================
-- clinic_slots — Dynamic generation
-- 2026-11-22 to 2026-12-15
-- 3 service categories × 8 hourly slots (09:00–16:00) × 24 days
-- capacity = 4
-- ============================================================

-- Use stored procedure to generate slots
DELIMITER $$

DROP PROCEDURE IF EXISTS `sp_generate_clinic_slots`$$

CREATE PROCEDURE `sp_generate_clinic_slots`()
BEGIN
  DECLARE v_date DATE DEFAULT '2026-11-22';
  DECLARE v_end_date DATE DEFAULT '2026-12-15';
  DECLARE v_hour INT;
  DECLARE v_cat_id VARCHAR(50);
  DECLARE v_slot_time TIME;
  DECLARE v_slot_id VARCHAR(36);
  DECLARE v_date_str CHAR(10);
  DECLARE v_time_str CHAR(5);

  WHILE v_date <= v_end_date DO
    SET v_date_str = DATE_FORMAT(v_date, '%Y-%m-%d');

    -- Loop each service category
    SET v_cat_id = 'klinik';
    SET v_hour = 9;
    WHILE v_hour <= 16 DO
      SET v_slot_time = MAKETIME(v_hour, 0, 0);
      SET v_time_str = LPAD(v_hour, 2, '0');
      SET v_slot_id = CONCAT('cs-', v_cat_id, '-', v_date_str, '-', v_time_str);
      INSERT IGNORE INTO `clinic_slots` (`id`, `service_category_id`, `slot_date`, `slot_time`, `capacity`)
        VALUES (v_slot_id, v_cat_id, v_date, v_slot_time, 4);
      SET v_hour = v_hour + 1;
    END WHILE;

    SET v_cat_id = 'grooming';
    SET v_hour = 9;
    WHILE v_hour <= 16 DO
      SET v_slot_time = MAKETIME(v_hour, 0, 0);
      SET v_time_str = LPAD(v_hour, 2, '0');
      SET v_slot_id = CONCAT('cs-', v_cat_id, '-', v_date_str, '-', v_time_str);
      INSERT IGNORE INTO `clinic_slots` (`id`, `service_category_id`, `slot_date`, `slot_time`, `capacity`)
        VALUES (v_slot_id, v_cat_id, v_date, v_slot_time, 4);
      SET v_hour = v_hour + 1;
    END WHILE;

    SET v_cat_id = 'boarding';
    SET v_hour = 9;
    WHILE v_hour <= 16 DO
      SET v_slot_time = MAKETIME(v_hour, 0, 0);
      SET v_time_str = LPAD(v_hour, 2, '0');
      SET v_slot_id = CONCAT('cs-', v_cat_id, '-', v_date_str, '-', v_time_str);
      INSERT IGNORE INTO `clinic_slots` (`id`, `service_category_id`, `slot_date`, `slot_time`, `capacity`)
        VALUES (v_slot_id, v_cat_id, v_date, v_slot_time, 4);
      SET v_hour = v_hour + 1;
    END WHILE;

    SET v_date = DATE_ADD(v_date, INTERVAL 1 DAY);
  END WHILE;
END$$

DELIMITER ;

CALL `sp_generate_clinic_slots`();
DROP PROCEDURE IF EXISTS `sp_generate_clinic_slots`;

-- ============================================================
-- Done. Summary:
--   23 tables created
--   4 users (admin, cashier, 2 customers)
--   5 branches
--   3 addresses
--   3 pets
--   3 service categories, 5 packages, 18 features
--   6 doctors, 6 service links, 35 schedules
--   576 clinic slots (24 days × 3 categories × 8 hours)
--   5 product categories, 4 diets, 8 products, 12 badges
--   2 cart items, 1 order, 2 order items
--   2 breeding profiles
--   4 notifications
-- ============================================================

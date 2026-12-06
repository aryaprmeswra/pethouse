-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: pethouse_db
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `addresses`
--

DROP TABLE IF EXISTS `addresses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `addresses` (
  `id` varchar(64) NOT NULL,
  `user_id` varchar(64) DEFAULT NULL,
  `label` varchar(100) NOT NULL DEFAULT 'Rumah',
  `recipient_name` varchar(255) NOT NULL,
  `phone` varchar(25) NOT NULL,
  `full_address` text NOT NULL,
  `branch_id` varchar(50) DEFAULT NULL,
  `is_default` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_addresses_user` (`user_id`),
  KEY `idx_addresses_branch` (`branch_id`),
  CONSTRAINT `fk_addresses_branch` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_addresses_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `addresses`
--

LOCK TABLES `addresses` WRITE;
/*!40000 ALTER TABLE `addresses` DISABLE KEYS */;
INSERT INTO `addresses` VALUES ('addr-01','usr-demo-01','Rumah','Anisa Putri','+62 812-3456-7890','Jl. Melati No. 8, RT 03/RW 05, Kebayoran Baru, Jakarta Selatan, 12180','kebayoran-baru',1,'2026-11-22 16:33:26'),('addr-02','usr-demo-02','Rumah','Budi Prakoso','+62 813-2211-0099','Jl. Kenanga No. 21, Kelapa Gading, Jakarta Utara, 14240','kelapa-gading',1,'2026-11-22 16:33:26'),('addr-03','usr-demo-01','Kantor','Anisa Putri','+62 812-3456-7890','Jl. Sudirman No. 52, Lantai 15, Jakarta Pusat, 10210',NULL,0,'2026-11-22 16:33:26');
/*!40000 ALTER TABLE `addresses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookings`
--

DROP TABLE IF EXISTS `bookings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookings` (
  `id` varchar(64) NOT NULL,
  `booking_code` varchar(50) NOT NULL,
  `user_id` varchar(64) DEFAULT NULL,
  `pet_id` varchar(64) DEFAULT NULL,
  `pet_name_snapshot` varchar(255) NOT NULL,
  `service_category_id` varchar(50) NOT NULL,
  `service_package_id` varchar(64) DEFAULT NULL,
  `package_name_snapshot` varchar(255) NOT NULL,
  `price_at_booking` decimal(12,2) NOT NULL,
  `deposit_amount` decimal(12,2) NOT NULL DEFAULT '0.00',
  `deposit_status` enum('unpaid','pending','paid','forfeited') NOT NULL DEFAULT 'unpaid',
  `service_status` enum('waiting','in_progress','completed','cancelled') NOT NULL DEFAULT 'waiting',
  `final_amount` decimal(12,2) DEFAULT NULL,
  `cashier_paid_at` datetime DEFAULT NULL,
  `doctor_id` varchar(64) DEFAULT NULL,
  `doctor_name_snapshot` varchar(255) NOT NULL DEFAULT 'PetHouse Team',
  `clinic_slot_id` varchar(64) DEFAULT NULL,
  `slot_date` date NOT NULL,
  `slot_time` time NOT NULL,
  `mode` enum('fast','scheduled') NOT NULL,
  `is_package_auto` tinyint(1) NOT NULL DEFAULT '0',
  `is_schedule_auto` tinyint(1) NOT NULL DEFAULT '0',
  `notes` text,
  `check_in_date` date DEFAULT NULL,
  `check_out_date` date DEFAULT NULL,
  `nights` int DEFAULT NULL,
  `status` enum('pending','confirmed','completed','cancelled') NOT NULL DEFAULT 'pending',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_bookings_code` (`booking_code`),
  KEY `idx_bookings_user` (`user_id`),
  KEY `idx_bookings_pet` (`pet_id`),
  KEY `idx_bookings_sc` (`service_category_id`),
  KEY `idx_bookings_sp` (`service_package_id`),
  KEY `idx_bookings_doctor` (`doctor_id`),
  KEY `idx_bookings_slot` (`clinic_slot_id`),
  CONSTRAINT `fk_bookings_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_bookings_pet` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_bookings_sc` FOREIGN KEY (`service_category_id`) REFERENCES `service_categories` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_bookings_slot` FOREIGN KEY (`clinic_slot_id`) REFERENCES `clinic_slots` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_bookings_sp` FOREIGN KEY (`service_package_id`) REFERENCES `service_packages` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_bookings_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookings`
--

LOCK TABLES `bookings` WRITE;
/*!40000 ALTER TABLE `bookings` DISABLE KEYS */;
INSERT INTO `bookings` VALUES ('book-10ae69cf7d9b416d9df020ab231a613','PH-862224','usr-demo-01','pet-02','Bruno','klinik','pkg-01','Konsultasi Dokter Umum',150000.00,75000.00,'paid','completed',NULL,'2026-11-22 19:51:35','doc-01','drh. Sarah Paramitha, M.Si','cs-klinik-2026-11-22-10','2026-11-22','10:00:00','fast',1,1,NULL,NULL,NULL,NULL,'completed','2026-11-22 19:44:49'),('book-11c4206dfa2d4eb18255b9f47401e94','PH-811693','usr-demo-01','pet-01','Mochi','klinik','pkg-01','Konsultasi Dokter Umum',150000.00,75000.00,'paid','cancelled',NULL,NULL,'doc-01','drh. Sarah Paramitha, M.Si','cs-klinik-2026-11-22-09','2026-11-22','09:00:00','fast',1,1,NULL,NULL,NULL,NULL,'cancelled','2026-11-22 16:52:23'),('book-35e90ca8c7184ffab4100b61420b57e','PH-444965','usr-demo-01','pet-01','Mochi','klinik','pkg-01','Konsultasi Dokter Umum',150000.00,75000.00,'paid','completed',NULL,'2026-11-22 19:51:35','doc-01','drh. Sarah Paramitha, M.Si','cs-klinik-2026-11-22-09','2026-11-22','09:00:00','fast',1,1,NULL,NULL,NULL,NULL,'completed','2026-11-22 18:26:52'),('book-7bdfc74132b643479b70b7ff78745d4','PH-321494','usr-demo-01','pet-01','Mochi','klinik','pkg-02','Vaksinasi Tahunan Lengkap',320000.00,160000.00,'unpaid','cancelled',NULL,NULL,'doc-01','drh. Sarah Paramitha, M.Si','cs-klinik-2026-11-22-09','2026-11-22','09:00:00','scheduled',1,1,NULL,NULL,NULL,NULL,'cancelled','2026-11-22 17:40:16'),('book-8103dfbb33cb48c6b16247fc722df66','PH-725751','usr-demo-02','pet-03','Luna','klinik','pkg-01','Konsultasi Dokter Umum',150000.00,75000.00,'paid','cancelled',NULL,NULL,'doc-02','drh. Dimas Anggoro, Sp.B.Vet','cs-klinik-2026-11-22-09','2026-11-22','09:00:00','fast',1,1,NULL,NULL,NULL,NULL,'cancelled','2026-11-22 19:36:51'),('book-a3a6a96c98de48acbc8d162612a6b35','PH-170540','usr-demo-01','pet-01','Mochi','klinik','pkg-01','Konsultasi Dokter Umum',150000.00,75000.00,'paid','cancelled',NULL,NULL,'doc-01','drh. Sarah Paramitha, M.Si','cs-klinik-2026-11-22-09','2026-11-22','09:00:00','scheduled',0,0,'Test booking',NULL,NULL,NULL,'cancelled','2026-11-22 16:51:09'),('book-b97c5ba62e0249859002aa77a302254','PH-620268','usr-demo-01','pet-01','Mochi','klinik','pkg-01','Konsultasi Dokter Umum',150000.00,75000.00,'paid','cancelled',NULL,NULL,'doc-01','drh. Sarah Paramitha, M.Si','cs-klinik-2026-11-22-10','2026-11-22','10:00:00','fast',1,1,NULL,NULL,NULL,NULL,'cancelled','2026-11-22 17:49:47'),('book-cd7c74f0783543ff919dadb55781d9f','PH-519279','usr-demo-01','pet-01','Mochi','klinik','pkg-01','Konsultasi Dokter Umum',150000.00,75000.00,'paid','cancelled',NULL,NULL,'doc-01','drh. Sarah Paramitha, M.Si','cs-klinik-2026-11-22-09','2026-11-22','09:00:00','fast',1,1,NULL,NULL,NULL,NULL,'cancelled','2026-11-22 18:09:35'),('book-e9cbebeadf79491aa322e28fa16d0c3','PH-163065','usr-demo-01','pet-01','Mochi','klinik','pkg-01','Konsultasi Dokter Umum',150000.00,75000.00,'paid','cancelled',NULL,NULL,'doc-01','drh. Sarah Paramitha, M.Si','cs-klinik-2026-11-22-09','2026-11-22','09:00:00','fast',1,1,NULL,NULL,NULL,NULL,'cancelled','2026-11-22 16:53:29');
/*!40000 ALTER TABLE `bookings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `branches`
--

DROP TABLE IF EXISTS `branches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `branches` (
  `id` varchar(50) NOT NULL,
  `name` varchar(255) NOT NULL,
  `area` varchar(100) NOT NULL,
  `address` text NOT NULL,
  `is_main` tinyint(1) NOT NULL DEFAULT '0',
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `branches`
--

LOCK TABLES `branches` WRITE;
/*!40000 ALTER TABLE `branches` DISABLE KEYS */;
INSERT INTO `branches` VALUES ('bsd-city','PetHouse BSD City','Tangerang','Kawasan BSD City, Tangerang Selatan',0,3),('dago-heritage','PetHouse Dago Heritage','Bandung','Jl. Ir. H. Juanda (Dago), Bandung',0,5),('kebayoran-baru','PetHouse Kebayoran Baru','Jakarta Selatan','Jl. Wijaya I No. 45, Kebayoran Baru',0,2),('kelapa-gading','PetHouse Kelapa Gading','Jakarta Utara','Jl. Boulevard Barat Raya Blok LC No. 12, Kelapa Gading',1,1),('puri-indah','PetHouse Puri Indah','Jakarta Barat','Jl. Puri Indah Raya, Kembangan, Jakarta Barat',0,4);
/*!40000 ALTER TABLE `branches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `breeding_profiles`
--

DROP TABLE IF EXISTS `breeding_profiles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `breeding_profiles` (
  `id` varchar(64) NOT NULL,
  `pet_id` varchar(64) DEFAULT NULL,
  `owner_user_id` varchar(64) DEFAULT NULL,
  `gender` enum('jantan','betina') NOT NULL,
  `is_pedigree_certified` tinyint(1) NOT NULL DEFAULT '0',
  `certificate_number` varchar(100) DEFAULT NULL,
  `health_check_status` enum('verified','pending','unverified') NOT NULL DEFAULT 'pending',
  `stud_fee` decimal(12,2) DEFAULT NULL,
  `description` text,
  `photo_url` text,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_bp_pet` (`pet_id`),
  KEY `idx_bp_owner` (`owner_user_id`),
  CONSTRAINT `fk_bp_owner` FOREIGN KEY (`owner_user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_bp_pet` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `breeding_profiles`
--

LOCK TABLES `breeding_profiles` WRITE;
/*!40000 ALTER TABLE `breeding_profiles` DISABLE KEYS */;
INSERT INTO `breeding_profiles` VALUES ('bp-01','pet-01','usr-demo-01','betina',1,'PED-BSH-2024-0421','verified',NULL,'British Shorthair betina blue, vaksin lengkap, siap kawin.',NULL,1,'2026-11-22 16:33:27'),('bp-02','pet-03','usr-demo-02','betina',0,NULL,'pending',NULL,'Persian silver tabby, baru pertama kali breeding.',NULL,1,'2026-11-22 16:33:27');
/*!40000 ALTER TABLE `breeding_profiles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `breeding_requests`
--

DROP TABLE IF EXISTS `breeding_requests`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `breeding_requests` (
  `id` varchar(64) NOT NULL,
  `requester_user_id` varchar(64) DEFAULT NULL,
  `requester_profile_id` varchar(64) DEFAULT NULL,
  `target_profile_id` varchar(64) DEFAULT NULL,
  `message` text,
  `requested_date` date DEFAULT NULL,
  `requested_end_date` date DEFAULT NULL,
  `status` enum('pending','accepted','declined','completed') NOT NULL DEFAULT 'pending',
  `responded_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_br_requester` (`requester_user_id`),
  KEY `idx_br_req_profile` (`requester_profile_id`),
  KEY `idx_br_target_profile` (`target_profile_id`),
  CONSTRAINT `fk_br_req_profile` FOREIGN KEY (`requester_profile_id`) REFERENCES `breeding_profiles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_br_requester` FOREIGN KEY (`requester_user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_br_target_profile` FOREIGN KEY (`target_profile_id`) REFERENCES `breeding_profiles` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `breeding_requests`
--

LOCK TABLES `breeding_requests` WRITE;
/*!40000 ALTER TABLE `breeding_requests` DISABLE KEYS */;
/*!40000 ALTER TABLE `breeding_requests` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cart_items`
--

DROP TABLE IF EXISTS `cart_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart_items` (
  `id` varchar(64) NOT NULL,
  `user_id` varchar(64) DEFAULT NULL,
  `product_id` varchar(64) DEFAULT NULL,
  `quantity` int NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_cart_user_product` (`user_id`,`product_id`),
  KEY `idx_cart_product` (`product_id`),
  CONSTRAINT `fk_cart_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_cart_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart_items`
--

LOCK TABLES `cart_items` WRITE;
/*!40000 ALTER TABLE `cart_items` DISABLE KEYS */;
INSERT INTO `cart_items` VALUES ('crt-1f9466dce1a04ff194ddcee048cd1fde','usr-demo-01','2b1f388f-dba7-11f1-92be-0250c73a54e1',1,'2026-11-22 19:42:08','2026-11-22 19:42:08'),('crt-fba3ab4caf234b188853d5f9af169ec0','usr-demo-01','2b1f3d45-dba7-11f1-92be-0250c73a54e1',1,'2026-11-22 19:42:09','2026-11-22 19:42:09');
/*!40000 ALTER TABLE `cart_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `clinic_slots`
--

DROP TABLE IF EXISTS `clinic_slots`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `clinic_slots` (
  `id` varchar(64) NOT NULL,
  `service_category_id` varchar(50) NOT NULL,
  `slot_date` date NOT NULL,
  `slot_time` time NOT NULL,
  `capacity` int NOT NULL DEFAULT '4',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_clinic_slots` (`service_category_id`,`slot_date`,`slot_time`),
  CONSTRAINT `fk_cs_category` FOREIGN KEY (`service_category_id`) REFERENCES `service_categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `clinic_slots`
--

LOCK TABLES `clinic_slots` WRITE;
/*!40000 ALTER TABLE `clinic_slots` DISABLE KEYS */;
INSERT INTO `clinic_slots` VALUES ('cs-boarding-2026-11-22-09','boarding','2026-11-22','09:00:00',4),('cs-boarding-2026-11-22-10','boarding','2026-11-22','10:00:00',4),('cs-boarding-2026-11-22-11','boarding','2026-11-22','11:00:00',4),('cs-boarding-2026-11-22-12','boarding','2026-11-22','12:00:00',4),('cs-boarding-2026-11-22-13','boarding','2026-11-22','13:00:00',4),('cs-boarding-2026-11-22-14','boarding','2026-11-22','14:00:00',4),('cs-boarding-2026-11-22-15','boarding','2026-11-22','15:00:00',4),('cs-boarding-2026-11-22-16','boarding','2026-11-22','16:00:00',4),('cs-boarding-2026-11-23-09','boarding','2026-11-23','09:00:00',4),('cs-boarding-2026-11-23-10','boarding','2026-11-23','10:00:00',4),('cs-boarding-2026-11-23-11','boarding','2026-11-23','11:00:00',4),('cs-boarding-2026-11-23-12','boarding','2026-11-23','12:00:00',4),('cs-boarding-2026-11-23-13','boarding','2026-11-23','13:00:00',4),('cs-boarding-2026-11-23-14','boarding','2026-11-23','14:00:00',4),('cs-boarding-2026-11-23-15','boarding','2026-11-23','15:00:00',4),('cs-boarding-2026-11-23-16','boarding','2026-11-23','16:00:00',4),('cs-boarding-2026-11-24-09','boarding','2026-11-24','09:00:00',4),('cs-boarding-2026-11-24-10','boarding','2026-11-24','10:00:00',4),('cs-boarding-2026-11-24-11','boarding','2026-11-24','11:00:00',4),('cs-boarding-2026-11-24-12','boarding','2026-11-24','12:00:00',4),('cs-boarding-2026-11-24-13','boarding','2026-11-24','13:00:00',4),('cs-boarding-2026-11-24-14','boarding','2026-11-24','14:00:00',4),('cs-boarding-2026-11-24-15','boarding','2026-11-24','15:00:00',4),('cs-boarding-2026-11-24-16','boarding','2026-11-24','16:00:00',4),('cs-boarding-2026-11-25-09','boarding','2026-11-25','09:00:00',4),('cs-boarding-2026-11-25-10','boarding','2026-11-25','10:00:00',4),('cs-boarding-2026-11-25-11','boarding','2026-11-25','11:00:00',4),('cs-boarding-2026-11-25-12','boarding','2026-11-25','12:00:00',4),('cs-boarding-2026-11-25-13','boarding','2026-11-25','13:00:00',4),('cs-boarding-2026-11-25-14','boarding','2026-11-25','14:00:00',4),('cs-boarding-2026-11-25-15','boarding','2026-11-25','15:00:00',4),('cs-boarding-2026-11-25-16','boarding','2026-11-25','16:00:00',4),('cs-boarding-2026-11-26-09','boarding','2026-11-26','09:00:00',4),('cs-boarding-2026-11-26-10','boarding','2026-11-26','10:00:00',4),('cs-boarding-2026-11-26-11','boarding','2026-11-26','11:00:00',4),('cs-boarding-2026-11-26-12','boarding','2026-11-26','12:00:00',4),('cs-boarding-2026-11-26-13','boarding','2026-11-26','13:00:00',4),('cs-boarding-2026-11-26-14','boarding','2026-11-26','14:00:00',4),('cs-boarding-2026-11-26-15','boarding','2026-11-26','15:00:00',4),('cs-boarding-2026-11-26-16','boarding','2026-11-26','16:00:00',4),('cs-boarding-2026-11-27-09','boarding','2026-11-27','09:00:00',4),('cs-boarding-2026-11-27-10','boarding','2026-11-27','10:00:00',4),('cs-boarding-2026-11-27-11','boarding','2026-11-27','11:00:00',4),('cs-boarding-2026-11-27-12','boarding','2026-11-27','12:00:00',4),('cs-boarding-2026-11-27-13','boarding','2026-11-27','13:00:00',4),('cs-boarding-2026-11-27-14','boarding','2026-11-27','14:00:00',4),('cs-boarding-2026-11-27-15','boarding','2026-11-27','15:00:00',4),('cs-boarding-2026-11-27-16','boarding','2026-11-27','16:00:00',4),('cs-boarding-2026-11-28-09','boarding','2026-11-28','09:00:00',4),('cs-boarding-2026-11-28-10','boarding','2026-11-28','10:00:00',4),('cs-boarding-2026-11-28-11','boarding','2026-11-28','11:00:00',4),('cs-boarding-2026-11-28-12','boarding','2026-11-28','12:00:00',4),('cs-boarding-2026-11-28-13','boarding','2026-11-28','13:00:00',4),('cs-boarding-2026-11-28-14','boarding','2026-11-28','14:00:00',4),('cs-boarding-2026-11-28-15','boarding','2026-11-28','15:00:00',4),('cs-boarding-2026-11-28-16','boarding','2026-11-28','16:00:00',4),('cs-boarding-2026-11-29-09','boarding','2026-11-29','09:00:00',4),('cs-boarding-2026-11-29-10','boarding','2026-11-29','10:00:00',4),('cs-boarding-2026-11-29-11','boarding','2026-11-29','11:00:00',4),('cs-boarding-2026-11-29-12','boarding','2026-11-29','12:00:00',4),('cs-boarding-2026-11-29-13','boarding','2026-11-29','13:00:00',4),('cs-boarding-2026-11-29-14','boarding','2026-11-29','14:00:00',4),('cs-boarding-2026-11-29-15','boarding','2026-11-29','15:00:00',4),('cs-boarding-2026-11-29-16','boarding','2026-11-29','16:00:00',4),('cs-boarding-2026-11-30-09','boarding','2026-11-30','09:00:00',4),('cs-boarding-2026-11-30-10','boarding','2026-11-30','10:00:00',4),('cs-boarding-2026-11-30-11','boarding','2026-11-30','11:00:00',4),('cs-boarding-2026-11-30-12','boarding','2026-11-30','12:00:00',4),('cs-boarding-2026-11-30-13','boarding','2026-11-30','13:00:00',4),('cs-boarding-2026-11-30-14','boarding','2026-11-30','14:00:00',4),('cs-boarding-2026-11-30-15','boarding','2026-11-30','15:00:00',4),('cs-boarding-2026-11-30-16','boarding','2026-11-30','16:00:00',4),('cs-boarding-2026-12-01-09','boarding','2026-12-01','09:00:00',4),('cs-boarding-2026-12-01-10','boarding','2026-12-01','10:00:00',4),('cs-boarding-2026-12-01-11','boarding','2026-12-01','11:00:00',4),('cs-boarding-2026-12-01-12','boarding','2026-12-01','12:00:00',4),('cs-boarding-2026-12-01-13','boarding','2026-12-01','13:00:00',4),('cs-boarding-2026-12-01-14','boarding','2026-12-01','14:00:00',4),('cs-boarding-2026-12-01-15','boarding','2026-12-01','15:00:00',4),('cs-boarding-2026-12-01-16','boarding','2026-12-01','16:00:00',4),('cs-boarding-2026-12-02-09','boarding','2026-12-02','09:00:00',4),('cs-boarding-2026-12-02-10','boarding','2026-12-02','10:00:00',4),('cs-boarding-2026-12-02-11','boarding','2026-12-02','11:00:00',4),('cs-boarding-2026-12-02-12','boarding','2026-12-02','12:00:00',4),('cs-boarding-2026-12-02-13','boarding','2026-12-02','13:00:00',4),('cs-boarding-2026-12-02-14','boarding','2026-12-02','14:00:00',4),('cs-boarding-2026-12-02-15','boarding','2026-12-02','15:00:00',4),('cs-boarding-2026-12-02-16','boarding','2026-12-02','16:00:00',4),('cs-boarding-2026-12-03-09','boarding','2026-12-03','09:00:00',4),('cs-boarding-2026-12-03-10','boarding','2026-12-03','10:00:00',4),('cs-boarding-2026-12-03-11','boarding','2026-12-03','11:00:00',4),('cs-boarding-2026-12-03-12','boarding','2026-12-03','12:00:00',4),('cs-boarding-2026-12-03-13','boarding','2026-12-03','13:00:00',4),('cs-boarding-2026-12-03-14','boarding','2026-12-03','14:00:00',4),('cs-boarding-2026-12-03-15','boarding','2026-12-03','15:00:00',4),('cs-boarding-2026-12-03-16','boarding','2026-12-03','16:00:00',4),('cs-boarding-2026-12-04-09','boarding','2026-12-04','09:00:00',4),('cs-boarding-2026-12-04-10','boarding','2026-12-04','10:00:00',4),('cs-boarding-2026-12-04-11','boarding','2026-12-04','11:00:00',4),('cs-boarding-2026-12-04-12','boarding','2026-12-04','12:00:00',4),('cs-boarding-2026-12-04-13','boarding','2026-12-04','13:00:00',4),('cs-boarding-2026-12-04-14','boarding','2026-12-04','14:00:00',4),('cs-boarding-2026-12-04-15','boarding','2026-12-04','15:00:00',4),('cs-boarding-2026-12-04-16','boarding','2026-12-04','16:00:00',4),('cs-boarding-2026-12-05-09','boarding','2026-12-05','09:00:00',4),('cs-boarding-2026-12-05-10','boarding','2026-12-05','10:00:00',4),('cs-boarding-2026-12-05-11','boarding','2026-12-05','11:00:00',4),('cs-boarding-2026-12-05-12','boarding','2026-12-05','12:00:00',4),('cs-boarding-2026-12-05-13','boarding','2026-12-05','13:00:00',4),('cs-boarding-2026-12-05-14','boarding','2026-12-05','14:00:00',4),('cs-boarding-2026-12-05-15','boarding','2026-12-05','15:00:00',4),('cs-boarding-2026-12-05-16','boarding','2026-12-05','16:00:00',4),('cs-boarding-2026-12-06-09','boarding','2026-12-06','09:00:00',4),('cs-boarding-2026-12-06-10','boarding','2026-12-06','10:00:00',4),('cs-boarding-2026-12-06-11','boarding','2026-12-06','11:00:00',4),('cs-boarding-2026-12-06-12','boarding','2026-12-06','12:00:00',4),('cs-boarding-2026-12-06-13','boarding','2026-12-06','13:00:00',4),('cs-boarding-2026-12-06-14','boarding','2026-12-06','14:00:00',4),('cs-boarding-2026-12-06-15','boarding','2026-12-06','15:00:00',4),('cs-boarding-2026-12-06-16','boarding','2026-12-06','16:00:00',4),('cs-boarding-2026-12-07-09','boarding','2026-12-07','09:00:00',4),('cs-boarding-2026-12-07-10','boarding','2026-12-07','10:00:00',4),('cs-boarding-2026-12-07-11','boarding','2026-12-07','11:00:00',4),('cs-boarding-2026-12-07-12','boarding','2026-12-07','12:00:00',4),('cs-boarding-2026-12-07-13','boarding','2026-12-07','13:00:00',4),('cs-boarding-2026-12-07-14','boarding','2026-12-07','14:00:00',4),('cs-boarding-2026-12-07-15','boarding','2026-12-07','15:00:00',4),('cs-boarding-2026-12-07-16','boarding','2026-12-07','16:00:00',4),('cs-boarding-2026-12-08-09','boarding','2026-12-08','09:00:00',4),('cs-boarding-2026-12-08-10','boarding','2026-12-08','10:00:00',4),('cs-boarding-2026-12-08-11','boarding','2026-12-08','11:00:00',4),('cs-boarding-2026-12-08-12','boarding','2026-12-08','12:00:00',4),('cs-boarding-2026-12-08-13','boarding','2026-12-08','13:00:00',4),('cs-boarding-2026-12-08-14','boarding','2026-12-08','14:00:00',4),('cs-boarding-2026-12-08-15','boarding','2026-12-08','15:00:00',4),('cs-boarding-2026-12-08-16','boarding','2026-12-08','16:00:00',4),('cs-boarding-2026-12-09-09','boarding','2026-12-09','09:00:00',4),('cs-boarding-2026-12-09-10','boarding','2026-12-09','10:00:00',4),('cs-boarding-2026-12-09-11','boarding','2026-12-09','11:00:00',4),('cs-boarding-2026-12-09-12','boarding','2026-12-09','12:00:00',4),('cs-boarding-2026-12-09-13','boarding','2026-12-09','13:00:00',4),('cs-boarding-2026-12-09-14','boarding','2026-12-09','14:00:00',4),('cs-boarding-2026-12-09-15','boarding','2026-12-09','15:00:00',4),('cs-boarding-2026-12-09-16','boarding','2026-12-09','16:00:00',4),('cs-boarding-2026-12-10-09','boarding','2026-12-10','09:00:00',4),('cs-boarding-2026-12-10-10','boarding','2026-12-10','10:00:00',4),('cs-boarding-2026-12-10-11','boarding','2026-12-10','11:00:00',4),('cs-boarding-2026-12-10-12','boarding','2026-12-10','12:00:00',4),('cs-boarding-2026-12-10-13','boarding','2026-12-10','13:00:00',4),('cs-boarding-2026-12-10-14','boarding','2026-12-10','14:00:00',4),('cs-boarding-2026-12-10-15','boarding','2026-12-10','15:00:00',4),('cs-boarding-2026-12-10-16','boarding','2026-12-10','16:00:00',4),('cs-boarding-2026-12-11-09','boarding','2026-12-11','09:00:00',4),('cs-boarding-2026-12-11-10','boarding','2026-12-11','10:00:00',4),('cs-boarding-2026-12-11-11','boarding','2026-12-11','11:00:00',4),('cs-boarding-2026-12-11-12','boarding','2026-12-11','12:00:00',4),('cs-boarding-2026-12-11-13','boarding','2026-12-11','13:00:00',4),('cs-boarding-2026-12-11-14','boarding','2026-12-11','14:00:00',4),('cs-boarding-2026-12-11-15','boarding','2026-12-11','15:00:00',4),('cs-boarding-2026-12-11-16','boarding','2026-12-11','16:00:00',4),('cs-boarding-2026-12-12-09','boarding','2026-12-12','09:00:00',4),('cs-boarding-2026-12-12-10','boarding','2026-12-12','10:00:00',4),('cs-boarding-2026-12-12-11','boarding','2026-12-12','11:00:00',4),('cs-boarding-2026-12-12-12','boarding','2026-12-12','12:00:00',4),('cs-boarding-2026-12-12-13','boarding','2026-12-12','13:00:00',4),('cs-boarding-2026-12-12-14','boarding','2026-12-12','14:00:00',4),('cs-boarding-2026-12-12-15','boarding','2026-12-12','15:00:00',4),('cs-boarding-2026-12-12-16','boarding','2026-12-12','16:00:00',4),('cs-boarding-2026-12-13-09','boarding','2026-12-13','09:00:00',4),('cs-boarding-2026-12-13-10','boarding','2026-12-13','10:00:00',4),('cs-boarding-2026-12-13-11','boarding','2026-12-13','11:00:00',4),('cs-boarding-2026-12-13-12','boarding','2026-12-13','12:00:00',4),('cs-boarding-2026-12-13-13','boarding','2026-12-13','13:00:00',4),('cs-boarding-2026-12-13-14','boarding','2026-12-13','14:00:00',4),('cs-boarding-2026-12-13-15','boarding','2026-12-13','15:00:00',4),('cs-boarding-2026-12-13-16','boarding','2026-12-13','16:00:00',4),('cs-boarding-2026-12-14-09','boarding','2026-12-14','09:00:00',4),('cs-boarding-2026-12-14-10','boarding','2026-12-14','10:00:00',4),('cs-boarding-2026-12-14-11','boarding','2026-12-14','11:00:00',4),('cs-boarding-2026-12-14-12','boarding','2026-12-14','12:00:00',4),('cs-boarding-2026-12-14-13','boarding','2026-12-14','13:00:00',4),('cs-boarding-2026-12-14-14','boarding','2026-12-14','14:00:00',4),('cs-boarding-2026-12-14-15','boarding','2026-12-14','15:00:00',4),('cs-boarding-2026-12-14-16','boarding','2026-12-14','16:00:00',4),('cs-boarding-2026-12-15-09','boarding','2026-12-15','09:00:00',4),('cs-boarding-2026-12-15-10','boarding','2026-12-15','10:00:00',4),('cs-boarding-2026-12-15-11','boarding','2026-12-15','11:00:00',4),('cs-boarding-2026-12-15-12','boarding','2026-12-15','12:00:00',4),('cs-boarding-2026-12-15-13','boarding','2026-12-15','13:00:00',4),('cs-boarding-2026-12-15-14','boarding','2026-12-15','14:00:00',4),('cs-boarding-2026-12-15-15','boarding','2026-12-15','15:00:00',4),('cs-boarding-2026-12-15-16','boarding','2026-12-15','16:00:00',4),('cs-grooming-2026-11-22-09','grooming','2026-11-22','09:00:00',4),('cs-grooming-2026-11-22-10','grooming','2026-11-22','10:00:00',4),('cs-grooming-2026-11-22-11','grooming','2026-11-22','11:00:00',4),('cs-grooming-2026-11-22-12','grooming','2026-11-22','12:00:00',4),('cs-grooming-2026-11-22-13','grooming','2026-11-22','13:00:00',4),('cs-grooming-2026-11-22-14','grooming','2026-11-22','14:00:00',4),('cs-grooming-2026-11-22-15','grooming','2026-11-22','15:00:00',4),('cs-grooming-2026-11-22-16','grooming','2026-11-22','16:00:00',4),('cs-grooming-2026-11-23-09','grooming','2026-11-23','09:00:00',4),('cs-grooming-2026-11-23-10','grooming','2026-11-23','10:00:00',4),('cs-grooming-2026-11-23-11','grooming','2026-11-23','11:00:00',4),('cs-grooming-2026-11-23-12','grooming','2026-11-23','12:00:00',4),('cs-grooming-2026-11-23-13','grooming','2026-11-23','13:00:00',4),('cs-grooming-2026-11-23-14','grooming','2026-11-23','14:00:00',4),('cs-grooming-2026-11-23-15','grooming','2026-11-23','15:00:00',4),('cs-grooming-2026-11-23-16','grooming','2026-11-23','16:00:00',4),('cs-grooming-2026-11-24-09','grooming','2026-11-24','09:00:00',4),('cs-grooming-2026-11-24-10','grooming','2026-11-24','10:00:00',4),('cs-grooming-2026-11-24-11','grooming','2026-11-24','11:00:00',4),('cs-grooming-2026-11-24-12','grooming','2026-11-24','12:00:00',4),('cs-grooming-2026-11-24-13','grooming','2026-11-24','13:00:00',4),('cs-grooming-2026-11-24-14','grooming','2026-11-24','14:00:00',4),('cs-grooming-2026-11-24-15','grooming','2026-11-24','15:00:00',4),('cs-grooming-2026-11-24-16','grooming','2026-11-24','16:00:00',4),('cs-grooming-2026-11-25-09','grooming','2026-11-25','09:00:00',4),('cs-grooming-2026-11-25-10','grooming','2026-11-25','10:00:00',4),('cs-grooming-2026-11-25-11','grooming','2026-11-25','11:00:00',4),('cs-grooming-2026-11-25-12','grooming','2026-11-25','12:00:00',4),('cs-grooming-2026-11-25-13','grooming','2026-11-25','13:00:00',4),('cs-grooming-2026-11-25-14','grooming','2026-11-25','14:00:00',4),('cs-grooming-2026-11-25-15','grooming','2026-11-25','15:00:00',4),('cs-grooming-2026-11-25-16','grooming','2026-11-25','16:00:00',4),('cs-grooming-2026-11-26-09','grooming','2026-11-26','09:00:00',4),('cs-grooming-2026-11-26-10','grooming','2026-11-26','10:00:00',4),('cs-grooming-2026-11-26-11','grooming','2026-11-26','11:00:00',4),('cs-grooming-2026-11-26-12','grooming','2026-11-26','12:00:00',4),('cs-grooming-2026-11-26-13','grooming','2026-11-26','13:00:00',4),('cs-grooming-2026-11-26-14','grooming','2026-11-26','14:00:00',4),('cs-grooming-2026-11-26-15','grooming','2026-11-26','15:00:00',4),('cs-grooming-2026-11-26-16','grooming','2026-11-26','16:00:00',4),('cs-grooming-2026-11-27-09','grooming','2026-11-27','09:00:00',4),('cs-grooming-2026-11-27-10','grooming','2026-11-27','10:00:00',4),('cs-grooming-2026-11-27-11','grooming','2026-11-27','11:00:00',4),('cs-grooming-2026-11-27-12','grooming','2026-11-27','12:00:00',4),('cs-grooming-2026-11-27-13','grooming','2026-11-27','13:00:00',4),('cs-grooming-2026-11-27-14','grooming','2026-11-27','14:00:00',4),('cs-grooming-2026-11-27-15','grooming','2026-11-27','15:00:00',4),('cs-grooming-2026-11-27-16','grooming','2026-11-27','16:00:00',4),('cs-grooming-2026-11-28-09','grooming','2026-11-28','09:00:00',4),('cs-grooming-2026-11-28-10','grooming','2026-11-28','10:00:00',4),('cs-grooming-2026-11-28-11','grooming','2026-11-28','11:00:00',4),('cs-grooming-2026-11-28-12','grooming','2026-11-28','12:00:00',4),('cs-grooming-2026-11-28-13','grooming','2026-11-28','13:00:00',4),('cs-grooming-2026-11-28-14','grooming','2026-11-28','14:00:00',4),('cs-grooming-2026-11-28-15','grooming','2026-11-28','15:00:00',4),('cs-grooming-2026-11-28-16','grooming','2026-11-28','16:00:00',4),('cs-grooming-2026-11-29-09','grooming','2026-11-29','09:00:00',4),('cs-grooming-2026-11-29-10','grooming','2026-11-29','10:00:00',4),('cs-grooming-2026-11-29-11','grooming','2026-11-29','11:00:00',4),('cs-grooming-2026-11-29-12','grooming','2026-11-29','12:00:00',4),('cs-grooming-2026-11-29-13','grooming','2026-11-29','13:00:00',4),('cs-grooming-2026-11-29-14','grooming','2026-11-29','14:00:00',4),('cs-grooming-2026-11-29-15','grooming','2026-11-29','15:00:00',4),('cs-grooming-2026-11-29-16','grooming','2026-11-29','16:00:00',4),('cs-grooming-2026-11-30-09','grooming','2026-11-30','09:00:00',4),('cs-grooming-2026-11-30-10','grooming','2026-11-30','10:00:00',4),('cs-grooming-2026-11-30-11','grooming','2026-11-30','11:00:00',4),('cs-grooming-2026-11-30-12','grooming','2026-11-30','12:00:00',4),('cs-grooming-2026-11-30-13','grooming','2026-11-30','13:00:00',4),('cs-grooming-2026-11-30-14','grooming','2026-11-30','14:00:00',4),('cs-grooming-2026-11-30-15','grooming','2026-11-30','15:00:00',4),('cs-grooming-2026-11-30-16','grooming','2026-11-30','16:00:00',4),('cs-grooming-2026-12-01-09','grooming','2026-12-01','09:00:00',4),('cs-grooming-2026-12-01-10','grooming','2026-12-01','10:00:00',4),('cs-grooming-2026-12-01-11','grooming','2026-12-01','11:00:00',4),('cs-grooming-2026-12-01-12','grooming','2026-12-01','12:00:00',4),('cs-grooming-2026-12-01-13','grooming','2026-12-01','13:00:00',4),('cs-grooming-2026-12-01-14','grooming','2026-12-01','14:00:00',4),('cs-grooming-2026-12-01-15','grooming','2026-12-01','15:00:00',4),('cs-grooming-2026-12-01-16','grooming','2026-12-01','16:00:00',4),('cs-grooming-2026-12-02-09','grooming','2026-12-02','09:00:00',4),('cs-grooming-2026-12-02-10','grooming','2026-12-02','10:00:00',4),('cs-grooming-2026-12-02-11','grooming','2026-12-02','11:00:00',4),('cs-grooming-2026-12-02-12','grooming','2026-12-02','12:00:00',4),('cs-grooming-2026-12-02-13','grooming','2026-12-02','13:00:00',4),('cs-grooming-2026-12-02-14','grooming','2026-12-02','14:00:00',4),('cs-grooming-2026-12-02-15','grooming','2026-12-02','15:00:00',4),('cs-grooming-2026-12-02-16','grooming','2026-12-02','16:00:00',4),('cs-grooming-2026-12-03-09','grooming','2026-12-03','09:00:00',4),('cs-grooming-2026-12-03-10','grooming','2026-12-03','10:00:00',4),('cs-grooming-2026-12-03-11','grooming','2026-12-03','11:00:00',4),('cs-grooming-2026-12-03-12','grooming','2026-12-03','12:00:00',4),('cs-grooming-2026-12-03-13','grooming','2026-12-03','13:00:00',4),('cs-grooming-2026-12-03-14','grooming','2026-12-03','14:00:00',4),('cs-grooming-2026-12-03-15','grooming','2026-12-03','15:00:00',4),('cs-grooming-2026-12-03-16','grooming','2026-12-03','16:00:00',4),('cs-grooming-2026-12-04-09','grooming','2026-12-04','09:00:00',4),('cs-grooming-2026-12-04-10','grooming','2026-12-04','10:00:00',4),('cs-grooming-2026-12-04-11','grooming','2026-12-04','11:00:00',4),('cs-grooming-2026-12-04-12','grooming','2026-12-04','12:00:00',4),('cs-grooming-2026-12-04-13','grooming','2026-12-04','13:00:00',4),('cs-grooming-2026-12-04-14','grooming','2026-12-04','14:00:00',4),('cs-grooming-2026-12-04-15','grooming','2026-12-04','15:00:00',4),('cs-grooming-2026-12-04-16','grooming','2026-12-04','16:00:00',4),('cs-grooming-2026-12-05-09','grooming','2026-12-05','09:00:00',4),('cs-grooming-2026-12-05-10','grooming','2026-12-05','10:00:00',4),('cs-grooming-2026-12-05-11','grooming','2026-12-05','11:00:00',4),('cs-grooming-2026-12-05-12','grooming','2026-12-05','12:00:00',4),('cs-grooming-2026-12-05-13','grooming','2026-12-05','13:00:00',4),('cs-grooming-2026-12-05-14','grooming','2026-12-05','14:00:00',4),('cs-grooming-2026-12-05-15','grooming','2026-12-05','15:00:00',4),('cs-grooming-2026-12-05-16','grooming','2026-12-05','16:00:00',4),('cs-grooming-2026-12-06-09','grooming','2026-12-06','09:00:00',4),('cs-grooming-2026-12-06-10','grooming','2026-12-06','10:00:00',4),('cs-grooming-2026-12-06-11','grooming','2026-12-06','11:00:00',4),('cs-grooming-2026-12-06-12','grooming','2026-12-06','12:00:00',4),('cs-grooming-2026-12-06-13','grooming','2026-12-06','13:00:00',4),('cs-grooming-2026-12-06-14','grooming','2026-12-06','14:00:00',4),('cs-grooming-2026-12-06-15','grooming','2026-12-06','15:00:00',4),('cs-grooming-2026-12-06-16','grooming','2026-12-06','16:00:00',4),('cs-grooming-2026-12-07-09','grooming','2026-12-07','09:00:00',4),('cs-grooming-2026-12-07-10','grooming','2026-12-07','10:00:00',4),('cs-grooming-2026-12-07-11','grooming','2026-12-07','11:00:00',4),('cs-grooming-2026-12-07-12','grooming','2026-12-07','12:00:00',4),('cs-grooming-2026-12-07-13','grooming','2026-12-07','13:00:00',4),('cs-grooming-2026-12-07-14','grooming','2026-12-07','14:00:00',4),('cs-grooming-2026-12-07-15','grooming','2026-12-07','15:00:00',4),('cs-grooming-2026-12-07-16','grooming','2026-12-07','16:00:00',4),('cs-grooming-2026-12-08-09','grooming','2026-12-08','09:00:00',4),('cs-grooming-2026-12-08-10','grooming','2026-12-08','10:00:00',4),('cs-grooming-2026-12-08-11','grooming','2026-12-08','11:00:00',4),('cs-grooming-2026-12-08-12','grooming','2026-12-08','12:00:00',4),('cs-grooming-2026-12-08-13','grooming','2026-12-08','13:00:00',4),('cs-grooming-2026-12-08-14','grooming','2026-12-08','14:00:00',4),('cs-grooming-2026-12-08-15','grooming','2026-12-08','15:00:00',4),('cs-grooming-2026-12-08-16','grooming','2026-12-08','16:00:00',4),('cs-grooming-2026-12-09-09','grooming','2026-12-09','09:00:00',4),('cs-grooming-2026-12-09-10','grooming','2026-12-09','10:00:00',4),('cs-grooming-2026-12-09-11','grooming','2026-12-09','11:00:00',4),('cs-grooming-2026-12-09-12','grooming','2026-12-09','12:00:00',4),('cs-grooming-2026-12-09-13','grooming','2026-12-09','13:00:00',4),('cs-grooming-2026-12-09-14','grooming','2026-12-09','14:00:00',4),('cs-grooming-2026-12-09-15','grooming','2026-12-09','15:00:00',4),('cs-grooming-2026-12-09-16','grooming','2026-12-09','16:00:00',4),('cs-grooming-2026-12-10-09','grooming','2026-12-10','09:00:00',4),('cs-grooming-2026-12-10-10','grooming','2026-12-10','10:00:00',4),('cs-grooming-2026-12-10-11','grooming','2026-12-10','11:00:00',4),('cs-grooming-2026-12-10-12','grooming','2026-12-10','12:00:00',4),('cs-grooming-2026-12-10-13','grooming','2026-12-10','13:00:00',4),('cs-grooming-2026-12-10-14','grooming','2026-12-10','14:00:00',4),('cs-grooming-2026-12-10-15','grooming','2026-12-10','15:00:00',4),('cs-grooming-2026-12-10-16','grooming','2026-12-10','16:00:00',4),('cs-grooming-2026-12-11-09','grooming','2026-12-11','09:00:00',4),('cs-grooming-2026-12-11-10','grooming','2026-12-11','10:00:00',4),('cs-grooming-2026-12-11-11','grooming','2026-12-11','11:00:00',4),('cs-grooming-2026-12-11-12','grooming','2026-12-11','12:00:00',4),('cs-grooming-2026-12-11-13','grooming','2026-12-11','13:00:00',4),('cs-grooming-2026-12-11-14','grooming','2026-12-11','14:00:00',4),('cs-grooming-2026-12-11-15','grooming','2026-12-11','15:00:00',4),('cs-grooming-2026-12-11-16','grooming','2026-12-11','16:00:00',4),('cs-grooming-2026-12-12-09','grooming','2026-12-12','09:00:00',4),('cs-grooming-2026-12-12-10','grooming','2026-12-12','10:00:00',4),('cs-grooming-2026-12-12-11','grooming','2026-12-12','11:00:00',4),('cs-grooming-2026-12-12-12','grooming','2026-12-12','12:00:00',4),('cs-grooming-2026-12-12-13','grooming','2026-12-12','13:00:00',4),('cs-grooming-2026-12-12-14','grooming','2026-12-12','14:00:00',4),('cs-grooming-2026-12-12-15','grooming','2026-12-12','15:00:00',4),('cs-grooming-2026-12-12-16','grooming','2026-12-12','16:00:00',4),('cs-grooming-2026-12-13-09','grooming','2026-12-13','09:00:00',4),('cs-grooming-2026-12-13-10','grooming','2026-12-13','10:00:00',4),('cs-grooming-2026-12-13-11','grooming','2026-12-13','11:00:00',4),('cs-grooming-2026-12-13-12','grooming','2026-12-13','12:00:00',4),('cs-grooming-2026-12-13-13','grooming','2026-12-13','13:00:00',4),('cs-grooming-2026-12-13-14','grooming','2026-12-13','14:00:00',4),('cs-grooming-2026-12-13-15','grooming','2026-12-13','15:00:00',4),('cs-grooming-2026-12-13-16','grooming','2026-12-13','16:00:00',4),('cs-grooming-2026-12-14-09','grooming','2026-12-14','09:00:00',4),('cs-grooming-2026-12-14-10','grooming','2026-12-14','10:00:00',4),('cs-grooming-2026-12-14-11','grooming','2026-12-14','11:00:00',4),('cs-grooming-2026-12-14-12','grooming','2026-12-14','12:00:00',4),('cs-grooming-2026-12-14-13','grooming','2026-12-14','13:00:00',4),('cs-grooming-2026-12-14-14','grooming','2026-12-14','14:00:00',4),('cs-grooming-2026-12-14-15','grooming','2026-12-14','15:00:00',4),('cs-grooming-2026-12-14-16','grooming','2026-12-14','16:00:00',4),('cs-grooming-2026-12-15-09','grooming','2026-12-15','09:00:00',4),('cs-grooming-2026-12-15-10','grooming','2026-12-15','10:00:00',4),('cs-grooming-2026-12-15-11','grooming','2026-12-15','11:00:00',4),('cs-grooming-2026-12-15-12','grooming','2026-12-15','12:00:00',4),('cs-grooming-2026-12-15-13','grooming','2026-12-15','13:00:00',4),('cs-grooming-2026-12-15-14','grooming','2026-12-15','14:00:00',4),('cs-grooming-2026-12-15-15','grooming','2026-12-15','15:00:00',4),('cs-grooming-2026-12-15-16','grooming','2026-12-15','16:00:00',4),('cs-klinik-2026-11-22-09','klinik','2026-11-22','09:00:00',4),('cs-klinik-2026-11-22-10','klinik','2026-11-22','10:00:00',4),('cs-klinik-2026-11-22-11','klinik','2026-11-22','11:00:00',4),('cs-klinik-2026-11-22-12','klinik','2026-11-22','12:00:00',4),('cs-klinik-2026-11-22-13','klinik','2026-11-22','13:00:00',4),('cs-klinik-2026-11-22-14','klinik','2026-11-22','14:00:00',4),('cs-klinik-2026-11-22-15','klinik','2026-11-22','15:00:00',4),('cs-klinik-2026-11-22-16','klinik','2026-11-22','16:00:00',4),('cs-klinik-2026-11-23-09','klinik','2026-11-23','09:00:00',4),('cs-klinik-2026-11-23-10','klinik','2026-11-23','10:00:00',4),('cs-klinik-2026-11-23-11','klinik','2026-11-23','11:00:00',4),('cs-klinik-2026-11-23-12','klinik','2026-11-23','12:00:00',4),('cs-klinik-2026-11-23-13','klinik','2026-11-23','13:00:00',4),('cs-klinik-2026-11-23-14','klinik','2026-11-23','14:00:00',4),('cs-klinik-2026-11-23-15','klinik','2026-11-23','15:00:00',4),('cs-klinik-2026-11-23-16','klinik','2026-11-23','16:00:00',4),('cs-klinik-2026-11-24-09','klinik','2026-11-24','09:00:00',4),('cs-klinik-2026-11-24-10','klinik','2026-11-24','10:00:00',4),('cs-klinik-2026-11-24-11','klinik','2026-11-24','11:00:00',4),('cs-klinik-2026-11-24-12','klinik','2026-11-24','12:00:00',4),('cs-klinik-2026-11-24-13','klinik','2026-11-24','13:00:00',4),('cs-klinik-2026-11-24-14','klinik','2026-11-24','14:00:00',4),('cs-klinik-2026-11-24-15','klinik','2026-11-24','15:00:00',4),('cs-klinik-2026-11-24-16','klinik','2026-11-24','16:00:00',4),('cs-klinik-2026-11-25-09','klinik','2026-11-25','09:00:00',4),('cs-klinik-2026-11-25-10','klinik','2026-11-25','10:00:00',4),('cs-klinik-2026-11-25-11','klinik','2026-11-25','11:00:00',4),('cs-klinik-2026-11-25-12','klinik','2026-11-25','12:00:00',4),('cs-klinik-2026-11-25-13','klinik','2026-11-25','13:00:00',4),('cs-klinik-2026-11-25-14','klinik','2026-11-25','14:00:00',4),('cs-klinik-2026-11-25-15','klinik','2026-11-25','15:00:00',4),('cs-klinik-2026-11-25-16','klinik','2026-11-25','16:00:00',4),('cs-klinik-2026-11-26-09','klinik','2026-11-26','09:00:00',4),('cs-klinik-2026-11-26-10','klinik','2026-11-26','10:00:00',4),('cs-klinik-2026-11-26-11','klinik','2026-11-26','11:00:00',4),('cs-klinik-2026-11-26-12','klinik','2026-11-26','12:00:00',4),('cs-klinik-2026-11-26-13','klinik','2026-11-26','13:00:00',4),('cs-klinik-2026-11-26-14','klinik','2026-11-26','14:00:00',4),('cs-klinik-2026-11-26-15','klinik','2026-11-26','15:00:00',4),('cs-klinik-2026-11-26-16','klinik','2026-11-26','16:00:00',4),('cs-klinik-2026-11-27-09','klinik','2026-11-27','09:00:00',4),('cs-klinik-2026-11-27-10','klinik','2026-11-27','10:00:00',4),('cs-klinik-2026-11-27-11','klinik','2026-11-27','11:00:00',4),('cs-klinik-2026-11-27-12','klinik','2026-11-27','12:00:00',4),('cs-klinik-2026-11-27-13','klinik','2026-11-27','13:00:00',4),('cs-klinik-2026-11-27-14','klinik','2026-11-27','14:00:00',4),('cs-klinik-2026-11-27-15','klinik','2026-11-27','15:00:00',4),('cs-klinik-2026-11-27-16','klinik','2026-11-27','16:00:00',4),('cs-klinik-2026-11-28-09','klinik','2026-11-28','09:00:00',4),('cs-klinik-2026-11-28-10','klinik','2026-11-28','10:00:00',4),('cs-klinik-2026-11-28-11','klinik','2026-11-28','11:00:00',4),('cs-klinik-2026-11-28-12','klinik','2026-11-28','12:00:00',4),('cs-klinik-2026-11-28-13','klinik','2026-11-28','13:00:00',4),('cs-klinik-2026-11-28-14','klinik','2026-11-28','14:00:00',4),('cs-klinik-2026-11-28-15','klinik','2026-11-28','15:00:00',4),('cs-klinik-2026-11-28-16','klinik','2026-11-28','16:00:00',4),('cs-klinik-2026-11-29-09','klinik','2026-11-29','09:00:00',4),('cs-klinik-2026-11-29-10','klinik','2026-11-29','10:00:00',4),('cs-klinik-2026-11-29-11','klinik','2026-11-29','11:00:00',4),('cs-klinik-2026-11-29-12','klinik','2026-11-29','12:00:00',4),('cs-klinik-2026-11-29-13','klinik','2026-11-29','13:00:00',4),('cs-klinik-2026-11-29-14','klinik','2026-11-29','14:00:00',4),('cs-klinik-2026-11-29-15','klinik','2026-11-29','15:00:00',4),('cs-klinik-2026-11-29-16','klinik','2026-11-29','16:00:00',4),('cs-klinik-2026-11-30-09','klinik','2026-11-30','09:00:00',4),('cs-klinik-2026-11-30-10','klinik','2026-11-30','10:00:00',4),('cs-klinik-2026-11-30-11','klinik','2026-11-30','11:00:00',4),('cs-klinik-2026-11-30-12','klinik','2026-11-30','12:00:00',4),('cs-klinik-2026-11-30-13','klinik','2026-11-30','13:00:00',4),('cs-klinik-2026-11-30-14','klinik','2026-11-30','14:00:00',4),('cs-klinik-2026-11-30-15','klinik','2026-11-30','15:00:00',4),('cs-klinik-2026-11-30-16','klinik','2026-11-30','16:00:00',4),('cs-klinik-2026-12-01-09','klinik','2026-12-01','09:00:00',4),('cs-klinik-2026-12-01-10','klinik','2026-12-01','10:00:00',4),('cs-klinik-2026-12-01-11','klinik','2026-12-01','11:00:00',4),('cs-klinik-2026-12-01-12','klinik','2026-12-01','12:00:00',4),('cs-klinik-2026-12-01-13','klinik','2026-12-01','13:00:00',4),('cs-klinik-2026-12-01-14','klinik','2026-12-01','14:00:00',4),('cs-klinik-2026-12-01-15','klinik','2026-12-01','15:00:00',4),('cs-klinik-2026-12-01-16','klinik','2026-12-01','16:00:00',4),('cs-klinik-2026-12-02-09','klinik','2026-12-02','09:00:00',4),('cs-klinik-2026-12-02-10','klinik','2026-12-02','10:00:00',4),('cs-klinik-2026-12-02-11','klinik','2026-12-02','11:00:00',4),('cs-klinik-2026-12-02-12','klinik','2026-12-02','12:00:00',4),('cs-klinik-2026-12-02-13','klinik','2026-12-02','13:00:00',4),('cs-klinik-2026-12-02-14','klinik','2026-12-02','14:00:00',4),('cs-klinik-2026-12-02-15','klinik','2026-12-02','15:00:00',4),('cs-klinik-2026-12-02-16','klinik','2026-12-02','16:00:00',4),('cs-klinik-2026-12-03-09','klinik','2026-12-03','09:00:00',4),('cs-klinik-2026-12-03-10','klinik','2026-12-03','10:00:00',4),('cs-klinik-2026-12-03-11','klinik','2026-12-03','11:00:00',4),('cs-klinik-2026-12-03-12','klinik','2026-12-03','12:00:00',4),('cs-klinik-2026-12-03-13','klinik','2026-12-03','13:00:00',4),('cs-klinik-2026-12-03-14','klinik','2026-12-03','14:00:00',4),('cs-klinik-2026-12-03-15','klinik','2026-12-03','15:00:00',4),('cs-klinik-2026-12-03-16','klinik','2026-12-03','16:00:00',4),('cs-klinik-2026-12-04-09','klinik','2026-12-04','09:00:00',4),('cs-klinik-2026-12-04-10','klinik','2026-12-04','10:00:00',4),('cs-klinik-2026-12-04-11','klinik','2026-12-04','11:00:00',4),('cs-klinik-2026-12-04-12','klinik','2026-12-04','12:00:00',4),('cs-klinik-2026-12-04-13','klinik','2026-12-04','13:00:00',4),('cs-klinik-2026-12-04-14','klinik','2026-12-04','14:00:00',4),('cs-klinik-2026-12-04-15','klinik','2026-12-04','15:00:00',4),('cs-klinik-2026-12-04-16','klinik','2026-12-04','16:00:00',4),('cs-klinik-2026-12-05-09','klinik','2026-12-05','09:00:00',4),('cs-klinik-2026-12-05-10','klinik','2026-12-05','10:00:00',4),('cs-klinik-2026-12-05-11','klinik','2026-12-05','11:00:00',4),('cs-klinik-2026-12-05-12','klinik','2026-12-05','12:00:00',4),('cs-klinik-2026-12-05-13','klinik','2026-12-05','13:00:00',4),('cs-klinik-2026-12-05-14','klinik','2026-12-05','14:00:00',4),('cs-klinik-2026-12-05-15','klinik','2026-12-05','15:00:00',4),('cs-klinik-2026-12-05-16','klinik','2026-12-05','16:00:00',4),('cs-klinik-2026-12-06-09','klinik','2026-12-06','09:00:00',4),('cs-klinik-2026-12-06-10','klinik','2026-12-06','10:00:00',4),('cs-klinik-2026-12-06-11','klinik','2026-12-06','11:00:00',4),('cs-klinik-2026-12-06-12','klinik','2026-12-06','12:00:00',4),('cs-klinik-2026-12-06-13','klinik','2026-12-06','13:00:00',4),('cs-klinik-2026-12-06-14','klinik','2026-12-06','14:00:00',4),('cs-klinik-2026-12-06-15','klinik','2026-12-06','15:00:00',4),('cs-klinik-2026-12-06-16','klinik','2026-12-06','16:00:00',4),('cs-klinik-2026-12-07-09','klinik','2026-12-07','09:00:00',4),('cs-klinik-2026-12-07-10','klinik','2026-12-07','10:00:00',4),('cs-klinik-2026-12-07-11','klinik','2026-12-07','11:00:00',4),('cs-klinik-2026-12-07-12','klinik','2026-12-07','12:00:00',4),('cs-klinik-2026-12-07-13','klinik','2026-12-07','13:00:00',4),('cs-klinik-2026-12-07-14','klinik','2026-12-07','14:00:00',4),('cs-klinik-2026-12-07-15','klinik','2026-12-07','15:00:00',4),('cs-klinik-2026-12-07-16','klinik','2026-12-07','16:00:00',4),('cs-klinik-2026-12-08-09','klinik','2026-12-08','09:00:00',4),('cs-klinik-2026-12-08-10','klinik','2026-12-08','10:00:00',4),('cs-klinik-2026-12-08-11','klinik','2026-12-08','11:00:00',4),('cs-klinik-2026-12-08-12','klinik','2026-12-08','12:00:00',4),('cs-klinik-2026-12-08-13','klinik','2026-12-08','13:00:00',4),('cs-klinik-2026-12-08-14','klinik','2026-12-08','14:00:00',4),('cs-klinik-2026-12-08-15','klinik','2026-12-08','15:00:00',4),('cs-klinik-2026-12-08-16','klinik','2026-12-08','16:00:00',4),('cs-klinik-2026-12-09-09','klinik','2026-12-09','09:00:00',4),('cs-klinik-2026-12-09-10','klinik','2026-12-09','10:00:00',4),('cs-klinik-2026-12-09-11','klinik','2026-12-09','11:00:00',4),('cs-klinik-2026-12-09-12','klinik','2026-12-09','12:00:00',4),('cs-klinik-2026-12-09-13','klinik','2026-12-09','13:00:00',4),('cs-klinik-2026-12-09-14','klinik','2026-12-09','14:00:00',4),('cs-klinik-2026-12-09-15','klinik','2026-12-09','15:00:00',4),('cs-klinik-2026-12-09-16','klinik','2026-12-09','16:00:00',4),('cs-klinik-2026-12-10-09','klinik','2026-12-10','09:00:00',4),('cs-klinik-2026-12-10-10','klinik','2026-12-10','10:00:00',4),('cs-klinik-2026-12-10-11','klinik','2026-12-10','11:00:00',4),('cs-klinik-2026-12-10-12','klinik','2026-12-10','12:00:00',4),('cs-klinik-2026-12-10-13','klinik','2026-12-10','13:00:00',4),('cs-klinik-2026-12-10-14','klinik','2026-12-10','14:00:00',4),('cs-klinik-2026-12-10-15','klinik','2026-12-10','15:00:00',4),('cs-klinik-2026-12-10-16','klinik','2026-12-10','16:00:00',4),('cs-klinik-2026-12-11-09','klinik','2026-12-11','09:00:00',4),('cs-klinik-2026-12-11-10','klinik','2026-12-11','10:00:00',4),('cs-klinik-2026-12-11-11','klinik','2026-12-11','11:00:00',4),('cs-klinik-2026-12-11-12','klinik','2026-12-11','12:00:00',4),('cs-klinik-2026-12-11-13','klinik','2026-12-11','13:00:00',4),('cs-klinik-2026-12-11-14','klinik','2026-12-11','14:00:00',4),('cs-klinik-2026-12-11-15','klinik','2026-12-11','15:00:00',4),('cs-klinik-2026-12-11-16','klinik','2026-12-11','16:00:00',4),('cs-klinik-2026-12-12-09','klinik','2026-12-12','09:00:00',4),('cs-klinik-2026-12-12-10','klinik','2026-12-12','10:00:00',4),('cs-klinik-2026-12-12-11','klinik','2026-12-12','11:00:00',4),('cs-klinik-2026-12-12-12','klinik','2026-12-12','12:00:00',4),('cs-klinik-2026-12-12-13','klinik','2026-12-12','13:00:00',4),('cs-klinik-2026-12-12-14','klinik','2026-12-12','14:00:00',4),('cs-klinik-2026-12-12-15','klinik','2026-12-12','15:00:00',4),('cs-klinik-2026-12-12-16','klinik','2026-12-12','16:00:00',4),('cs-klinik-2026-12-13-09','klinik','2026-12-13','09:00:00',4),('cs-klinik-2026-12-13-10','klinik','2026-12-13','10:00:00',4),('cs-klinik-2026-12-13-11','klinik','2026-12-13','11:00:00',4),('cs-klinik-2026-12-13-12','klinik','2026-12-13','12:00:00',4),('cs-klinik-2026-12-13-13','klinik','2026-12-13','13:00:00',4),('cs-klinik-2026-12-13-14','klinik','2026-12-13','14:00:00',4),('cs-klinik-2026-12-13-15','klinik','2026-12-13','15:00:00',4),('cs-klinik-2026-12-13-16','klinik','2026-12-13','16:00:00',4),('cs-klinik-2026-12-14-09','klinik','2026-12-14','09:00:00',4),('cs-klinik-2026-12-14-10','klinik','2026-12-14','10:00:00',4),('cs-klinik-2026-12-14-11','klinik','2026-12-14','11:00:00',4),('cs-klinik-2026-12-14-12','klinik','2026-12-14','12:00:00',4),('cs-klinik-2026-12-14-13','klinik','2026-12-14','13:00:00',4),('cs-klinik-2026-12-14-14','klinik','2026-12-14','14:00:00',4),('cs-klinik-2026-12-14-15','klinik','2026-12-14','15:00:00',4),('cs-klinik-2026-12-14-16','klinik','2026-12-14','16:00:00',4),('cs-klinik-2026-12-15-09','klinik','2026-12-15','09:00:00',4),('cs-klinik-2026-12-15-10','klinik','2026-12-15','10:00:00',4),('cs-klinik-2026-12-15-11','klinik','2026-12-15','11:00:00',4),('cs-klinik-2026-12-15-12','klinik','2026-12-15','12:00:00',4),('cs-klinik-2026-12-15-13','klinik','2026-12-15','13:00:00',4),('cs-klinik-2026-12-15-14','klinik','2026-12-15','14:00:00',4),('cs-klinik-2026-12-15-15','klinik','2026-12-15','15:00:00',4),('cs-klinik-2026-12-15-16','klinik','2026-12-15','16:00:00',4);
/*!40000 ALTER TABLE `clinic_slots` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `doctor_schedules`
--

DROP TABLE IF EXISTS `doctor_schedules`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `doctor_schedules` (
  `id` varchar(64) NOT NULL,
  `doctor_id` varchar(64) DEFAULT NULL,
  `weekday` enum('Sen','Sel','Rab','Kam','Jum','Sab','Min') NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_ds_doctor` (`doctor_id`),
  CONSTRAINT `fk_ds_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `doctor_schedules`
--

LOCK TABLES `doctor_schedules` WRITE;
/*!40000 ALTER TABLE `doctor_schedules` DISABLE KEYS */;
INSERT INTO `doctor_schedules` VALUES ('ds-0101','doc-01','Sen','08:00:00','16:00:00'),('ds-0102','doc-01','Sel','08:00:00','16:00:00'),('ds-0103','doc-01','Rab','08:00:00','16:00:00'),('ds-0104','doc-01','Kam','08:00:00','16:00:00'),('ds-0105','doc-01','Jum','08:00:00','15:00:00'),('ds-0106','doc-01','Sab','09:00:00','14:00:00'),('ds-0201','doc-02','Sen','09:00:00','17:00:00'),('ds-0202','doc-02','Sel','09:00:00','17:00:00'),('ds-0203','doc-02','Rab','09:00:00','17:00:00'),('ds-0204','doc-02','Kam','09:00:00','17:00:00'),('ds-0205','doc-02','Jum','09:00:00','16:00:00'),('ds-0206','doc-02','Sab','09:00:00','13:00:00'),('ds-0301','doc-03','Sen','08:00:00','17:00:00'),('ds-0302','doc-03','Sel','08:00:00','17:00:00'),('ds-0303','doc-03','Rab','08:00:00','17:00:00'),('ds-0304','doc-03','Kam','08:00:00','17:00:00'),('ds-0305','doc-03','Jum','08:00:00','16:00:00'),('ds-0306','doc-03','Sab','09:00:00','15:00:00'),('ds-0401','doc-04','Sen','09:00:00','17:00:00'),('ds-0402','doc-04','Sel','09:00:00','17:00:00'),('ds-0403','doc-04','Rab','09:00:00','17:00:00'),('ds-0404','doc-04','Kam','09:00:00','17:00:00'),('ds-0405','doc-04','Jum','09:00:00','16:00:00'),('ds-0501','doc-05','Sen','07:00:00','19:00:00'),('ds-0502','doc-05','Sel','07:00:00','19:00:00'),('ds-0503','doc-05','Rab','07:00:00','19:00:00'),('ds-0504','doc-05','Kam','07:00:00','19:00:00'),('ds-0505','doc-05','Jum','07:00:00','19:00:00'),('ds-0506','doc-05','Sab','08:00:00','17:00:00'),('ds-0601','doc-06','Sen','08:00:00','16:00:00'),('ds-0602','doc-06','Sel','08:00:00','16:00:00'),('ds-0603','doc-06','Rab','08:00:00','16:00:00'),('ds-0604','doc-06','Kam','08:00:00','16:00:00'),('ds-0605','doc-06','Jum','08:00:00','15:00:00'),('ds-0606','doc-06','Sab','09:00:00','14:00:00');
/*!40000 ALTER TABLE `doctor_schedules` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `doctor_service_categories`
--

DROP TABLE IF EXISTS `doctor_service_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `doctor_service_categories` (
  `doctor_id` varchar(64) NOT NULL,
  `service_category_id` varchar(50) NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`doctor_id`,`service_category_id`),
  KEY `idx_dsc_category` (`service_category_id`),
  CONSTRAINT `fk_dsc_category` FOREIGN KEY (`service_category_id`) REFERENCES `service_categories` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_dsc_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `doctor_service_categories`
--

LOCK TABLES `doctor_service_categories` WRITE;
/*!40000 ALTER TABLE `doctor_service_categories` DISABLE KEYS */;
INSERT INTO `doctor_service_categories` VALUES ('doc-01','klinik',1),('doc-02','klinik',2),('doc-03','grooming',1),('doc-04','grooming',2),('doc-05','boarding',1),('doc-06','boarding',2);
/*!40000 ALTER TABLE `doctor_service_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `doctors`
--

DROP TABLE IF EXISTS `doctors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `doctors` (
  `id` varchar(64) NOT NULL,
  `name` varchar(255) NOT NULL,
  `title` varchar(100) NOT NULL,
  `role_description` text,
  `rating` decimal(2,1) DEFAULT NULL,
  `rating_count_label` varchar(100) DEFAULT NULL,
  `avatar_url` text,
  `branch_id` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_doctors_branch` (`branch_id`),
  CONSTRAINT `fk_doctors_branch` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `doctors`
--

LOCK TABLES `doctors` WRITE;
/*!40000 ALTER TABLE `doctors` DISABLE KEYS */;
INSERT INTO `doctors` VALUES ('doc-01','drh. Sarah Paramitha, M.Si','drh.','Spesialis Medis Feline & Vaksinologi',4.9,'420+ Pasien',NULL,'kelapa-gading',1,'2026-11-22 16:33:27'),('doc-02','drh. Dimas Anggoro, Sp.B.Vet','drh.','Bedah Lunak & Perawatan Gigi',4.8,'310+ Pasien',NULL,'kelapa-gading',1,'2026-11-22 16:33:27'),('doc-03','Budi Setiawan','Certified Groomer','Juara Asian Grooming Contest 2023 - Handling Kucing & Anjing Lembut',4.9,'580+ Anabul',NULL,'kelapa-gading',1,'2026-11-22 16:33:27'),('doc-04','Rina Oktavia','Groomer','Stylist Khusus Poodle & Long-hair Cat Cut',4.8,'340+ Anabul',NULL,'kebayoran-baru',1,'2026-11-22 16:33:27'),('doc-05','Ferry Nugroho','Pet Care Supervisor','Kepala Fasilitas Boarding & Ahli Pengawasan Hewan',5.0,'400+ Hari Rawat',NULL,'kelapa-gading',1,'2026-11-22 16:33:27'),('doc-06','drh. Amalia','drh.','Dokter Penanggung Jawab Kebugaran Penitipan',4.9,'Siaga Ronda Malam',NULL,'kelapa-gading',1,'2026-11-22 16:33:27');
/*!40000 ALTER TABLE `doctors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `id` varchar(64) NOT NULL,
  `user_id` varchar(64) DEFAULT NULL,
  `type` enum('order','booking','promo','system','breeding') NOT NULL,
  `title` varchar(255) NOT NULL,
  `body` text NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT '0',
  `related_entity_type` varchar(50) DEFAULT NULL,
  `related_entity_id` varchar(64) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_notif_user` (`user_id`),
  CONSTRAINT `fk_notif_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
INSERT INTO `notifications` VALUES ('notif-01','usr-demo-01','system','Selamat Datang!','Selamat bergabung dengan PetHouse! Jelajahi layanan kami.',1,NULL,NULL,'2026-11-22 16:33:27'),('notif-02','usr-demo-01','order','Pesanan Selesai','Pesanan PTH-20261018-214 telah berhasil diantar.',0,'order','ord-01','2026-11-22 16:33:27'),('notif-03','usr-demo-01','promo','Diskon 25% Grooming!','Nikmati promo grooming akhir bulan. Gunakan kode GROOM25 saat booking.',0,NULL,NULL,'2026-11-22 16:33:27'),('notif-04','usr-demo-01','breeding','Profil Breeding Aktif','Profil breeding Mochi sudah terverifikasi dan aktif.',0,'breeding_profile','bp-01','2026-11-22 16:33:27');
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` varchar(64) NOT NULL,
  `order_id` varchar(64) DEFAULT NULL,
  `product_id` varchar(64) DEFAULT NULL,
  `product_name_snapshot` varchar(255) NOT NULL,
  `unit_price_snapshot` decimal(12,2) NOT NULL,
  `quantity` int NOT NULL,
  `line_total` decimal(12,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_oi_order` (`order_id`),
  KEY `idx_oi_product` (`product_id`),
  CONSTRAINT `fk_oi_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_oi_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES ('itm-01','ord-01','2b1f388f-dba7-11f1-92be-0250c73a54e1','Royal Canin Renal Feline Special Dry Food',385000.00,1,385000.00),('itm-02','ord-01','2b1f3ecf-dba7-11f1-92be-0250c73a54e1','Virbac Nutri-Plus Gel Suplemen Energi & Nafsu Makan',135000.00,1,135000.00);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` varchar(64) NOT NULL,
  `order_code` varchar(50) NOT NULL,
  `user_id` varchar(64) DEFAULT NULL,
  `recipient_name` varchar(255) NOT NULL,
  `recipient_phone` varchar(25) NOT NULL,
  `shipping_address` text NOT NULL,
  `payment_method` varchar(50) NOT NULL,
  `shipping_method` varchar(50) NOT NULL DEFAULT 'standard',
  `subtotal` decimal(12,2) NOT NULL,
  `shipping_fee` decimal(12,2) NOT NULL DEFAULT '0.00',
  `total` decimal(12,2) NOT NULL,
  `status` enum('menunggu_pembayaran','diproses','dikirim','selesai','dibatalkan') NOT NULL DEFAULT 'menunggu_pembayaran',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_orders_code` (`order_code`),
  KEY `idx_orders_user` (`user_id`),
  CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES ('ord-01','PTH-20261018-214','usr-demo-01','Anisa Putri','+62 812-3456-7890','Jl. Melati No. 8, Kebayoran Baru, Jakarta Selatan','bank-transfer','standard',520000.00,0.00,520000.00,'selesai','2026-11-22 16:33:27');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pets`
--

DROP TABLE IF EXISTS `pets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pets` (
  `id` varchar(64) NOT NULL,
  `user_id` varchar(64) DEFAULT NULL,
  `name` varchar(100) NOT NULL,
  `breed` varchar(100) NOT NULL,
  `species_label` varchar(100) NOT NULL,
  `weight_label` varchar(50) DEFAULT NULL,
  `record_label` varchar(100) NOT NULL DEFAULT 'Profil Baru',
  `record_status` enum('healthy','due','new') NOT NULL DEFAULT 'new',
  `avatar_url` text,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_pets_user` (`user_id`),
  CONSTRAINT `fk_pets_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pets`
--

LOCK TABLES `pets` WRITE;
/*!40000 ALTER TABLE `pets` DISABLE KEYS */;
INSERT INTO `pets` VALUES ('pet-01','usr-demo-01','Mochi','British Shorthair','Kucing (Feline)','4.2 kg','Sehat','healthy',NULL,'2026-11-22 16:33:26','2026-11-22 16:33:26'),('pet-02','usr-demo-01','Bruno','Golden Retriever','Anjing (Canine)','28.5 kg','Vaksin Segera','due',NULL,'2026-11-22 16:33:26','2026-11-22 16:33:26'),('pet-03','usr-demo-02','Luna','Persian','Kucing (Feline)','3.6 kg','Sehat','healthy',NULL,'2026-11-22 16:33:26','2026-11-22 16:33:26');
/*!40000 ALTER TABLE `pets` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_badges`
--

DROP TABLE IF EXISTS `product_badges`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_badges` (
  `id` varchar(64) NOT NULL,
  `product_id` varchar(64) DEFAULT NULL,
  `label` varchar(100) NOT NULL,
  `icon` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_pb_product` (`product_id`),
  CONSTRAINT `fk_pb_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_badges`
--

LOCK TABLES `product_badges` WRITE;
/*!40000 ALTER TABLE `product_badges` DISABLE KEYS */;
INSERT INTO `product_badges` VALUES ('badge-01','2b1f388f-dba7-11f1-92be-0250c73a54e1','Resep Dokter','medical_services'),('badge-02','2b1f388f-dba7-11f1-92be-0250c73a54e1','Diskon 14%','discount'),('badge-03','2b1f3cc5-dba7-11f1-92be-0250c73a54e1','Diskon 10%','discount'),('badge-04','2b1f3d45-dba7-11f1-92be-0250c73a54e1','Grain-Free','eco'),('badge-05','2b1f3d45-dba7-11f1-92be-0250c73a54e1','Rating 5.0','star'),('badge-06','2b1f3dac-dba7-11f1-92be-0250c73a54e1','Resep Dokter','medical_services'),('badge-07','2b1f3dac-dba7-11f1-92be-0250c73a54e1','Diskon 20%','discount'),('badge-08','2b1f3e0c-dba7-11f1-92be-0250c73a54e1','Hay Premium','grass'),('badge-09','2b1f3e68-dba7-11f1-92be-0250c73a54e1','Resep Dokter','medical_services'),('badge-10','2b1f3e68-dba7-11f1-92be-0250c73a54e1','Diskon 18%','discount'),('badge-11','2b1f3ecf-dba7-11f1-92be-0250c73a54e1','Resep Dokter','medical_services'),('badge-12','2b1f3f28-dba7-11f1-92be-0250c73a54e1','Bestseller','trending_up');
/*!40000 ALTER TABLE `product_badges` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_categories`
--

DROP TABLE IF EXISTS `product_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_categories` (
  `id` varchar(50) NOT NULL,
  `label` varchar(100) NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_categories`
--

LOCK TABLES `product_categories` WRITE;
/*!40000 ALTER TABLE `product_categories` DISABLE KEYS */;
INSERT INTO `product_categories` VALUES ('accessories','Aksesoris & Mainan Dental',4),('dry-food','Makanan Kering (Dry Kibble)',1),('hygiene','Pasir Kucing, Litter & Hygiene',5),('med-vitamin','Obat, Vitamin & Suplemen',3),('wet-food','Makanan Basah & Pouch',2);
/*!40000 ALTER TABLE `product_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_diets`
--

DROP TABLE IF EXISTS `product_diets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_diets` (
  `id` varchar(50) NOT NULL,
  `label` varchar(100) NOT NULL,
  `caption` varchar(255) NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_diets`
--

LOCK TABLES `product_diets` WRITE;
/*!40000 ALTER TABLE `product_diets` DISABLE KEYS */;
INSERT INTO `product_diets` VALUES ('grain-free','Grain-Free & Sensitif','Bebas alergen gandum/jagung',1),('puppy','Kitten & Puppy Growth','Kaya DHA & kalsium tulang',4),('renal','Renal & Urinary Care','Kesehatan ginjal & saluran kemih',2),('weight','Weight Management / Steril','Kalori terukur untuk pasca steril',3);
/*!40000 ALTER TABLE `product_diets` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` varchar(64) NOT NULL,
  `slug` varchar(150) NOT NULL,
  `name` varchar(255) NOT NULL,
  `brand_label` varchar(100) NOT NULL,
  `species` enum('cat','dog','rabbit','bird') NOT NULL,
  `category_id` varchar(50) NOT NULL,
  `diet_id` varchar(50) DEFAULT NULL,
  `netto` varchar(50) NOT NULL,
  `price` decimal(12,2) NOT NULL,
  `original_price` decimal(12,2) DEFAULT NULL,
  `is_prescription` tinyint(1) NOT NULL DEFAULT '0',
  `rating` decimal(2,1) NOT NULL DEFAULT '0.0',
  `review_count` int NOT NULL DEFAULT '0',
  `popularity` int NOT NULL DEFAULT '0',
  `description` text NOT NULL,
  `image_url` text,
  `stock_quantity` int NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_products_slug` (`slug`),
  KEY `idx_products_category` (`category_id`),
  KEY `idx_products_diet` (`diet_id`),
  CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `product_categories` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_products_diet` FOREIGN KEY (`diet_id`) REFERENCES `product_diets` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES ('2b1f388f-dba7-11f1-92be-0250c73a54e1','royal-canin-renal-feline','Royal Canin Renal Feline Special Dry Food','Royal Canin Veterinary','cat','dry-food','renal','Netto: 2.0 kg',385000.00,450000.00,1,4.9,234,98,'Mendukung fungsi ginjal kucing dewasa dengan kandungan fosfor rendah dan antioksidan kompleks.',NULL,120,'2026-11-22 16:33:27','2026-11-22 16:33:27'),('2b1f3cc5-dba7-11f1-92be-0250c73a54e1','pro-plan-medium-puppy','Pro Plan Medium Puppy with OptiStart Kolostrum','Purina Pro Plan','dog','dry-food','puppy','Netto: 3.0 kg',540000.00,600000.00,0,4.8,185,92,'Kandungan antibodi alami kolostrum sapi untuk imunitas anak anjing usia 2 - 12 bulan.',NULL,80,'2026-11-22 16:33:27','2026-11-22 16:33:27'),('2b1f3d45-dba7-11f1-92be-0250c73a54e1','orijen-original-cat','Orijen Original Grain-Free Cat & Kitten 85% Daging Asli','Orijen WholePrey','cat','dry-food','grain-free','Netto: 1.8 kg',780000.00,820000.00,0,5.0,312,96,'Resep biologis dengan ayam kampung segar, kalkun, telur sarang, dan ikan tangkapan liar.',NULL,60,'2026-11-22 16:33:27','2026-11-22 16:33:27'),('2b1f3dac-dba7-11f1-92be-0250c73a54e1','hills-prescription-cd-urinary','Hill\'s Prescription Diet c/d Multicare Urinary Feline','Hill\'s Science Diet','cat','dry-food','renal','Netto: 1.5 kg',425000.00,530000.00,1,4.9,142,88,'Teruji secara klinis melarutkan batu struvit hanya dalam kurun waktu 7 hari pengobatan teratur.',NULL,45,'2026-11-22 16:33:27','2026-11-22 16:33:27'),('2b1f3e0c-dba7-11f1-92be-0250c73a54e1','oxbow-western-timothy-hay','Oxbow Western Timothy Hay Premium Hay Alami','Oxbow Animal Health','rabbit','dry-food','grain-free','Netto: 1.13 kg',195000.00,NULL,0,4.9,98,75,'Serat kasar murni berkualitas tinggi penting untuk saluran pencernaan dan mengasah gigi kelinci.',NULL,70,'2026-11-22 16:33:27','2026-11-22 16:33:27'),('2b1f3e68-dba7-11f1-92be-0250c73a54e1','royal-canin-satiety-canine','Royal Canin Satiety Weight Management Canine','Royal Canin Veterinary','dog','dry-food','weight','Netto: 3.0 kg',620000.00,756000.00,1,4.7,110,90,'Membantu penurunan berat badan yang sehat dan mempertahankan rasa kenyang lebih lama.',NULL,55,'2026-11-22 16:33:27','2026-11-22 16:33:27'),('2b1f3ecf-dba7-11f1-92be-0250c73a54e1','virbac-nutri-plus-gel','Virbac Nutri-Plus Gel Suplemen Energi & Nafsu Makan','Virbac Farmasi','cat','med-vitamin','weight','Netto: 120.5 gr',135000.00,150000.00,1,4.9,640,85,'Pasta nutrisi kaya energi untuk pemulihan pasca operasi atau hewan dengan kondisi sakit lemas.',NULL,150,'2026-11-22 16:33:27','2026-11-22 16:33:27'),('2b1f3f28-dba7-11f1-92be-0250c73a54e1','whiskas-pouch-salmon','Whiskas Pouch Makanan Basah Ikan Salmon Panggang','Whiskas Selections','cat','wet-food','puppy','Netto: 6 x 85 gr',48000.00,NULL,0,4.6,520,80,'Potongan daging ikan segar dengan kuah gravy beraroma tinggi, kaya akan kelembapan dan mineral.',NULL,300,'2026-11-22 16:33:27','2026-11-22 16:33:27');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reservation_payments`
--

DROP TABLE IF EXISTS `reservation_payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reservation_payments` (
  `id` varchar(64) NOT NULL,
  `booking_id` varchar(64) DEFAULT NULL,
  `payment_type` enum('deposit','settlement') NOT NULL,
  `amount` decimal(12,2) NOT NULL,
  `status` enum('pending','paid','failed','refunded') NOT NULL DEFAULT 'pending',
  `provider_reference` varchar(255) DEFAULT NULL,
  `paid_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rp_booking` (`booking_id`,`payment_type`),
  CONSTRAINT `fk_rp_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reservation_payments`
--

LOCK TABLES `reservation_payments` WRITE;
/*!40000 ALTER TABLE `reservation_payments` DISABLE KEYS */;
/*!40000 ALTER TABLE `reservation_payments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_categories`
--

DROP TABLE IF EXISTS `service_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_categories` (
  `id` varchar(50) NOT NULL,
  `tab_label` varchar(255) NOT NULL,
  `tab_icon` varchar(100) NOT NULL,
  `title` varchar(255) NOT NULL,
  `subtitle` varchar(255) NOT NULL,
  `category_name` varchar(100) NOT NULL,
  `badge` varchar(100) NOT NULL,
  `specialist_role` varchar(100) NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_categories`
--

LOCK TABLES `service_categories` WRITE;
/*!40000 ALTER TABLE `service_categories` DISABLE KEYS */;
INSERT INTO `service_categories` VALUES ('boarding','3. Pet Hotel & Boarding','holiday_village','Pilih Tipe Kamar & Hotel Boarding','Fasilitas AC 24 jam dengan filter HEPA, akses kamera CCTV realtime pribadi, serta sesi bermain harian','Pet Hotel & Boarding','Kamar Mewah Bebas Stres','Pet Care Supervisor',3),('grooming','2. Grooming & Spa Salon','content_cut','Pilih Paket Perawatan Grooming & Spa','Menggunakan sampo hypoallergenic premium, pengeringan suhu hangat bebas stres, dan handuk sekali pakai','Grooming & Spa Salon','Salon Higienis','Master Groomer Bertugas',2),('klinik','1. Klinik & Vaksinasi','stethoscope','Pilih Paket Layanan Klinik','Dukungan peralatan medis mutakhir, farmasi lengkap, dan dokter spesialis ber-SIP','Klinik & Vaksinasi','Klinik Umum & Spesialis','Dokter Hewan Bertugas',1);
/*!40000 ALTER TABLE `service_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_package_features`
--

DROP TABLE IF EXISTS `service_package_features`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_package_features` (
  `id` varchar(64) NOT NULL,
  `service_package_id` varchar(64) DEFAULT NULL,
  `feature_text` varchar(255) NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `idx_spf_package` (`service_package_id`),
  CONSTRAINT `fk_spf_package` FOREIGN KEY (`service_package_id`) REFERENCES `service_packages` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_package_features`
--

LOCK TABLES `service_package_features` WRITE;
/*!40000 ALTER TABLE `service_package_features` DISABLE KEYS */;
INSERT INTO `service_package_features` VALUES ('spf-01','pkg-01','Pemeriksaan fisik lengkap',1),('spf-02','pkg-01','Cek vitalitas & suhu tubuh',2),('spf-03','pkg-01','Konsultasi nutrisi',3),('spf-04','pkg-02','Vaksin inti lengkap',1),('spf-05','pkg-02','Vitamin injeksi',2),('spf-06','pkg-02','Buku vaksin resmi',3),('spf-07','pkg-03','Mandi sampo herbal',1),('spf-08','pkg-03','Blow dry hangat',2),('spf-09','pkg-03','Potong kuku',3),('spf-10','pkg-03','Sisir bulu rontok',4),('spf-11','pkg-04','Perendaman air hangat lavender',1),('spf-12','pkg-04','Pijat relaksasi',2),('spf-13','pkg-04','Kondisioner sutra',3),('spf-14','pkg-04','Aromaterapi premium',4),('spf-15','pkg-05','Kamar privat AC 22°C',1),('spf-16','pkg-05','Kasur ortopedi',2),('spf-17','pkg-05','Sesi bermain harian',3),('spf-18','pkg-05','CCTV realtime',4);
/*!40000 ALTER TABLE `service_package_features` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_packages`
--

DROP TABLE IF EXISTS `service_packages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_packages` (
  `id` varchar(64) NOT NULL,
  `service_category_id` varchar(50) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `name` varchar(255) NOT NULL,
  `price` decimal(12,2) NOT NULL,
  `price_unit` varchar(50) DEFAULT NULL,
  `duration_label` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `is_general_consult` tinyint(1) NOT NULL DEFAULT '0',
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_service_packages_slug` (`slug`),
  KEY `idx_sp_category` (`service_category_id`),
  CONSTRAINT `fk_sp_category` FOREIGN KEY (`service_category_id`) REFERENCES `service_categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_packages`
--

LOCK TABLES `service_packages` WRITE;
/*!40000 ALTER TABLE `service_packages` DISABLE KEYS */;
INSERT INTO `service_packages` VALUES ('pkg-01','klinik','konsultasi-umum','Konsultasi Dokter Umum',150000.00,NULL,'30 Menit','Pemeriksaan fisik komprehensif, cek vitalitas, suhu, telinga, mata, dan konsultasi nutrisi.',1,1),('pkg-02','klinik','vaksin-tahunan','Vaksinasi Tahunan Lengkap',320000.00,NULL,'45 Menit','Imunisasi inti beserta vitamin dan buku vaksin resmi.',0,2),('pkg-03','grooming','basic-bath','Basic Fresh Bath',95000.00,NULL,'45 Menit','Mandi sampo herbal aroma berry, blow dry hangat, sisir bulu rontok, potong kuku.',0,1),('pkg-04','grooming','aromatherapy-spa','Spa Aromaterapi & Masker Bulu',270000.00,NULL,'80 Menit','Perendaman air hangat berkhasiat lavender, pijat relaksasi, dan kondisioner sutra.',0,2),('pkg-05','boarding','deluxe-suite-ac','Deluxe Suite AC (Anjing / Kucing)',180000.00,'/ malam','Per 24 Jam','Kamar privat lapang dengan kasur ortopedi, suhu terkontrol 22°C.',0,1);
/*!40000 ALTER TABLE `service_packages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` varchar(64) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(25) DEFAULT NULL,
  `avatar_url` text,
  `loyalty_points` int NOT NULL DEFAULT '0',
  `member_tier` enum('bronze','silver','gold') NOT NULL DEFAULT 'bronze',
  `role` enum('customer','cashier','admin') NOT NULL DEFAULT 'customer',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES ('usr-admin-01','Admin PetHouse','admin@pethouse.com','password123','+62 800-1122-3344',NULL,9999,'gold','admin','2026-11-22 16:33:26','2026-11-22 16:41:26'),('usr-cashier-01','Kasir PetHouse','cashier@pethouse.com','password123','+62 800-5566-7788',NULL,500,'silver','cashier','2026-11-22 16:33:26','2026-11-22 16:41:26'),('usr-demo-01','Anisa Putri','anisa.putri@email.com','password123','+62 812-3456-7890',NULL,1280,'gold','customer','2026-11-22 16:33:26','2026-11-22 16:41:26'),('usr-demo-02','Budi Prakoso','budi.prakoso@email.com','password123','+62 813-2211-0099',NULL,60,'bronze','customer','2026-11-22 16:33:26','2026-11-22 16:41:26');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-22 20:05:07

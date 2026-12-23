CREATE DATABASE IF NOT EXISTS uttam_portfolio;
USE uttam_portfolio;

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    tag VARCHAR(60) NOT NULL,
    description TEXT,
    github_url VARCHAR(255),
    bg_class VARCHAR(20) DEFAULT 'bg-1',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed your actual projects
INSERT INTO projects (title, tag, description, github_url, bg_class) VALUES
('HOSPITAL QUEUE SYSTEM', 'NODE.JS • MYSQL', 'Digital appointment and hospital token management system.', 'https://github.com/umore4440-prog', 'bg-1'),
('MEDICINE CHATBOT', 'AI • INVENTORY', 'Medicine recommendation and inventory management system.', 'https://github.com/umore4440-prog', 'bg-2'),
('SMART DESK BUDDY', 'ESP32 • OLED', 'Standalone hardware prototype with PIR motion, DHT11, and OLED display.', 'https://github.com/umore4440-prog', 'bg-3'),
('SMART HOME SAFETY', 'ESP32 • VOICE', 'ESP32-based voice-controlled home safety system.', 'https://github.com/umore4440-prog', 'bg-4'),
('PYTHON LAB', 'CORE • OOP', 'Python programming exercises covering data structures and OOP.', 'https://github.com/umore4440-prog', 'bg-5');
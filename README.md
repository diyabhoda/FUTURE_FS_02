Client Lead Management System (Mini CRM) - Task 2
Intern Name: Diya Bhoda

Intern ID: [Insert Your CIN ID Here]

Track: Full Stack Web Development (FS)

Status: Task 02 - Completed

🚀 Project Overview
This project is a Mini Customer Relationship Management (CRM) system designed to bridge the gap between frontend lead capture and backend data management. It focuses on the full lifecycle of a customer lead—from initial contact to final conversion—using a robust Node.js and MySQL architecture.

🛠️ Tech Stack
Frontend: HTML5, CSS3, JavaScript (Fetch API for asynchronous updates)

Backend: Node.js, Express.js (RESTful API Design)

Database: MySQL (Relational Lead Tracking)

Environment: VS Code, MySQL Workbench

✨ Key Features & Functionality
Lead Intake: Captures user data from Task 1 (or a dedicated dashboard) and stores it securely.

Lead Status Management: Ability to update lead status from New → Contacted → Converted.

Data Persistence: Full integration with a MySQL database to ensure no lead is lost.

Admin Dashboard: A clean interface to view, filter, and manage all incoming leads.

🗄️ Database Architecture
Reflecting a methodical engineering approach, the schema ensures data integrity and scalability:

SQL
CREATE DATABASE future_crm_db;
USE future_crm_db;

CREATE TABLE leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    source VARCHAR(50) DEFAULT 'Website Portfolio',
    status ENUM('New', 'Contacted', 'Converted') DEFAULT 'New',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
🧠 Engineering Insights
As a Computer Engineering graduate, I focused on:

Asynchronous Handshaking: Ensuring the frontend stays responsive while the backend processes database queries.

Relational Logic: Using ENUM types for status to prevent invalid data entries.

Modular Design: Separating the database connection (db.js) from the server logic (server.js) for better maintainability.

🔧 Installation & Setup
Clone this repository.

Run npm install to set up dependencies.

Configure your local MySQL credentials in db.js.

Run node server.js to start the backend.

Launch index.html via Live Server to manage your leads.

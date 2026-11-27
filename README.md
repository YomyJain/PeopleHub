# PeopleHub

A full-stack employee management application built with Angular,
Spring Boot and MySQL.

PeopleHub simplifies employee registration, personnel management
and workforce monitoring through a clean, Swiss-inspired interface.

## Features

- Employee registration
- Employee directory
- Real-time employee search
- Automatic employee ID generation
- Department and payroll statistics
- Employee input validation
- Responsive Espresso & Cream interface
- REST API integration

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Angular, TypeScript, HTML, CSS |
| Backend | Java, Spring Boot |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Build Tool | Maven |
| API Testing | Postman |

## Architecture

Angular → REST API → Spring Boot → MySQL

## Validation Rules

- Name must contain at least 3 characters.
- Age must be between 19 and 55.
- Salary must be greater than INR 20,000.
- Department is mandatory.

## Running Locally

### Database

Create a MySQL database named `employee_db`.

### Backend

Open PowerShell inside the backend directory.

Set your database credentials:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
.\mvnw.cmd spring-boot:run
```

Backend: http://localhost:8080

### Frontend

Open a separate terminal inside the frontend directory.

```bash
npm install
npx ng serve
```

Frontend: http://localhost:4200

## Future Enhancements

- Advanced workforce analytics
- Department-based filtering
- CSV export
- Authentication and authorization

## About

An independent full-stack development project exploring
REST APIs, relational databases, frontend integration
and user-centered interface design.
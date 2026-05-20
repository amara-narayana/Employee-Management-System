# Employee Management System (EMS)

A comprehensive full-stack Employee Management System built with Angular, Spring Boot, and MySQL.

## 🚀 Tech Stack

### Frontend
- **Framework**: Angular 17+
- **UI**: Custom CSS with responsive design
- **HTTP Client**: Angular HttpClient
- **Forms**: Reactive Forms
- **Routing**: Angular Router with Guards
- **State Management**: Local Storage for JWT tokens

### Backend
- **Framework**: Spring Boot 3.x
- **Security**: Spring Security + JWT
- **ORM**: Spring Data JPA / Hibernate
- **Database**: MySQL
- **Build Tool**: Maven
- **API Documentation**: Swagger/OpenAPI

### DevOps
- **Containerization**: Docker
- **Version Control**: Git & GitHub
- **API Testing**: Postman

## 📁 Project Structure

```
ems/
├── backend/                 # Spring Boot Application
│   ├── src/main/java/com/ems/
│   │   ├── controller/     # REST Controllers
│   │   ├── service/        # Business Logic
│   │   ├── repository/     # Data Access Layer
│   │   ├── entity/         # JPA Entities
│   │   ├── dto/            # Data Transfer Objects
│   │   ├── config/         # Configuration Classes
│   │   ├── security/       # Security Configuration
│   │   └── exception/      # Exception Handling
│   └── src/main/resources/
│       ├── application.properties
│       └── data.sql
│
├── frontend/               # Angular Application
│   └── src/app/
│       ├── auth/          # Authentication Components
│       ├── dashboard/     # Dashboard Component
│       ├── employees/     # Employee Management
│       ├── departments/   # Department Management
│       ├── attendance/    # Attendance Tracking
│       ├── leave/         # Leave Management
│       ├── reports/       # Reports Module
│       ├── core/          # Core Modules
│       ├── guards/        # Route Guards
│       ├── interceptors/  # HTTP Interceptors
│       ├── models/        # TypeScript Interfaces
│       ├── services/      # Angular Services
│       └── shared/        # Shared Components
│
└── docker-compose.yml     # Docker Configuration
```

## 🔐 Features

### Authentication & Authorization
- User Registration with role assignment
- JWT-based authentication
- BCrypt password encryption
- Role-based access control (ADMIN, HR, EMPLOYEE)
- Protected routes with AuthGuard

### Employee Management
- CRUD operations for employees
- Search and filter functionality
- Pagination support
- Profile image upload
- Employee status management

### Department Management
- Create, update, delete departments
- Assign employees to departments
- Department hierarchy

### Attendance Management
- Check-in/Check-out system
- Daily attendance tracking
- Monthly attendance reports
- Working hours calculation

### Leave Management
- Apply for leave
- Approve/Reject leave requests
- Leave balance tracking
- Leave history

### Dashboard
- Real-time statistics
- Recent activities
- Quick actions
- Role-specific views

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Java 17+
- Maven 3.8+
- MySQL 8.0+
- Docker (optional)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Configure database in `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ems_db
spring.datasource.username=root
spring.datasource.password=yourpassword
```

3. Build and run:
```bash
mvn clean install
mvn spring-boot:run
```

4. Access Swagger UI:
```
http://localhost:8080/swagger-ui/index.html
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure API endpoint in `environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

4. Run development server:
```bash
ng serve
```

5. Access application:
```
http://localhost:4200
```

### Docker Setup

1. Build and run with Docker Compose:
```bash
docker-compose up --build
```

2. Access services:
   - Frontend: http://localhost:4200
   - Backend: http://localhost:8080
   - MySQL: localhost:3306

## 📊 Database Schema

### Tables

#### users
- id (PK)
- username
- email
- password
- role
- created_at

#### employees
- id (PK)
- first_name
- last_name
- email
- phone
- gender
- dob
- department_id (FK)
- designation
- salary
- joining_date
- status

#### departments
- id (PK)
- name
- code
- manager_name
- description

#### attendance
- id (PK)
- employee_id (FK)
- date
- check_in
- check_out
- status

#### leaves
- id (PK)
- employee_id (FK)
- leave_type
- start_date
- end_date
- reason
- status

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/refresh-token
```

### Employees
```
GET    /api/employees
GET    /api/employees/{id}
POST   /api/employees
PUT    /api/employees/{id}
DELETE /api/employees/{id}
```

### Departments
```
GET    /api/departments
POST   /api/departments
PUT    /api/departments/{id}
DELETE /api/departments/{id}
```

### Attendance
```
POST   /api/attendance/check-in
POST   /api/attendance/check-out
GET    /api/attendance/employee/{id}
```

### Leaves
```
POST   /api/leaves
PUT    /api/leaves/{id}/approve
PUT    /api/leaves/{id}/reject
GET    /api/leaves
```

## 🧪 Testing

### Backend Tests
```bash
mvn test
```

### Frontend Tests
```bash
ng test
```

### API Testing
Import the Postman collection from `/postman/` directory.

## 📝 Default Credentials

After initial setup, use these credentials:

**Admin:**
- Email: admin@ems.com
- Password: admin123

**HR:**
- Email: hr@ems.com
- Password: hr123

**Employee:**
- Email: employee@ems.com
- Password: emp123

## 🔒 Security Features

- JWT token-based authentication
- BCrypt password hashing
- CORS configuration
- Role-based authorization
- Input validation
- SQL injection prevention
- XSS protection

## 🎨 UI Features

- Responsive design
- Modern dashboard
- Sidebar navigation
- Toast notifications
- Loading indicators
- Confirmation dialogs
- Form validation
- Error handling

## 📈 Future Enhancements

- [ ] Email notifications
- [ ] PDF/Excel export
- [ ] Real-time notifications (WebSocket)
- [ ] Payroll management
- [ ] Performance tracking
- [ ] Multi-language support
- [ ] Dark/Light theme
- [ ] Mobile app

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

Your Name - Initial work

## 🙏 Acknowledgments

- Angular Team
- Spring Boot Team
- All contributors

---

**Built with ❤️ using Angular and Spring Boot**

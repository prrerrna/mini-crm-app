# API cURL Examples – Mini CRM Backend

Base URL: http://localhost:3000  
Swagger URL: http://localhost:3000/swagger

---

## 1. Register ADMIN

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Prerna Khatri",
    "email": "prerna@admin.com",
    "password": "Admin@123",
    "role": "ADMIN"
  }'
```

---

## 2. Login ADMIN (get JWT)

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "prerna@admin.com",
    "password": "Admin@123"
  }'
```

Save token as: `<ADMIN_JWT_TOKEN>`

---

## 3. Register EMPLOYEE (ADMIN only)

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Authorization: Bearer <ADMIN_JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Prerna Khatri",
    "email": "employee@crm.com",
    "password": "Employee@123",
    "role": "EMPLOYEE"
  }'
```

Save employee id as: `<EMPLOYEE_ID>`

---

## 4. Login EMPLOYEE (get JWT)

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "employee@crm.com",
    "password": "Employee@123"
  }'
```

Save token as: `<EMPLOYEE_JWT_TOKEN>`

---

## 5. Create CUSTOMER (ADMIN only)

```bash
curl -X POST http://localhost:3000/customers \
  -H "Authorization: Bearer <ADMIN_JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Prerna Khatri",
    "email": "prerna.khatri@gmail.com",
    "phone": "9876543210",
    "company": "Prerna Solutions"
  }'
```

Save customer id as: `<CUSTOMER_ID>`

---

## 6. Get CUSTOMERS (ADMIN / EMPLOYEE)

```bash
curl -X GET "http://localhost:3000/customers?page=1&limit=10&search=prerna" \
  -H "Authorization: Bearer <ADMIN_JWT_TOKEN>"
```

---

## 7. Create TASK (ADMIN only)

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Authorization: Bearer <ADMIN_JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Follow up call",
    "description": "Call Prerna regarding proposal",
    "customerId": "<CUSTOMER_ID>",
    "assignedTo": "<EMPLOYEE_ID>"
  }'
```

Save task id as: `<TASK_ID>`

---

## 8. Get TASKS (ADMIN / EMPLOYEE)

```bash
curl -X GET http://localhost:3000/tasks \
  -H "Authorization: Bearer <ADMIN_JWT_TOKEN>"
```

---

## 9. Update TASK STATUS (EMPLOYEE only)

```bash
curl -X PATCH http://localhost:3000/tasks/<TASK_ID>/status \
  -H "Authorization: Bearer <EMPLOYEE_JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "IN_PROGRESS"
  }'
```

---

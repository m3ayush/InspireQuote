# Spring Boot backend for InspireQuote

## Run locally (Maven)

1. Navigate to the Spring Boot project:
   ```powershell
   cd springboot
   ```
2. Set DB env vars (example: MySQL):
   - `SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/inspirequote?useSSL=false&serverTimezone=UTC`
   - `SPRING_DATASOURCE_USERNAME=root`
   - `SPRING_DATASOURCE_PASSWORD=yourpassword`
3. Start the app:
   ```powershell
   mvn spring-boot:run
   ```
4. API will be at `http://localhost:8080/api`.

### Matching existing endpoints
- GET `/api/quote/daily`
- GET `/api/quote/random`
- GET `/api/quotes?category=&search=`
- GET `/api/quotes/{id}`
- POST `/api/quotes`
- PUT `/api/quotes/{id}`
- DELETE `/api/quotes/{id}`
- GET `/api/categories`

### Frontend
Set `VITE_API_URL=http://localhost:8080/api` in `frontend/.env` to point to Spring Boot.

### Notes
- Tables are created automatically (`spring.jpa.hibernate.ddl-auto=update`). Ensure a DB named `inspirequote` exists or update the URL.
- CORS is allowed from `FRONTEND_URL` (default `http://localhost:3000`).
- Random quote selection is DB-agnostic via paging.

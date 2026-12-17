# Finance Service

Microservice responsible for managing accounts receivable generated from sales.

The service implements the `/receivables` API routes and currently uses predictable in-memory data to fulfill the API contract.

## Overview

The Finance Service provides endpoints to retrieve receivables and process payments.

The current implementation uses in-memory data for development and testing purposes.

## Technologies

- Java 21
- Spring Boot 4.2.0
- Maven
- Spring Web MVC
- SpringDoc OpenAPI
- JUnit 5
- Mockito

## Prerequisites

- JDK 21
- Git

## Running the application

From this directory, run:

```bash
./mvnw spring-boot:run
```

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

The application starts at:

`http://localhost:8085`

## API Endpoints

### GET /receivables

Returns all accounts receivable.

**Success response: `200 OK`**

```json
{
  "items": [
    {
      "id": "rcv_1041",
      "orderId": "1041",
      "amount": 36.00,
      "dueDate": "2027-01-20",
      "status": "open"
    }
  ]
}
```

### POST /receivables/{id}/pay

Processes the payment of a receivable.

**Success response: `200 OK`**

Returns the updated receivable with status `paid`.

**Possible errors:**

- `404 Not Found`: Receivable does not exist.
- `422 Unprocessable Entity`: Payment processing failed.

The `rcv_falha` fixture is used to simulate a payment failure.

## Error Response Format

Errors follow the API contract:

```json
{
  "error": {
    "code": "not_found",
    "message": "Receivable not found."
  }
}
```

## API Documentation

When the application is running, access Swagger UI at:

`http://localhost:8085/swagger-ui/index.html`

OpenAPI specification:

`http://localhost:8085/v3/api-docs`

## Tests

Run the test suite with:

```bash
./mvnw clean verify
```

On Windows PowerShell:

```powershell
.\mvnw.cmd clean verify
```

## Current Implementation Status

- [x] Receivables domain model
- [x] In-memory repository
- [x] Receivables listing endpoint
- [x] Payment endpoint
- [x] Payment failure handling
- [x] Error response handling
- [x] Service and controller tests
- [x] Swagger/OpenAPI dependency
- [ ] Authentication integration with Identity Service
- [ ] Persistent database integration

## Notes

Authentication is not yet integrated. The API contract requires authentication for protected routes. Token validation must be aligned with the Identity Service implementation.

The current in-memory repository is intended for development and testing. Data is reset when the application restarts.

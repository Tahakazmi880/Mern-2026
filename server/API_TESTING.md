# API Testing Examples

This file contains example requests for testing all endpoints using different tools.

## Using Postman

### 1. Register User (POST)
- **URL**: `http://localhost:5000/api/auth/register`
- **Method**: POST
- **Body Type**: form-data
- **Fields**:
  - username: JohnDoe
  - email: john@example.com
  - phone: 12345678901
  - password: password123
  - profileImage: [Select File]

### 2. Login (POST)
- **URL**: `http://localhost:5000/api/auth/login`
- **Method**: POST
- **Body Type**: raw (JSON)
- **Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Update User - Full (PUT)
- **URL**: `http://localhost:5000/api/auth/register/{userId}`
- **Method**: PUT
- **Body Type**: form-data
- **Fields**:
  - username: JohnUpdated
  - email: john.updated@example.com
  - phone: 98765432109
  - password: newpassword123
  - profileImage: [Select File] (optional)

### 4. Update User - Partial (PATCH)
- **URL**: `http://localhost:5000/api/auth/register/{userId}`
- **Method**: PATCH
- **Body Type**: form-data
- **Fields** (any combination):
  - username: JohnPartial
  - profileImage: [Select File]

### 5. Delete User (DELETE)
- **URL**: `http://localhost:5000/api/auth/register/{userId}`
- **Method**: DELETE
- **Body**: None

---

## Using cURL (Command Line)

### Register with Image
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -F "username=JohnDoe" \
  -F "email=john@example.com" \
  -F "phone=12345678901" \
  -F "password=password123" \
  -F "profileImage=@C:/path/to/image.jpg"
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"john@example.com\",\"password\":\"password123\"}"
```

### Update User (PUT)
```bash
curl -X PUT http://localhost:5000/api/auth/register/USER_ID_HERE \
  -F "username=JohnUpdated" \
  -F "email=john.updated@example.com" \
  -F "phone=98765432109" \
  -F "password=newpassword123"
```

### Partial Update (PATCH)
```bash
curl -X PATCH http://localhost:5000/api/auth/register/USER_ID_HERE \
  -F "username=JohnPartial"
```

### Delete User
```bash
curl -X DELETE http://localhost:5000/api/auth/register/USER_ID_HERE
```

---

## Validation Error Testing

### Invalid Email
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"Test\",\"email\":\"invalid\",\"phone\":\"12345678901\",\"password\":\"password123\"}"
```

### Short Password
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"Test\",\"email\":\"test@test.com\",\"phone\":\"12345678901\",\"password\":\"123\"}"
```

### Missing Required Fields
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@test.com\"}"
```

---

## Expected Responses

### Successful Registration
```json
{
  "message": "Registration Successful!!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": "65f1a2b3c4d5e6f7g8h9i0j1",
  "user": {
    "username": "JohnDoe",
    "email": "john@example.com",
    "phone": "12345678901",
    "profileImage": "/uploads/profiles/1234567890-image.jpg"
  }
}
```

### Validation Error
```json
{
  "message": "Validation Failed",
  "errors": [
    {
      "path": "email",
      "message": "Invalid Email Address"
    }
  ]
}
```

### User Already Exists
```json
{
  "message": "User Already Exist"
}
```

### User Not Found
```json
{
  "message": "User not found"
}
```

---

## Notes

1. Replace `USER_ID_HERE` with actual MongoDB ObjectId from registration response
2. Replace `C:/path/to/image.jpg` with actual file path on your system
3. For Postman, ensure you select the correct body type (form-data for file uploads, raw JSON for login)
4. Profile images are accessible at: `http://localhost:5000/uploads/profiles/filename.jpg`

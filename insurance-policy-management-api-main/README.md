# Insurance Policy Management API

A RESTful API for managing insurance policies built using Node.js, Express.js, and MongoDB.  
The API provides functionality to create, retrieve, update, and delete insurance policies while ensuring proper validation and error handling.

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

insurance-policy-management-api
│
├── controllers
│   └── policyController.js
│
├── models
│   └── Policy.js
│
├── routes
│   └── policyRoutes.js
│
├── middleware
│   └── logger.js
│
├── server.js
├── package.json
└── README.md

## Features

- Create a new insurance policy
- Retrieve all policies
- Retrieve a policy by ID
- Update an existing policy
- Delete a policy
- Filter policies by policy type
- Retrieve active policies
- Pagination support
- Request logging middleware

## API Endpoints

| Method | Endpoint | Description |
|------|------|------|
| POST | /api/policies | Create a new policy |
| GET | /api/policies | Retrieve all policies |
| GET | /api/policies/:id | Retrieve policy by ID |
| PUT | /api/policies/:id | Update policy |
| DELETE | /api/policies/:id | Delete policy |

## Example Request

POST /api/policies

{
  "policyNumber": "POL101",
  "policyHolderName": "Arun",
  "policyType": "Health",
  "premiumAmount": 5000,
  "startDate": "2025-01-01",
  "endDate": "2026-01-01"
}

## Running the Project

1. Clone the repository

git clone https://github.com/yourusername/insurance-policy-management-api.git

2. Navigate to the project directory

cd insurance-policy-management-api

3. Install dependencies

npm install

4. Start MongoDB

mongod

5. Run the server

node server.js

The server will start at:

http://localhost:5000

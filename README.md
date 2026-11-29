
# TripCare – International Healthcare and Medical Travel Platform

## Project Description
Live Website: https://trip-care.onrender.com

TripCare is a full-stack web application designed to help users explore international healthcare options, compare illustrative treatment costs, review sample healthcare provider profiles, and plan medical travel.

The prototype focuses on three destinations:
- United States
- Egypt
- Turkey

TripCare is an educational project. Provider profiles and treatment prices are examples and are not verified medical information or quotations.

## Main Features

- Responsive website design
- Medical treatment categories
- Interactive treatment price comparison
- International destination information
- Sample healthcare provider profiles
- Consultation request form
- Server-side form validation
- MongoDB database integration
- Protected administrator API operations
- CRUD functionality for consultation requests

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Helmet
- Express Rate Limit
- Express Basic Auth
- dotenv

## Project Structure

```text
Trip Care/
│
├── middleware/
│   └── adminAuth.js
│
├── models/
│   └── Consultation.js
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── index.html
│
├── routes/
│   └── consultations.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation

1. Install Node.js.
2. Clone or download this repository.
3. Open the project folder in Visual Studio Code.
4. Install the dependencies:

```bash
npm install
```

5. Create a `.env` file in the project root.
6. Configure the MongoDB connection and administrator credentials.
7. Start the application:

```bash
npm start
```

8. Open:

```text
http://localhost:3000
```

## API Routes

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/consultations` | Submit a consultation request | Public |
| GET | `/api/consultations` | Retrieve all requests | Admin |
| GET | `/api/consultations/:id` | Retrieve one request | Admin |
| PUT | `/api/consultations/:id` | Update request status | Admin |
| DELETE | `/api/consultations/:id` | Delete a request | Admin |

Administrator routes use HTTP Basic Authentication.

## Security

- Environment variables protect database credentials.
- `.env` is excluded from Git.
- Helmet provides security-related HTTP headers.
- Express Rate Limit helps limit repeated requests.
- Server-side validation checks submitted information.
- Administrator authentication protects private consultation records.
- Consultation messages should contain general questions only, not medical records or sensitive health information.

## Project Limitations

TripCare is an educational prototype. It does not provide medical advice, verify healthcare providers, confirm treatment prices, or make medical appointments.

## Author

Developed as a full-stack web development capstone project.

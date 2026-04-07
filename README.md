# Intro-to-ExpressJS

# Intro-to-ExpressJS

# Express Authentication Project

A REST API for user authentication using ExpressJS, with user data stored in a JSON file.

## 🚀 Setup

1. **Install dependencies:**
   ```bash
   npm install

2.Start the server:

Bash
node server.js

3.Register a User
Bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"1234"}'

4.Access Protected Profile
Bash
curl -X GET http://localhost:3000/profile \
  -H "Authorization: dummy-token"
Returns a success message if the token is valid.

Returns 403 Forbidden if the token is missing or incorrect.

5.Intro to ExpressJS
express-auth-project/
├── server.js
├── routes/
│   ├── auth.js
│   └── profile.js
├── data/
│   └── users.json
├── package.json
└── README.md

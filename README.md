Node.js CRUD Application

A simple REST API built with Node.js and Express.js that performs CRUD (Create, Read, Update, Delete) operations on user data using a JSON file as its data source.

🚀 Features
Create: Add new users.
Read: Retrieve all users or a specific user by ID.
Update: Modify existing user information.
Delete: Remove users by ID.
JSON Storage: Uses MOCK_DATA.json to store user information.
🛠️ Technologies Used
Node.js
Express.js
JavaScript
JSON (for data storage)
Nodemon (development dependency)
📁 Project Structure
text
Nodejs-CRUD-app/
│
├── node_modules/
├── index.js
├── MOCK_DATA.json
├── package.json
├── package-lock.json
└── README.md

⚙️ Installation and Setup
1. Clone the repository
bash
git clone https://github.com/Zailta/Nodejs-CRUD-app.git

2. Navigate to the project directory
bash
cd Nodejs-CRUD-app

3. Install dependencies
bash
npm install

4. Start the application
bash
npm start


The server will start at:

text
http://localhost:3000

📌 API Endpoints

The application provides the following REST API endpoints.

Method	Endpoint	Description
GET	/api/getAllUsers	Retrieve all users
GET	/api/getUser/:id	Retrieve a user by ID
POST	/api/addUser	Add a new user
PATCH	/api/getUser/:id	Update an existing user
DELETE	/api/getUser/:id	Delete a user
1. Get All Users

Endpoint:

http
GET /api/getAllUsers


Returns a JSON array containing all users.

2. Get User by ID

Endpoint:

http
GET /api/getUser/1


Returns the user with the specified ID.

Response (example):

json
{
  "id": 1,
  "first_name": "John",
  "last_name": "Doe"
}


If the user does not exist:

json
{
  "error": "User not found"
}

3. Add a New User

Endpoint:

http
POST /api/addUser


Request Body (example):

json
{
  "id": 101,
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com"
}


Response:

json
{
  "message": "User added successfully",
  "user": {
    "id": 101,
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com"
  }
}

4. Update User

Endpoint:

http
PATCH /api/getUser/1


Request Body (example):

json
{
  "first_name": "UpdatedName"
}


Updates the specified user's information.

5. Delete User

Endpoint:

http
DELETE /api/getUser/1


Response:

json
{
  "message": "User deleted successfully"
}

🧪 Testing the API

You can test the API endpoints using:

Postman
Thunder Client
cURL

Make sure the server is running before sending requests.

📦 Dependencies

The project uses the following npm packages:

Express: Web framework for building REST APIs.
Nodemon: Automatically restarts the Node.js application during development.
⚠️ Notes
User information is initially loaded from MOCK_DATA.json.
The application currently uses an in-memory array for most CRUD operations.
The POST endpoint writes the updated user array to MOCK_DATA.json; PATCH and DELETE currently modify only the in-memory array.
JSON request-body parsing middleware (app.use(express.json())) should be added before the routes to support POST and PATCH JSON requests correctly.
This project is intended for learning and practicing REST API development.
👨‍💻 Author

Zailta

GitHub: https://github.com/Zailta

📄 License

This project is licensed under the ISC License.

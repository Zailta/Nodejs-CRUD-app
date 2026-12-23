Node.js CRUD Application

A simple RESTful API built using Node.js and Express.js that performs CRUD (Create, Read, Update, Delete) operations on user data. This project uses a JSON file (MOCK_DATA.json) as its initial data source.

🚀 Features
Create Users: Add new users to the application.
Read Users: Retrieve all users or a specific user by ID.
Update Users: Modify existing user information.
Delete Users: Remove users using their unique ID.
JSON Data Storage: Uses a JSON file to store user information.
REST API: Provides simple HTTP endpoints for managing user data.
🛠️ Technologies Used
Node.js – JavaScript runtime environment.
Express.js – Web framework for building REST APIs.
JavaScript – Application logic.
JSON – Data storage.
Nodemon – Development utility.
CORS – Cross-Origin Resource Sharing.
Dotenv – Environment variable management.
Helmet – HTTP security headers.
Morgan – HTTP request logger.
Express Rate Limit – API request rate limiting.
Zod – Data validation library.
📁 Project Structure
text
Nodejs-CRUD-app/
│
├── src/
├── node_modules/
├── index.js
├── MOCK_DATA.json
├── package.json
├── package-lock.json
└── README.md

⚙️ Installation and Setup

Follow these steps to run the project locally.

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

The application provides the following REST API endpoints:

HTTP Method	Endpoint	Description
GET	/api/getAllUsers	Retrieve all users
GET	/api/getUser/:id	Retrieve a user by ID
POST	/api/addUser	Add a new user
PATCH	/api/getUser/:id	Update an existing user
DELETE	/api/getUser/:id	Delete a user
📖 API Usage Examples
1. Get All Users

Endpoint:

http
GET /api/getAllUsers


Description:

Retrieves all users from the application.

Example Response:

json
[
  {
    "id": 1,
    "first_name": "John",
    "last_name": "Doe"
  },
  {
    "id": 2,
    "first_name": "Jane",
    "last_name": "Smith"
  }
]

2. Get User by ID

Endpoint:

http
GET /api/getUser/1


Description:

Retrieves a specific user using their unique ID.

Example Response:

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


Description:

Adds a new user to the application.

Example Request Body (URL-encoded):

text
id=101
first_name=John
last_name=Doe
email=john@example.com


Example Response:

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


Description:

Updates the information of an existing user.

Example Request Body (URL-encoded):

text
first_name=UpdatedName


Example Response:

Returns the updated user object.

5. Delete User

Endpoint:

http
DELETE /api/getUser/1


Description:

Deletes a user using their unique ID.

Example Response:

json
{
  "message": "User deleted successfully"
}

🧪 Testing the API

You can test the API endpoints using:

Postman
Thunder Client
cURL

Make sure the server is running before sending API requests.

📦 Dependencies

The project uses the following npm packages:

express – Handles HTTP requests and API routing.
cors – Enables cross-origin requests.
dotenv – Manages environment variables.
helmet – Adds HTTP security headers.
morgan – Logs HTTP requests.
express-rate-limit – Limits repeated API requests.
zod – Provides schema validation.
nodemon – Helps during development.
📝 Notes
User data is initially loaded from MOCK_DATA.json.
The application currently uses an in-memory array for CRUD operations.
The POST endpoint writes the updated user array to MOCK_DATA.json.
PATCH and DELETE operations currently modify only the in-memory array.
The application uses URL-encoded request body parsing. JSON request bodies require adding express.json() middleware before the relevant routes.

Note: This project is intended for learning and practicing Node.js, Express.js, and REST API development.

👨‍💻 Author

Zailta

GitHub: https://github.com/Zailta

📄 License

This project is licensed under the ISC License.

⭐ If you find this project useful, consider giving it a star on GitHub!
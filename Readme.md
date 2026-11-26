# Smart Eco-Friendly Parking Management System
## Node.js + MongoDB Version

### 1. Project Overview
This project is a simple Smart Eco-Friendly Parking Management System demonstration. It allows users to enter parking-related information through a webpage and store the information in a MongoDB database.

### 2. Technologies Used
- HTML – Frontend structure
- CSS – Frontend styling
- JavaScript – Frontend functionality
- Node.js – Server-side application
- Express.js – API handling
- MongoDB – Database storage
- Mongoose – MongoDB object modeling
- MongoDB Compass – Database management

### 3. Project Structure

```text
smart_eco_parking/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── server.js
└── package.json
```

### 4. Database Information

Database Name: `smart_eco_parking`

Collections:

1. `users` – Stores user information.
2. `booking` – Stores parking booking information.
3. `eco_metrics` – Stores environmental savings information.
4. `parking_slots` – Stores parking slot information.

### 5. Installation Requirements

- Node.js
- MongoDB Community Server or MongoDB Atlas
- MongoDB Compass
- Visual Studio Code

### 6. Setup Instructions

**Step 1: Install MongoDB**

1. Install MongoDB Community Server or create a MongoDB Atlas database.
2. Install MongoDB Compass.
3. Start your MongoDB server if using a local installation.

**Step 2: Configure MongoDB Connection**

Open `server.js`.

For a local MongoDB database, use:

```javascript
mongoose.connect(
    "mongodb://127.0.0.1:27017/smart_eco_parking"
);
```

For MongoDB Atlas, replace the connection string with your Atlas connection URI.

**Step 3: Install Dependencies**

Open the project folder in VS Code terminal and execute:

```bash
npm install
```

**Step 4: Start the Application**

```bash
npm start
```

**Step 5: Open the Application**

Visit:

`http://localhost:3000`

### 7. How to Use

1. Open the application in your browser.
2. Select Users, Booking, Eco Metrics or Parking Slots.
3. Enter the required information.
4. Click Save Record.
5. The information will be stored in MongoDB.
6. Open MongoDB Compass to view the saved documents.

### 8. Verify Database Records

Open MongoDB Compass and connect using:

`mongodb://127.0.0.1:27017`

Find the database:

`smart_eco_parking`

You will find these collections:

- users
- booking
- eco_metrics
- parking_slots

Open each collection to view the stored documents.

### 9. Project Workflow

HTML/CSS → JavaScript → Node.js + Express → MongoDB Database

### 10. Expected Result

The application allows users to enter information through a simple frontend and verify that the information is successfully stored in MongoDB Compass.

### 11. Important Note

Start the MongoDB server before running the Node.js application. Create users and parking slots before adding bookings, and create bookings before adding eco metrics, because the application uses MongoDB document references.
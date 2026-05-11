# Industrix Full Stack Todo Application

Welcome to my submission for the **Industrix Full Stack Engineer Intern Coding Challenge**. This application is a comprehensive Todo Management system built with a React frontend and a Node.js/Express backend.

## 🚀 Features

* **Todo Management**: Create, view, edit, and delete todo items.
* **Category System**: Assign todos to specific categories (Work, Personal, etc.).
* **Pagination**: View todos in a clean, organized list with 10 items per page.
* **Search**: Find specific tasks quickly by searching for their titles.
* **Responsive Design**: Fully functional on desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack

* **Frontend**: React.js with Vite, Ant Design (UI Framework), and React Context API.
* **Backend**: Node.js, Express.js.
* **Database**: PostgreSQL with Sequelize ORM.

---

## 💻 Setup & Installation

### Prerequisites
* Node.js (v14 or higher)
* PostgreSQL database

### 1. Backend Setup
1.  Open the server directory: `cd server`.
2.  Install dependencies: `npm install`.
3.  Create a `.env` file and configure your database credentials.
4.  Run database migrations: `npx sequelize-cli db:migrate`.
5.  Start the server: `npm run dev` or `node index.js`.

### 2. Frontend Setup
1.  Open the client directory: `cd client`.
2.  Install dependencies: `npm install`.
3.  Start the development server: `npm run dev`.
4.  Open `http://localhost:5173` in your browser.

---

## 📄 Mandatory Technical Questions

### Database Design
**Tables Created:**
* **Todos**: Stores title, description, completion status, priority, and the category relationship.
* **Categories**: Stores category names and colors for visual indicators.

**Relationship:**
I implemented a **One-to-Many** relationship where one category can be associated with multiple todo items via a `category_id` foreign key. This structure was chosen for its simplicity and scalability.

### Pagination & Filtering
* **Pagination**: Handled server-side using Sequelize's `limit` and `offset` methods.
* **Filtering**: Searching is implemented using the `Op.iLike` operator in the backend for case-insensitive searches.

### Technical Decisions
* **Responsive Design**: Achieved using Ant Design's Grid system.
* **State Management**: Utilized **React Context API** to manage global state without prop drilling.
* **Architecture**: Follows an **MVC-style pattern** (Models, Controllers/Routes) to separate concerns.

### Data Validation
Validation is implemented on both the **Frontend** (Ant Design Form validation) and **Backend** (Sequelize model constraints) to ensure data integrity.

---

## 🌐 API Documentation

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/todos` | List all todos with pagination and search |
| `POST` | `/api/todos` | Create a new todo |
| `PUT` | `/api/todos/:id` | Update an existing todo |
| `DELETE` | `/api/todos/:id` | Remove a todo |
| `GET` | `/api/categories` | Retrieve all categories |

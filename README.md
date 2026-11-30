Article Management System – React API Integration

About the Project

The Article Management System is a full-stack web application developed using React, Node.js, Express.js and MongoDB.

When users open the application, the homepage is displayed. Users can add new articles, view saved articles, edit existing articles and delete articles.

The application uses a REST API to communicate between the React frontend and backend. MongoDB is used to store article information.

Features

- User-friendly homepage.
- Create new articles.
- Display saved articles on the homepage.
- Edit existing articles.
- Delete articles.
- Store article information in MongoDB.
- Connect React frontend with Express backend.
- Handle API requests using Fetch API.

Technologies Used

Technology| Purpose
HTML| Web page structure
CSS| Styling and design
JavaScript| Application functionality
React.js| Frontend development
Node.js| Backend runtime
Express.js| REST API development
MongoDB| Database
Mongoose| Database connection and data modelling
Fetch API| Frontend and backend communication
Vite| React development server

Project Structure

blog-ui/
├── backend/
│   ├── server.js
│   ├── models/
│   ├── routes/
│   └── .env
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md

Note: The structure shows the main project files. Actual folders may vary.

How the Application Works

1. Open the application.
2. The homepage displays available articles.
3. Click Create New Article.
4. Enter the article details.
5. Save the article.
6. The new article appears on the homepage.
7. Use Edit to update an article.
8. Use Delete to remove an article.

REST API Endpoints

Method| Endpoint| Description
GET| "/api/posts"| Get all articles
GET| "/api/posts/:id"| Get an article by ID
POST| "/api/posts"| Create a new article
PUT| "/api/posts/:id"| Update an article
DELETE| "/api/posts/:id"| Delete an article

API Base URL:

http://localhost:5000/api/posts

Installation and Setup

1. Clone the Repository

git clone https://github.com/Khairunnisaathani/blog-ui.git

2. Open the Project

cd blog-ui

3. Install Frontend Dependencies

npm install

4. Install Backend Dependencies

cd backend
npm install

5. Configure Environment Variables

Create a ".env" file inside the backend folder and add your MongoDB connection string and port.

Never upload your database password or ".env" file to GitHub.

6. Start the Backend

From the backend folder:

npm run dev

7. Start the Frontend

Open another terminal in the project folder:

npm run dev

8. Open the Application

Frontend:

http://localhost:5173/

Backend:

http://localhost:5000/

Testing

The application was tested to verify:

- Create: Successfully added new articles.
- Read: Successfully displayed articles from the database.
- Update: Successfully edited existing articles.
- Delete: Successfully deleted articles.
- Refresh: Verified that saved articles remain available after refreshing the homepage.

  ## Application Screenshots

### Homepage
## Homepage

![Homepage](./output/homepage.png)

### Article


![Article](./output/Article.png)

Video Demonstration

The project demonstration video shows the application workflow, including:

- Homepage display.
- Creating a new article.
- Viewing saved articles.
- Editing an article.
- Deleting an article.
- API integration.

Project Demo Video: https://drive.google.com/drive/folders/1_TfyCwjJm149eQhuzkuGDIY0dTbYmcfx

What I Learned

Through this project, I learned how to integrate a React frontend with a backend REST API. I gained practical experience using Node.js and Express.js to create API endpoints and MongoDB to store article information. I also learned how to perform GET, POST, PUT and DELETE operations, use Fetch API to communicate between frontend and backend, and test the complete application.

Author

Khairunnisa Athani

GitHub: https://github.com/Khairunnisaathani

LinkedIn: https://www.linkedin.com/in/khairunnisa-athani-963186444/

---

Project: Article Management System – React API Integration

Internship Task: SDM Technology Internship

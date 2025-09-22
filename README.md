# Project Overview

## My React Node App

This project is a full-stack application built with React for the frontend and Node.js for the backend. It serves as a user authentication system, allowing users to register and log in.

### Features
- User authentication (registration and login)
- API integration with a backend service
- Database storage using MongoDB

## Frontend Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation
1. Navigate to the frontend directory:
   ```
   cd my-react-node-app/frontend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the React application, run:
```
npm start
```
This will start the development server and open the application in your default web browser.

### Folder Structure
- **src/**: Contains all the source code for the React application.
  - **index.js**: Entry point of the React application.
  - **App.js**: Main application component.
  - **components/**: Contains reusable components.
    - **UserAuth.js**: Component for user authentication.
  - **services/**: Contains API service functions.
    - **api.js**: Functions for making API calls to the backend.
  - **tests/**: Contains test cases for the application.
    - **App.test.js**: Tests for the main application component.

### Testing
To run the tests, use:
```
npm test
```
This will execute the test cases defined in the `tests` directory.

### Additional Information
For more details on the backend setup and API endpoints, please refer to the `backend/README.md` file.
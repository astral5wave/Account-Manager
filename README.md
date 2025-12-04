# Account Management System

A minimal React application for user registration, login, and profile management.

## Tech Used
- React
- React Router DOM
- Context API + useReducer
- Tailwind CSS
- LocalStorage

## Features
- User registration
- Password hashing for secure login
- Editable account information
- Persistent authentication using LocalStorage
- Protected route for /account
- Logout functionality

## Setup
npm install  
npm run dev

## Project Structure
src/  
context/appContext.js  
pages/LoginPage.jsx  
pages/RegisterPage.jsx  
pages/AccountPage.jsx  
utils/hashPassword.js  
App.jsx

## Notes
- Tailwind CSS used instead of Bootstrap
- No backend; all data is stored in LocalStorage only

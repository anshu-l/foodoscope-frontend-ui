# CoSyLab API Subscription Web Application

The CoSyLab API Subscription Web Application is a secure and user-friendly platform designed to manage CoSyLab's API resources. It offers an intuitive user interface that allows users to create and manage their accounts, generate and delete API keys, and request additional tokens. The platform ensures user data security through various measures, including password authentication, secure password checking, and two-factor authentication. Admins can manage user requests for tokens, manage all users, and create, edit, and delete APIs and sub-APIs. The platform offers a comprehensive API management system for both users and administrators.

## Introduction

This user manual provides an overview of the web application, which allows users to subscribe to the combined API resources provided by CoSyLab at IIIT Delhi. This application incorporates various security and usability features to ensure a safe and user-friendly experience. The application's security features include username-password authentication, secure password checking, password hashing, captcha protection, 2-factor authentication on signup, and login session expiry. Meanwhile, its usability features include user authentication and authorization, managing user profile, setting and monitoring API usage, intuitive UI/UX design, and responsive design.

## Important Links

**Link to live deployment** : https://cosylab.iiitd.edu.in/dashboard/
**Documentation and other important resource** : [Google Drive Link](https://drive.google.com/drive/u/0/folders/1HkIPB8PS_ieJ57VCeH2X7sK_Q8_S9nTN)

## Local Installation

To install and run the CoSyLab API Subscription Web Application locally, follow these steps:

1. Clone the GitHub repository on your device:
   `git clone https://github.com/KabirSinghMehrok/api-dashboard-frontend.git`
2. Navigate to the cloned repository:
   `cd api-dashboard-frontend`
3. Install the necessary dependencies via npm:
   `npm i`
4. Run the development version using npm:
   `npm run dev`

## Usability Features

The CoSyLab API Subscription Web Application provides several usability features to enhance the user experience, including:

- Fully responsive design that works flawlessly on both mobile and desktop devices for both user and admin dashboard
- Sleek and intuitive UI/UX design inspired by state-of-the-art API management portals
- Proper feedback given to users in case of errors
- Error tolerance built into the design
- Consistent visual hierarchy for easy navigation
- Cognitive principles incorporated to reduce cognitive overload while delivering critical information

## Security Features

The platform ensures the security of user data through the following features:

- Username-password based authentication
- Email verification during sign up (2FA)
- Password strength checking during sign up
- Captcha protection at both the frontend and backend
- Password hashing at the backend
- JWT tokens for session management
- Bearer tokens for API protection
- Randomized User IDs
- Redirection in case of unauthorized access
- Anti-CSRF tokens to prevent against CSRF attacks
- Input sanitization to prevent XSS attacks
- Session token expiry
- SSL certification using Let's Encrypt
- HTTP redirection to HTTPS
- CORS policy implemented using NGINX

## Technology Used

The CoSyLab API Subscription Web Application is built using the following technologies:

- Backend: Node.js

## Technology Used

The CoSyLab API Subscription Web Application is built using the following technologies:

- Backend: Node.js and Express with Typescript for robust type checking
- Backend Data Storage: MongoDB with Mongoose as the ODM library
- Frontend: ReactJS, Tailwind CSS, Flowbite, and other related React libraries
- Protection Against Automated Abuse: reCAPTCHA
- Two-factor authentication: Implemented in the backend using Nodemailer and GMail API

## Result and Impact

The CoSyLab API Subscription Web Application has been successfully developed and is currently undergoing extensive testing by CoSyLab users. Further changes and improvements will be incorporated in future versions to enhance the user experience and ensure the platform is up to date with the latest security standards. The platform automates the previously manual process of allocating API keys, making it more efficient and user-friendly.

Pranay
Vikrant Singh Dhanwadia
Anjali Sarda
Aditya Singla
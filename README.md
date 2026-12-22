
# 🔍 FindIt – Lost & Found Community Application

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)

## 📌 Project Overview

**FindIt** is a full-stack, community-driven Lost & Found mobile application designed to help users report missing belongings, share information about found items, and reconnect lost possessions with their rightful owners.

The application provides a centralized platform where users can publish lost and found item reports, upload images, browse community posts, and interact with other community members through likes and comments.

FindIt features a modern, blue color theme interface and a responsive, cross-platform architecture powered by React Native, Expo, Node.js, Express.js, and MongoDB Atlas.

> Find. Connect. Recover.

---

## 🎯 Project Objectives

- Provide a centralized platform for reporting lost and found belongings.
- Improve communication between individuals who have lost or found items.
- Encourage community participation through social interactions.
- Provide secure user authentication and personalized account management.
- Deliver a simple, accessible, and user-friendly mobile experience.

---

## ✨ Key Features

### 👤 User Authentication and Account Management

- User registration and login.
- Secure password handling.
- Session-based authentication.
- User profile management.
- Persistent login sessions.
- Secure sign-out functionality.

### 🔍 Lost & Found Management

- Create lost item reports.
- Create found item reports.
- Add item descriptions and location or time information.
- Upload item images.
- Browse community posts.
- View detailed item information.
- Edit and delete personally created posts.
- Distinguish lost and found items using visual status indicators.

### 💬 Community Interaction

- Like community posts.
- Add comments to posts.
- View likes and comment counts.
- Browse posts without creating an account.
- Connect with the community through shared information.

### 🌐 Multilingual Support

Multilingual support for welcome and authentication interfaces:

- English
- Sinhala
- Tamil

### 🎨 User Interface

- Modern blue color theme.
- Custom vector illustrations and icons.
- Responsive mobile and web interfaces.
- Intuitive navigation.
- Loading, empty-state, and error-handling interfaces.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Mobile Frontend | React Native, Expo |
| Programming Languages | TypeScript, JavaScript |
| Web Support | React Native Web |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| API Architecture | RESTful API |
| Authentication | Token-based sessions |
| Secure Storage | Expo Secure Store |
| Local Storage | AsyncStorage |
| Image Uploads | Expo Image Picker, Multer |
| Input Validation | Zod |
| API Security | Helmet, CORS, Express Rate Limit |
| Vector Graphics | React Native SVG |
| Package Management | pnpm Workspace |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |

---

## 🏗️ System Architecture

FindIt follows a client-server architecture, separating the mobile application, backend services, and database.

```mermaid
flowchart TD
    U[User] --> A[FindIt Mobile / Web Application]

    A --> B[React Native + Expo]
    B -->|HTTP Requests| C[Express REST API]

    C --> D[Authentication Service]
    C --> E[Lost and Found Service]
    C --> F[Image Upload Service]

    D --> G[(MongoDB Atlas)]
    E --> G

    G --> H[Users Collection]
    G --> I[Sessions Collection]
    G --> J[Lost and Found Posts Collection]

    F --> K[Image Storage]
```

### Architecture Components

- **Frontend:** Provides the user interface, navigation, authentication screens, community feed, and post management features.
- **Backend:** Handles API requests, authentication, authorization, data validation, and application business logic.
- **Database:** Stores user accounts, sessions, lost and found reports, comments, and engagement information.
- **Image Storage:** Handles uploaded item images and serves them through the backend.

---

## 📂 Project Structure

```text
FindIt_Lost_Found_Community_App/
│
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── auth.js
│   │   ├── lostFound.js
│   │   ├── server.js
│   │   └── store.js
│   │
│   ├── test/
│   ├── .env.example
│   └── package.json
│
├── mobile/
│   ├── src/
│   │   ├── lostFound/
│   │   │   ├── CommunityScreen.tsx
│   │   │   ├── CreatePostScreen.tsx
│   │   │   ├── PostDetailsScreen.tsx
│   │   │   ├── PostPublishedScreen.tsx
│   │   │   └── lostFoundApi.ts
│   │   │
│   │   ├── FindItApp.tsx
│   │   ├── Artwork.tsx
│   │   ├── PhoneFrame.tsx
│   │   ├── TransitIcon.tsx
│   │   ├── api.ts
│   │   ├── i18n.ts
│   │   └── theme.ts
│   │
│   ├── App.tsx
│   ├── index.ts
│   ├── app.json
│   ├── app.config.js
│   ├── .env.example
│   └── package.json
│
├── scripts/
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── README.md
```

---

## 🗄️ Database Design

The application uses an independent MongoDB Atlas database named `FindIt`.

### Database Collections

| Collection | Description |
|---|---|
| `users` | Stores user account and authentication information |
| `sessions` | Stores hashed session tokens and expiration information |
| `lostFoundPosts` | Stores lost and found item reports, comments, likes, and image references |

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : has
    USERS ||--o{ LOST_FOUND_POSTS : creates

    USERS {
        ObjectId _id PK
        string name
        string email
        string passwordHash
        string language
    }

    SESSIONS {
        ObjectId _id PK
        string userId FK
        string tokenHash
        datetime expiresAt
    }

    LOST_FOUND_POSTS {
        ObjectId _id PK
        string userId FK
        string type
        string item
        string description
        string routeTime
        string image
        array comments
        number likes
        array likedBy
        datetime createdAt
        datetime updatedAt
    }
```

Comments and like information are embedded within the lost and found post documents.

---

## 🔐 Security Features

- Secure password handling.
- Hashed session tokens.
- Session expiration management.
- Protected API operations.
- Post ownership verification for editing and deletion.
- Request input validation using Zod.
- API rate limiting.
- HTTP security headers using Helmet.
- Cross-Origin Resource Sharing configuration.
- Image file type and size validation.
- Environment-based database configuration.

Sensitive credentials are stored in environment variables and excluded from version control.

---

## ⚙️ Installation and Setup

### Prerequisites

Ensure the following tools are available:

- Node.js
- pnpm
- Git
- MongoDB Atlas account
- Expo-compatible mobile development environment

### 1. Clone the Repository

```bash
git clone https://github.com/NipuniPrabodhya/FindIt_Lost_Found_Community_App.git

cd FindIt_Lost_Found_Community_App
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure the Backend

Create a `.env` file inside the `backend` directory using `backend/.env.example` as a template.

Configure the MongoDB connection string, database name, and other required environment variables.

Set the database name to:

```env
MONGODB_DB=FindIt
```

Configure the MongoDB Atlas database user and network access settings as required.

> Never commit your actual `.env` file or database credentials to GitHub.

### 4. Configure the Mobile Application

Refer to `mobile/.env.example` to configure the backend API URL if required.

When testing on a physical mobile device, use the accessible network address of the computer running the backend rather than localhost.

### 5. Start the Backend

Open a terminal in the project root and run:

```bash
pnpm api
```

Expected output:

```text
FindIt API listening on port 4000
MongoDB connected.
```

### 6. Start the Frontend

Open another terminal and run:

```bash
pnpm web
```

Open the localhost URL displayed by Expo in your browser.

### Run on a Mobile Device

```bash
pnpm mobile
```

Follow the instructions provided by Expo to open the application using a compatible mobile development environment.

### Run Both Services

```bash
pnpm dev
```

---

## 💻 Available Commands

| Command | Description |
|---|---|
| `pnpm install` | Install project dependencies |
| `pnpm dev` | Start backend and web frontend |
| `pnpm api` | Start the backend API |
| `pnpm web` | Start the Expo web application |
| `pnpm mobile` | Start the Expo mobile development server |
| `pnpm typecheck` | Perform TypeScript validation |
| `pnpm test` | Run backend automated tests |

---

## 🧪 Testing and Validation

The project includes TypeScript validation and backend automated test commands.

Functional testing covers:

- User registration and authentication.
- Guest community access.
- Lost and found post creation.
- Image uploading.
- Post viewing, editing, and deletion.
- Community likes and comments.
- Session persistence and sign-out.
- Mobile and web interface responsiveness.

Run the following commands to validate the application:

```bash
pnpm typecheck
pnpm test
```

---

## 🚀 Future Enhancements

- AI-powered lost and found item matching.
- Image similarity detection.
- Advanced search and filtering.
- Real-time push notifications.
- Location-based item discovery.
- Private messaging between users.
- Resolved item status management.
- Community moderation and reporting.
- Cloud-based image storage.
- Full multilingual support across all application screens.
- Production deployment and mobile app distribution.

---

## 👩‍💻 Developer

**Nipuni Prabodhya**

Software Engineering | Full-Stack Development | Mobile Application Development

[![GitHub](https://img.shields.io/badge/GitHub-NipuniPrabodhya-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/NipuniPrabodhya)

---

## 📱 Application Screenshots

Application screenshots will be added here to demonstrate the user interface and core application features.

---

<p align="center">
  <strong>FindIt – Lost & Found Community Application</strong>
  <br/>
  Find. Connect. Recover.
  <br/><br/>
  ⭐ If you find this project useful, consider giving it a star!
</p>

# FindIt - Lost & Found Community App

FindIt is a full-stack, cross-platform community application designed to help individuals report lost belongings, share information about found items, and reconnect missing possessions with their rightful owners.

Developed using React Native, Expo, TypeScript, Node.js, Express.js, and MongoDB Atlas, the application combines item reporting, account management, community engagement, and multilingual accessibility within a unified platform.

> Find. Connect. Recover.

## Project Overview

FindIt addresses the challenges of recovering lost belongings by providing a centralized digital platform for sharing lost and found item reports.

Users can publish reports, upload item images, browse community posts, and communicate through likes and comments. The application supports both mobile and web environments.

<p align="center">
  <img src="./screenshots/FindIt_Home.png" width="300" alt="FindIt Home Page">
</p>

## Key Features

### User Authentication and Account Management

- User registration and login.
- Token-based session authentication.
- Password hashing and secure session management.
- User profile management.
- Persistent login sessions.
- Secure sign-out functionality.

### Lost and Found Management

- Create lost and found item reports.
- Upload item images.
- Add item descriptions and location or time information.
- Browse community item reports.
- View detailed post information.
- Edit and delete personally created posts.
- Visual identification of lost and found item types.

### Community Interaction

- Browse community posts as a guest.
- Like community posts.
- Add comments to item reports.
- View engagement counts.
- Share relevant information about missing and recovered belongings.

### Multilingual Support

The welcome and authentication interfaces support three languages:

- English
- Sinhala
- Tamil

### User Interface

- Responsive mobile and web interfaces.
- Modern blue-themed visual design.
- Custom illustrations and vector icons.
- Intuitive application navigation.
- Loading, empty-state, and error-handling interfaces.

## Technology Stack

| Category | Technologies |
|---|---|
| Mobile Frontend | React Native, Expo |
| Web Frontend | React Native Web |
| Programming Languages | TypeScript, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| API Architecture | RESTful API |
| Authentication | Token-based sessions |
| Secure Storage | Expo Secure Store |
| Local Storage | AsyncStorage |
| Image Uploads | Expo Image Picker, Multer |
| Input Validation | Zod |
| API Security | Helmet, CORS, Express Rate Limit |
| Vector Graphics | React Native SVG |
| Package Management | pnpm Workspace |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |

## System Architecture

FindIt follows a three-tier client-server architecture that separates the presentation layer, application logic, and data storage.

```text
┌───────────────────────────────────┐
│         Presentation Layer        │
│        React Native + Expo        │
│                                   │
│  Mobile and Web User Interfaces   │
└─────────────────┬─────────────────┘
                  │
              REST API
                  │
                  ▼
┌───────────────────────────────────┐
│          Application Layer        │
│        Node.js + Express.js       │
│                                   │
│  • Authentication                 │
│  • User Management                │
│  • Lost and Found Management      │
│  • Community Interactions         │
│  • Image Upload Management        │
│  • Validation and Security        │
└─────────────────┬─────────────────┘
                  │
          MongoDB Node.js Driver
                  │
                  ▼
┌───────────────────────────────────┐
│             Data Layer            │
│            MongoDB Atlas          │
│                                   │
│  • Users                          │
│  • Sessions                       │
│  • Lost and Found Posts           │
│  • Comments and Likes             │
└───────────────────────────────────┘
```

Uploaded item images are managed separately through the backend image upload service, with image references maintained in the database.

This architecture supports separation of concerns, maintainability, and future application enhancements.

## Application Screenshots

### Home and Registration

The welcome interface introduces the application, while the registration interface enables new users to create accounts.

<p align="center">
  <img src="./screenshots/FindIt_Home.png" width="300" alt="Home Page">
  <img src="./screenshots/FindIt_SignUp.png" width="300" alt="User Registration">
</p>

### Community Feed

A centralized interface for exploring lost and found reports and interacting with community members.

<p align="center">
  <img src="./screenshots/FindIt_Community.png" width="300" alt="Community Feed">
</p>

### Create and Edit Posts

Interfaces for publishing new lost and found reports and updating previously created posts.

<p align="center">
  <img src="./screenshots/FindIt_CreatePost.png" width="300" alt="Create Post">
  <img src="./screenshots/FindIt_EditPost.png" width="300" alt="Edit Post">
</p>

### User Profile

Personal account interface for accessing and managing user profile information.

<p align="center">
  <img src="./screenshots/FindIt_Profile.png" width="300" alt="User Profile">
</p>

### Multilingual Interfaces

Localized welcome interfaces supporting Sinhala and Tamil to improve accessibility for Sri Lankan users.

<p align="center">
  <img src="./screenshots/FindIt_Home_Sinhala.png" width="300" alt="Sinhala Interface">
  <img src="./screenshots/FindIt_Home_Tamil.png" width="300" alt="Tamil Interface">
</p>

## Project Structure

```text
FindIt_Lost_Found_Community_App/
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── auth.js
│   │   ├── lostFound.js
│   │   ├── server.js
│   │   └── store.js
│   ├── test/
│   ├── .env.example
│   └── package.json
│
├── mobile/
│   ├── src/
│   │   ├── lostFound/
│   │   ├── api.ts
│   │   ├── Artwork.tsx
│   │   ├── i18n.ts
│   │   └── theme.ts
│   ├── App.tsx
│   ├── index.ts
│   ├── app.json
│   ├── app.config.js
│   ├── .env.example
│   └── package.json
│
├── scripts/
├── screenshots/
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── README.md
```

## Database Design

The application uses MongoDB Atlas for persistent data storage.

### Database Collections

| Collection | Purpose |
|---|---|
| `users` | User accounts, profile information, and authentication data |
| `sessions` | Hashed session tokens and expiration information |
| `lostFoundPosts` | Item reports, image references, comments, and likes |

### Database Relationships

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : has
    USERS ||--o{ LOST_FOUND_POSTS : creates

    USERS {
        ObjectId _id PK
        string name
        string email
        string passwordHash
        string language
    }

    SESSIONS {
        ObjectId _id PK
        string userId FK
        string tokenHash
        datetime expiresAt
    }

    LOST_FOUND_POSTS {
        ObjectId _id PK
        string userId FK
        string type
        string item
        string description
        string routeTime
        string image
        array comments
        number likes
        array likedBy
        datetime createdAt
        datetime updatedAt
    }
```

Comments and likes are embedded within the lost and found post documents.

## Security Features

- Password hashing.
- Hashed session tokens.
- Session expiration management.
- Protected API operations.
- Post ownership verification.
- Request validation using Zod.
- API rate limiting.
- HTTP security headers using Helmet.
- Cross-Origin Resource Sharing configuration.
- Image file type and size validation.
- Environment-based credential management.

## Installation and Setup

### Prerequisites

- Node.js
- pnpm 11.25.0
- Git
- MongoDB Atlas account
- Expo-compatible development environment

### 1. Clone the Repository

```bash
git clone https://github.com/NipuniPrabodhya/FindIt_Lost_Found_Community_App.git
cd FindIt_Lost_Found_Community_App
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure the Backend

Create a `.env` file inside the `backend` directory using `backend/.env.example` as a reference.

Configure the MongoDB connection string, database name, and other required environment variables.

Set the database name to:

```env
MONGODB_DB=FindIt
```

Configure MongoDB Atlas database access and network permissions as required.

Never commit actual environment files or sensitive credentials to version control.

### 4. Configure the Mobile Application

Refer to `mobile/.env.example` to configure the backend API URL when required.

For physical mobile devices, use the accessible local network address of the computer running the backend instead of localhost.

### 5. Start the Backend

```bash
pnpm api
```

Expected output:

```text
FindIt API listening on port 4000
MongoDB connected.
```

### 6. Start the Web Application

Open a separate terminal from the project root.

```bash
pnpm web
```

Open the localhost URL displayed by Expo.

### 7. Run the Mobile Application

```bash
pnpm mobile
```

Follow the Expo instructions to launch the application in a compatible mobile development environment.

### Run Both Services

```bash
pnpm dev
```

## Available Commands

| Command | Description |
|---|---|
| `pnpm install` | Install workspace dependencies |
| `pnpm dev` | Start backend and web frontend |
| `pnpm api` | Start backend API |
| `pnpm web` | Start Expo web application |
| `pnpm mobile` | Start mobile development server |
| `pnpm test` | Run backend automated tests |
| `pnpm typecheck` | Perform TypeScript validation |

## Testing and Validation

The project provides automated backend testing and TypeScript validation commands.

```bash
pnpm test
pnpm typecheck
```

Functional validation areas include:

- User registration and authentication.
- Session persistence.
- Guest community access.
- Lost and found item reporting.
- Image uploads.
- Post editing and deletion.
- Community likes and comments.
- Mobile and web interface responsiveness.
- Multilingual welcome interfaces.

## Learning Outcomes

- Cross-platform mobile application development.
- Full-stack software development.
- React Native and Expo development.
- TypeScript-based application development.
- RESTful API design and integration.
- MongoDB database design and management.
- Authentication and session management.
- Image upload and file handling.
- Multilingual user interface development.
- API security and input validation.
- Git-based version control.

## Future Enhancements

- AI-powered lost and found item matching.
- Image similarity detection.
- Advanced search and filtering.
- Location-based item discovery.
- Real-time push notifications.
- Private messaging between users.
- Resolved item status management.
- Community moderation and reporting.
- Cloud-based image storage.
- Full multilingual support across all screens.
- Production deployment and mobile app distribution.

## Developer

Nipuni Prabodhya

Software Engineering | Full-Stack Development | Mobile Application Development

[GitHub Profile](https://github.com/NipuniPrabodhya)

---

FindIt - Lost & Found Community App

Find. Connect. Recover.
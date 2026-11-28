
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

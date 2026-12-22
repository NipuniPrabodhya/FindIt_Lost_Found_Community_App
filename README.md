# FindIt – Lost & Found Community App

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white)

**Find. Connect. Recover.**

FindIt is a full-stack, cross-platform community application that helps people report missing belongings, publish found-item reports and collaborate to reunite possessions with their owners. Built with React Native, Expo and a MongoDB-backed REST API, it supports mobile and web experiences with localized entry screens for Sri Lankan users.

## Project Overview

FindIt brings lost and found reports into a shared community feed, reducing reliance on scattered announcements. Its objectives are to simplify item reporting, encourage community participation and provide authenticated account and post management in an accessible interface.

## Key Features

| Module | Functionality |
|---|---|
| Account management | Registration, login, persistent sessions, profile management and sign-out |
| Item reporting | Publish lost or found reports with photos, descriptions and location or time information |
| Post management | View reports and edit or delete owned posts |
| Community engagement | Guest browsing, likes, comments and engagement counts |
| Localization | English, Sinhala and Tamil welcome and authentication screens |
| User experience | Responsive mobile and web layouts, custom illustrations and feedback states |

## Application Screenshots

### Home and Registration

<p align="center">
  <img src="./screenshots/FindIt_Home.png" width="300" alt="FindIt welcome screen">
  <img src="./screenshots/FindIt_SignUp.png" width="300" alt="Account registration screen">
</p>

### Community Feed and Profile

<p align="center">
  <img src="./screenshots/FindIt_Community.png" width="300" alt="Lost and found community feed">
  <img src="./screenshots/FindIt_Profile.png" width="300" alt="User profile screen">
</p>

### Create and Edit Reports

<p align="center">
  <img src="./screenshots/FindIt_CreatePost.png" width="300" alt="Create item report">
  <img src="./screenshots/FindIt_EditPost.png" width="300" alt="Edit item report">
</p>

### Multilingual Welcome Screens

<p align="center">
  <img src="./screenshots/FindIt_Home_Sinhala.png" width="300" alt="Sinhala welcome screen">
  <img src="./screenshots/FindIt_Home_Tamil.png" width="300" alt="Tamil welcome screen">
</p>

## Technology Stack

| Layer | Technologies |
|---|---|
| Client | React Native, Expo, React Native Web, TypeScript |
| Server | Node.js, Express.js, JavaScript |
| Database | MongoDB Atlas, MongoDB Node.js Driver |
| API | REST, token-based sessions |
| Client storage | Expo Secure Store, AsyncStorage |
| Media | Expo Image Picker, Multer, React Native SVG |
| Validation and security | Zod, Helmet, CORS, Express Rate Limit |
| Development | pnpm workspaces, Git, GitHub, Visual Studio Code |

## System Architecture

The application separates the client interface, backend services and persistence layer. The backend also handles uploaded images independently of database records.

```text
┌─────────────────────────────────────┐
│          Presentation Layer         │
│         React Native + Expo         │
│        Mobile / Web Interface       │
└──────────────────┬──────────────────┘
                   │ REST API
                   ▼
┌─────────────────────────────────────┐
│          Application Layer          │
│         Node.js + Express.js        │
│                                     │
│  Authentication and user accounts   │
│  Lost and found report management   │
│  Community engagement               │
│  Validation and image uploads       │
└───────────┬─────────────────┬───────┘
            │                 │
    MongoDB Driver       Image uploads
            │                 │
            ▼                 ▼
┌─────────────────────┐ ┌─────────────┐
│      Data Layer     │ │    Image    │
│    MongoDB Atlas    │ │   Storage   │
│ Users / Sessions /  │ └─────────────┘
│ Lost & Found Posts  │
└─────────────────────┘
```

## Database Design

The documented MongoDB database is named `FindIt`. Comments and likes are embedded in post documents rather than stored as separate collections.

| Collection | Responsibility |
|---|---|
| `users` | Account details and authentication information |
| `sessions` | Session token hashes and expiry data |
| `lostFoundPosts` | Reports, image references and community engagement |

### Entity Relationships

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

## Security and Validation

- Password and session-token hashing, with session expiration.
- Authentication checks and ownership restrictions on protected post operations.
- Request validation, rate limiting, HTTP security headers and CORS configuration.
- Upload restrictions for image type and size.
- Environment-based configuration to keep credentials outside source control.

## Project Structure

```text
FindIt_Lost_Found_Community_App/
├── backend/
│   ├── src/                 # API and persistence services
│   ├── test/                # Backend tests
│   ├── .env.example
│   └── package.json
├── mobile/
│   ├── src/                 # UI, API client and localization
│   │   └── lostFound/       # Community and reporting screens
│   ├── App.tsx
│   ├── index.ts
│   ├── app.json
│   ├── app.config.js
│   ├── .env.example
│   └── package.json
├── screenshots/            # Application previews
├── scripts/
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── README.md
```

## Getting Started

### Prerequisites

Node.js (local development verified with v24.13.0), pnpm 11.25.0, Git, a MongoDB Atlas database and a compatible Expo environment for mobile testing.

### 1. Clone and install

```bash
git clone https://github.com/NipuniPrabodhya/FindIt_Lost_Found_Community_App.git
cd FindIt_Lost_Found_Community_App
pnpm install
```

### 2. Configure the environment

Create `backend/.env` using `backend/.env.example` as a template. Supply your MongoDB connection string and other required settings. The documented database name is:

```env
MONGODB_DB=FindIt
```

Configure the Atlas database user and network access. Refer to `mobile/.env.example` if the client API address needs to be customized. Physical devices must use a reachable backend address rather than localhost.

> Keep actual `.env` files and credentials out of version control.

### 3. Start the backend

```bash
pnpm api
```

Expected startup output:

```text
FindIt API listening on port 4000
MongoDB connected.
```

### 4. Start the client

In a separate terminal, run the web client:

```bash
pnpm web
```

Open the browser URL printed by Expo. For mobile development, run `pnpm mobile` and follow the Expo launch instructions.

## Development Commands

| Command | Purpose |
|---|---|
| `pnpm install` | Install workspace dependencies |
| `pnpm dev` | Start backend and web client together |
| `pnpm api` | Start the API server |
| `pnpm web` | Start the browser client |
| `pnpm mobile` | Start Expo mobile development |
| `pnpm test` | Execute backend tests |
| `pnpm typecheck` | Check TypeScript types |

## Testing and Validation

```bash
pnpm test
pnpm typecheck
```

Recommended functional checks include account creation, session persistence, guest access, image uploads, report creation and editing, ownership restrictions, community interactions and localized entry screens.

## Future Enhancements

- AI-assisted item matching and image similarity search.
- Advanced filters and location-based discovery.
- Push notifications and private messaging.
- Resolved-item tracking and community moderation.
- Cloud image storage and broader localization.
- Production deployment and mobile distribution.

## Developer

**Nipuni Prabodhya** — Full-Stack and Mobile Application Development

[GitHub Profile](https://github.com/NipuniPrabodhya)

---

**FindIt — Find. Connect. Recover.**

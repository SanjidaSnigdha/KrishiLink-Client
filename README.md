# KrishiLink

KrishiLink is a client-side web app for an agricultural marketplace. Farmers list crops for auction, and bidders place bids during a 2-hour bidding window. The highest bidder wins, and the farmer is notified by email.

## Features

- Email/password and Google sign-in (Firebase Authentication)
- One-time role selection at sign-up: **Farmer** or **Bidder**
- Farmers can create, view and delete crops, and re-upload expired crops
- Bidders can browse open crops, place bids and track their bids
- Live countdown timer for every auction, synced with the server clock
- Winner notifications by email and a "My Bids" status overview
- Responsive layout built with Tailwind CSS and DaisyUI

## Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS 4](https://tailwindcss.com/) + [DaisyUI 5](https://daisyui.com/)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [SweetAlert2](https://sweetalert2.github.io/)

## Getting Started

### Prerequisites

- Node.js 20+ and npm (or a compatible package manager)
- A Firebase project with Email/Password and Google sign-in enabled
- The KrishiLink server running (default `http://localhost:3000`)

### Installation

```bash
git clone https://github.com/SanjidaSnigdha/KrishiLink-Client.git
cd KrishiLink-Client
npm install
```

### Environment Variables

Create a `.env` file in the project root based on `.env.example`:

```env
VITE_API_URL=http://localhost:3000
VITE_APIKEY=your_firebase_web_api_key
VITE_AUTHDOMAIN=your_firebase_auth_domain
VITE_PROJECTID=your_firebase_project_id
VITE_STORAGEBUCKET=your_firebase_storage_bucket
VITE_MESSAGINGSENDERID=your_firebase_messaging_sender_id
VITE_APPID=your_firebase_app_id
```

### Run Locally

```bash
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint on the project |

## Routes

| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Home page with the latest crops |
| `/allCrops` | Public | Browse all open crops |
| `/register` | Public | Register or log in |
| `/cropDetails/:id` | Signed in | Crop details and bidding |
| `/myCrops` | Farmer | Crops created by the farmer |
| `/createACrop` | Farmer | Create a new crop listing |
| `/myBids` | Bidder | Bids placed by the bidder |

## Project Structure

```
src/
  api/          API client with Firebase token handling
  assets/       Images used in the app
  components/   UI components
  contexts/     Auth context and provider
  firebase/     Firebase initialization
  hooks/        Reusable hooks (auth, data fetching, clock)
  LayOuts/      Root layout with navbar and footer
  Routes/       Route guards
  main.jsx      App entry and router configuration
```

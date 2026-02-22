# CloudDrop UI (React Frontend)

A premium, production-ready React application for interacting with the FastAPI Login and File Services. This frontend features a modern design (glassmorphism aesthetics), robust token-based authentication context, and seamless file management capabilities.

## Features
- **User Authentication:** Complete Signup, Login, and automatic Login flows via `localStorage` state management and backend verification.
- **File Management:** Fully integrated Dashboard allowing file uploads (via drag 'n drop zones), inline view (presigned URLs/PDFs/images contextually handled by browser), and single-click downloading of user assets.
- **Premium UI/UX:** Responsive layouts utilizing pure CSS implementation for standard design systems (CSS variables, robust animations, glass styling) avoiding heavy external UI dependencies.
- **API Modularity:** Ready-to-go Axios interceptors handling multiple micro-service architectures and gracefully handling `401 Unauthorized` responses.

## Prerequisites
- Node.js (v18+ recommended)
- npm (v9+)
- Python FastAPI Backend (Login Service & File Service) running locally

## Environment Variables

Create a `.env` file in the root of `app-ui/` directory with the following variables mapped to your locally running FastAPI instances:

```env
VITE_LOGIN_API_URL=http://localhost:8000
VITE_FILE_API_URL=http://localhost:8001
VITE_AWS_BUCKET_NAME=your-bucket-name
```
*Note: The frontend delegates AWS Bucket interactions strictly through the File API, but the variable is included for explicit documentation context.*

## Installation

1. Navigate to the `app-ui` project directory:
   ```bash
   cd app-ui
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```

## Running the Application

To start the development server:

```bash
npm run dev
```

Your React application will likely open at `http://localhost:5173`.  
Once opened, you can test the entire workflow:
1. Navigate to `/signup` and create a testing account.
2. The UI will securely authenticate you and redirect you to the main `/` Dashboard.
3. Use the **Upload** area to upload some dummy files into the system (this will utilize your AWS backend configured S3 credentials).
4. Click **View** or **Download** to interact with the file objects securely.

## Built With
- **React 18**
- **Vite** (Next generation frontend tooling)
- **React Router Dom** (declarative routing & route guarding)
- **Axios** (API communication)
- **Lucide React** (modern standardized icon set)

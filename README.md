# Weather App Dashboard

A responsive weather application that provides real-time weather updates and visualizations using a modern tech stack. The project consists of a React-based frontend and a Node.js/Express backend.

## 🚀 Technologies Used

### Frontend (`/weather-dashboard`)
*   **React**: UI Library
*   **Vite**: Build tool for fast development
*   **Leaflet / React-Leaflet**: Interactive maps
*   **CSS/HTML**: Styling and structure

### Backend (`/backend`)
*   **Node.js**: Runtime environment
*   **Express.js**: Web framework
*   **Mongoose**: MongoDB object modeling
*   **Axios**: HTTP client
*   **Cors**: Cross-origin resource sharing
*   **Dotenv**: Environment variable management

## 🛠️ Prerequisites

*   [Node.js](https://nodejs.org/) (v14 or higher recommended)
*   [MongoDB](https://www.mongodb.com/) (Local or AtlasURI)

## 📦 Installation & Setup

Clone the repository:
```bash
git clone https://github.com/areebailyas4321-lab/Weather_app_dashboard.git
cd Weather_app_dashboard
```

### 1. Backend Setup

Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

**Environment Variables:**
Ensure you have a `.env` file in the `backend` directory with valid configurations (e.g., `PORT`, `MONGO_URI`, `WEATHER_API_KEY`).

Start the server:
```bash
# For development (uses nodemon)
npm run dev

# For production
npm start
```
The backend server usually runs on `http://localhost:5000` (or the port defined in your `.env`).

### 2. Frontend Setup

Open a new terminal, navigate to the frontend directory, and install dependencies:
```bash
cd weather-dashboard
npm install
```

Start the development server:
```bash
npm run dev
```
The application will be available at the URL shown in the terminal (typically `http://localhost:5173`).

## 📂 Project Structure

```
Weather_app_dashboard/
├── backend/                # Node.js/Express Backend
│   ├── src/
│   ├── .env
│   ├── package.json
│   └── ...
├── weather-dashboard/      # React Frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
└── README.md
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

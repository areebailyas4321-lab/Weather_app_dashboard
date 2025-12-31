import { AppProvider } from './context/AppContext';
import WeatherDashboard from './components/WeatherDashboard';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <AppProvider>
      <Navbar />
      <div className="app">
        <WeatherDashboard />
      </div>
    </AppProvider>
  );
}

export default App;

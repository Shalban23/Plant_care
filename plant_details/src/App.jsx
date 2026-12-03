import './App.css';
import Dashboard from './components/Dashboard';
import LoginPage from './components/LoginPage';
import { PlantProvider } from './context/PlantContext';
import { usePlants } from './context/plantContextRef';

function AppContent() {
  const { isAuthenticated } = usePlants();
  return isAuthenticated ? <Dashboard /> : <LoginPage />;
}

function App() {
  return (
    <PlantProvider>
      <AppContent />
    </PlantProvider>
  );
}

export default App;

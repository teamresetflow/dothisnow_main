import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Dashboard from './Dashboard';

function App() {
  return (
    <Router>
      <Dashboard />
      <Toaster position="top-right" />
    </Router>
  );
}

export default App;

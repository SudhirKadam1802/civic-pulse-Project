import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
// Import from our new utility file instead of reinitializing
import './lib/supabase';
createRoot(document.getElementById("root")).render(<App />);

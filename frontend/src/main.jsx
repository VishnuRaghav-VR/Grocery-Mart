
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/variables.css';
import "./index.css";
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom'
import { CartProvider } from './contexts/CartContext.jsx';


// Mount routing and shared cart state around the application.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/Grocery-Mart">
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>
);

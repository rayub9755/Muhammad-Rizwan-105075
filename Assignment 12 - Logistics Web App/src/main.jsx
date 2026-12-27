import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ShipmentProvider } from './context/ShipmentContext'
import App from './App'
import './index.css'
createRoot(document.getElementById('root')).render(
  <BrowserRouter><AuthProvider><ShipmentProvider><App /></ShipmentProvider></AuthProvider></BrowserRouter>)

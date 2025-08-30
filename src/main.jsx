import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'  // This line is crucial
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
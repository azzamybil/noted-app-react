import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// mencari <div> dengan id 'root' di HTML
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
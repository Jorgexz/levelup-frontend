import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';

import { CarritoProvider } from './components/CarritoContext.jsx';
import { AuthProvider } from './components/AuthContext.jsx';

import App from './App.jsx';
import Home from './components/Home.jsx';
import Login from './components/Login.jsx';
import Catalog from './components/Catalog.jsx';
import Contact from './components/Contact.jsx';
import AdminPanel from './components/AdminPanel.jsx';
import Register from './components/Register.jsx';
import About from './components/About.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "catalog", element: <Catalog /> },
      { path: "contact", element: <Contact /> },
      { path: "admin", element: <AdminPanel /> },
      { path: "registro", element: <Register /> },
      { path: "about", element: <About /> }, 
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <CarritoProvider>
        <RouterProvider router={router} />
      </CarritoProvider>
    </AuthProvider>
  </React.StrictMode>
);
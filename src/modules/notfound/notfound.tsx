import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import NotFoundImg from "../../assets/images/notfound.png";

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      textAlign: 'center',
      backgroundColor: '#f8f9fa',
      color: '#333',
      padding: '0 20px'
    }}>
      <img src={NotFoundImg} alt='Page Not Found' style={{ maxWidth: '300px', marginBottom: '20px' }} />
      <h1 style={{ fontSize: '2rem', marginBottom: '10px' }}>Oops! Page Not Found</h1>
      <p style={{ fontSize: '1rem', marginBottom: '20px', maxWidth: '400px' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link to="/" style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px', // space between icon and text
        padding: '10px 20px',
        backgroundColor: '#0070f3',
        color: '#fff',
        borderRadius: '5px',
        textDecoration: 'none',
      }}>
        <Home size={20} /> {/* lucide-react icon size */}
        Go Back Home
      </Link>
    </div>
  );
}

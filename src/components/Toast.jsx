import { useEffect, useState } from 'react';
import { FaCheckCircle, FaTimes } from 'react-icons/fa';

const Toast = ({ message, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Wait for fade out animation
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div 
      className={`toast show ${isVisible ? 'fade-in' : 'fade-out'}`} 
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        minWidth: '250px',
        backgroundColor: '#1a1a1a',
        color: 'white',
        borderRadius: '4px',
        padding: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        borderLeft: '4px solid #d70913',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.3s ease-in-out'
      }}
    >
      <FaCheckCircle style={{ color: '#28a745', fontSize: '1.5rem', flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: '500' }}>Success</div>
        <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>{message}</div>
      </div>
      <button 
        onClick={() => {
          setIsVisible(false);
          onClose();
        }}
        style={{
          background: 'none',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          opacity: 0.6,
          transition: 'opacity 0.2s',
          padding: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
        onMouseOut={(e) => e.currentTarget.style.opacity = '0.6'}
      >
        <FaTimes />
      </button>
    </div>
  );
};

export default Toast;
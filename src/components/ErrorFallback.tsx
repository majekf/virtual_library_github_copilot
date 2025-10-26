import React from 'react';

interface ErrorFallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

const ErrorFallback: React.FC<ErrorFallbackProps> = ({ error, resetErrorBoundary }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      padding: '20px',
      textAlign: 'center',
      background: '#1a1a1a',
      color: '#ffffff'
    }}>
      <h2 style={{ marginBottom: '20px' }}>Something went wrong</h2>
      <p style={{ marginBottom: '20px', color: '#888', maxWidth: '600px' }}>
        There was an error loading the Virtual Library. This might be due to browser compatibility 
        or WebGL support issues.
      </p>
      <details style={{ marginBottom: '20px', maxWidth: '600px' }}>
        <summary style={{ cursor: 'pointer', marginBottom: '10px' }}>
          Error Details
        </summary>
        <pre style={{ 
          background: '#2a2a2a', 
          padding: '10px', 
          borderRadius: '6px',
          fontSize: '12px',
          overflow: 'auto',
          textAlign: 'left'
        }}>
          {error.message}
        </pre>
      </details>
      <button 
        onClick={resetErrorBoundary}
        style={{
          background: '#4a9eff',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '14px'
        }}
      >
        Try Again
      </button>
      <p style={{ marginTop: '20px', fontSize: '12px', color: '#666' }}>
        If the problem persists, please ensure your browser supports WebGL and hardware acceleration is enabled.
      </p>
    </div>
  );
};

export default ErrorFallback;
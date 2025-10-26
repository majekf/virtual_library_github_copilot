import React, { useState } from 'react';

const KeyboardHelpModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts = [
    { key: 'Arrow Keys', description: 'Navigate between books' },
    { key: 'Enter / Space', description: 'Open selected book details' },
    { key: 'Escape', description: 'Clear selection or close dialogs' },
    { key: 'Home', description: 'Select first book' },
    { key: 'End', description: 'Select last book' },
    { key: '1-9', description: 'Select book by number' },
    { key: 'A', description: 'Add new book' },
    { key: 'S', description: 'Open settings' },
    { key: '/', description: 'Focus search bar' },
    { key: '?', description: 'Show keyboard shortcuts' },
    { key: 'Tab', description: 'Navigate form fields in dialogs' }
  ];

  if (!isOpen) {
    return (
      <button
        className="hud-button"
        onClick={() => setIsOpen(true)}
        aria-label="Show keyboard shortcuts"
        title="Keyboard shortcuts (?)"
      >
        ⌨️ Help
      </button>
    );
  }

  return (
    <div className="modal-overlay ui-element">
      <div className="modal" style={{ maxWidth: '500px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>Keyboard Shortcuts</h2>
          <button 
            onClick={() => setIsOpen(false)}
            style={{ 
              background: 'none', 
              border: 'none', 
              color: '#888', 
              cursor: 'pointer',
              fontSize: '20px'
            }}
            aria-label="Close help"
          >
            ✕
          </button>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <p style={{ color: '#ccc', marginBottom: '15px' }}>
            Use these keyboard shortcuts to navigate your virtual library efficiently:
          </p>
          
          <div style={{ display: 'grid', gap: '10px' }}>
            {shortcuts.map((shortcut, index) => (
              <div 
                key={index}
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  background: '#1a1a1a',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              >
                <kbd style={{ 
                  background: '#333', 
                  padding: '2px 6px', 
                  borderRadius: '3px',
                  fontFamily: 'monospace',
                  fontSize: '12px'
                }}>
                  {shortcut.key}
                </kbd>
                <span style={{ color: '#ccc' }}>
                  {shortcut.description}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ 
          padding: '15px',
          background: '#1a1a1a',
          borderRadius: '6px',
          marginBottom: '20px'
        }}>
          <h4 style={{ marginBottom: '10px', color: '#4a9eff' }}>Accessibility Features</h4>
          <ul style={{ color: '#ccc', fontSize: '13px', lineHeight: '1.5' }}>
            <li>Screen reader compatible with ARIA labels</li>
            <li>High contrast focus indicators</li>
            <li>Keyboard-only navigation support</li>
            <li>Proper semantic markup for all interactive elements</li>
            <li>Live regions for dynamic content announcements</li>
          </ul>
        </div>

        <div className="button-group">
          <button 
            className="button"
            onClick={() => setIsOpen(false)}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default KeyboardHelpModal;
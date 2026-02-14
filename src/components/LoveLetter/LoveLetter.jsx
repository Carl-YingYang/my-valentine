import React, { useState } from 'react';
import './LoveLetter.css';
import profilePhoto from '../../assets/julyena.jpg';

const LoveLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`love-letter-wrapper ${isOpen ? 'is-open-layer' : ''}`}>
      <div 
        className={`envelope-realistic ${isOpen ? 'open' : ''}`}
        onClick={handleToggle}
        role="button"
        tabIndex={0}
        onKeyPress={(e) => e.key === 'Enter' && handleToggle()}
        aria-label="Open love letter"
      >
        {/* Envelope Base */}
        <div className="envelope-base">
          {/* Back of envelope */}
          <div className="envelope-back"></div>
          
          {/* Letter Paper */}
          <div className="letter-paper">
            <div className="letter-lines"></div>
            <div className="letter-paper-content">
              {/* Profile Picture */}
              <div className="profile-picture-container">
                <div className="profile-picture-border">
                  <img 
                    src={profilePhoto} 
                    alt="Julianne Alexa Fernandez" 
                    className="profile-picture"
                  />
                </div>
              </div>
              
              {/* Name */}
              <h3 className="recipient-name">Julianne Alexa Fernandez</h3>
              
              {/* Divider */}
              <div className="letter-divider">
                <span className="divider-heart">♥</span>
              </div>
              
              {/* Message */}
              <p className="letter-message">happy valentines<br/>sayo boii!</p>
              
              <div className="letter-decoration">✨</div>
            </div>
          </div>
          
          {/* Top Flap (opens) */}
          <div className="envelope-flap-top"></div>
          
          {/* Front Left Flap */}
          <div className="envelope-flap-left"></div>
          
          {/* Front Right Flap */}
          <div className="envelope-flap-right"></div>
          
          {/* Bottom Flap */}
          <div className="envelope-flap-bottom"></div>
          
          {/* Wax Seal */}
          <div className="wax-seal">
            <div className="wax-seal-heart">♥</div>
            <div className="wax-texture"></div>
          </div>
        </div>
        
        {/* Interaction Hint */}
        {!isOpen && (
          <div className="envelope-hint-realistic">
            <span>Click to open 💌</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoveLetter;
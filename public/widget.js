/**
 * Utsab.co AI Chatbot - Standalone Widget
 * Embed this chatbot on any website
 * 
 * Usage:
 * <script src="https://your-domain.vercel.app/widget.js"></script>
 * <script>
 *   UtsabChat.init({
 *     apiUrl: 'https://your-domain.vercel.app'
 *   });
 * </script>
 */

(function() {
  'use strict';
  
  const UtsabChat = {
    config: {
      apiUrl: window.location.origin,
      position: 'bottom-right',
      primaryColor: '#667eea',
      buttonSize: 60
    },
    
    isOpen: false,
    
    init: function(options) {
      if (this.initialized) {
        console.warn('Utsab Chat already initialized');
        return;
      }
      
      this.config = { ...this.config, ...options };
      this.injectStyles();
      this.createWidget();
      this.initialized = true;
      console.log('Utsab Chat initialized successfully');
    },
    
    injectStyles: function() {
      const style = document.createElement('style');
      style.id = 'utsab-chat-styles';
      style.textContent = `
        .utsab-chat-button {
          position: fixed;
          bottom: 20px;
          ${this.config.position.includes('right') ? 'right: 20px;' : 'left: 20px;'}
          width: ${this.config.buttonSize}px;
          height: ${this.config.buttonSize}px;
          border-radius: 50%;
          background: linear-gradient(135deg, ${this.config.primaryColor} 0%, #764ba2 100%);
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          z-index: 9999;
          transition: transform 0.2s, box-shadow 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .utsab-chat-button:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 16px rgba(0,0,0,0.4);
        }
        
        .utsab-chat-button:active {
          transform: scale(0.95);
        }
        
        .utsab-chat-iframe {
          position: fixed;
          bottom: ${this.config.buttonSize + 30}px;
          ${this.config.position.includes('right') ? 'right: 20px;' : 'left: 20px;'}
          width: 400px;
          height: 600px;
          max-width: calc(100vw - 40px);
          max-height: calc(100vh - ${this.config.buttonSize + 50}px);
          border: none;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
          z-index: 9998;
          opacity: 0;
          visibility: hidden;
          transform: translateY(20px);
          transition: opacity 0.3s, transform 0.3s, visibility 0.3s;
        }
        
        .utsab-chat-iframe.open {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }
        
        @media (max-width: 480px) {
          .utsab-chat-iframe {
            width: calc(100vw - 40px);
            height: calc(100vh - ${this.config.buttonSize + 50}px);
          }
        }
      `;
      document.head.appendChild(style);
    },
    
    createWidget: function() {
      // Create button
      const button = document.createElement('button');
      button.className = 'utsab-chat-button';
      button.innerHTML = '💬';
      button.setAttribute('aria-label', 'Open chat');
      button.setAttribute('aria-expanded', 'false');
      
      // Create iframe
      const iframe = document.createElement('iframe');
      iframe.className = 'utsab-chat-iframe';
      iframe.setAttribute('title', 'Utsab Chat Widget');
      iframe.setAttribute('allow', 'clipboard-write');
      
      // Set iframe source to /chat page
      const chatUrl = this.config.apiUrl.replace(/\/$/, '') + '/chat';
      iframe.src = chatUrl;
      
      // Button click handler
      button.addEventListener('click', () => {
        this.isOpen = !this.isOpen;
        iframe.classList.toggle('open');
        button.innerHTML = this.isOpen ? '✕' : '💬';
        button.setAttribute('aria-expanded', this.isOpen.toString());
        button.setAttribute('aria-label', this.isOpen ? 'Close chat' : 'Open chat');
      });
      
      // Append to body
      document.body.appendChild(button);
      document.body.appendChild(iframe);
      
      // Listen for messages from iframe (optional - for advanced features)
      window.addEventListener('message', (event) => {
        if (event.origin !== this.config.apiUrl) return;
        
        // Handle messages from chat iframe
        if (event.data && event.data.type === 'utsab-chat') {
          console.log('Message from Utsab Chat:', event.data);
        }
      });
    },
    
    toggle: function() {
      const button = document.querySelector('.utsab-chat-button');
      if (button) button.click();
    },
    
    open: function() {
      if (!this.isOpen) this.toggle();
    },
    
    close: function() {
      if (this.isOpen) this.toggle();
    }
  };
  
  // Expose to global scope
  window.UtsabChat = UtsabChat;
  
  // Auto-initialize if data attribute is present
  if (document.currentScript && document.currentScript.hasAttribute('data-auto-init')) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => UtsabChat.init());
    } else {
      UtsabChat.init();
    }
  }
})();

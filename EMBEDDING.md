# Embedding Utsab.co AI Chatbot on Your Website

This chatbot can be embedded on any website using multiple methods. Choose the one that best fits your needs.

---

## Method 1: JavaScript Widget (Recommended)

The easiest and most flexible way to embed the chatbot.

### Installation

Add these two script tags to your HTML, just before the closing `</body>` tag:

```html
<!-- Load the Utsab Chat widget -->
<script src="https://your-chatbot-domain.vercel.app/widget.js"></script>

<!-- Initialize the widget -->
<script>
  UtsabChat.init({
    apiUrl: 'https://your-chatbot-domain.vercel.app'
  });
</script>
```

### Auto-Initialize

For even simpler setup, use the `data-auto-init` attribute:

```html
<script src="https://your-chatbot-domain.vercel.app/widget.js" data-auto-init></script>
```

### Customization Options

```javascript
UtsabChat.init({
  apiUrl: 'https://your-chatbot-domain.vercel.app',
  position: 'bottom-right', // or 'bottom-left'
  primaryColor: '#667eea',  // Button color
  buttonSize: 60            // Button size in pixels
});
```

### Programmatic Control

Control the widget via JavaScript:

```javascript
// Open the chat
UtsabChat.open();

// Close the chat
UtsabChat.close();

// Toggle the chat
UtsabChat.toggle();
```

---

## Method 2: Simple iFrame

Embed the chat as a fixed iframe in the corner of your page.

```html
<iframe 
  src="https://your-chatbot-domain.vercel.app/chat" 
  title="Utsab Chat"
  style="position: fixed; bottom: 20px; right: 20px; width: 400px; height: 600px; border: none; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.3); z-index: 9999;">
</iframe>
```

### Responsive iFrame

For mobile-friendly embedding:

```html
<iframe 
  src="https://your-chatbot-domain.vercel.app/chat" 
  title="Utsab Chat"
  style="position: fixed; bottom: 20px; right: 20px; width: 400px; height: 600px; max-width: calc(100vw - 40px); max-height: calc(100vh - 40px); border: none; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.3); z-index: 9999;">
</iframe>
```

---

## Method 3: Full Page Embed

Direct users to the full-page chat experience:

```html
<a href="https://your-chatbot-domain.vercel.app/chat" target="_blank">
  Open Live Chat
</a>
```

Or embed it in a specific section of your page:

```html
<div style="width: 100%; max-width: 1200px; margin: 0 auto;">
  <iframe 
    src="https://your-chatbot-domain.vercel.app/chat" 
    title="Utsab Chat"
    style="width: 100%; height: 700px; border: 1px solid #e2e8f0; border-radius: 8px;">
  </iframe>
</div>
```

---

## Method 4: WordPress

### Using a Plugin

1. Install "Simple Custom CSS and JS" or "Insert Headers and Footers" plugin
2. Add the JavaScript widget code to footer
3. Save and publish

### Direct Theme Edit

1. Go to Appearance → Theme Editor
2. Edit `footer.php`
3. Add the widget script before `</body>`
4. Save changes

```php
<!-- Utsab Chat Widget -->
<script src="https://your-chatbot-domain.vercel.app/widget.js" data-auto-init></script>
<?php wp_footer(); ?>
</body>
</html>
```

---

## Method 5: React/Next.js

Install as a component:

```jsx
'use client'; // For Next.js 13+ App Router

import { useEffect } from 'react';

export default function UtsabChatWidget() {
  useEffect(() => {
    // Load widget script
    const script = document.createElement('script');
    script.src = 'https://your-chatbot-domain.vercel.app/widget.js';
    script.async = true;
    
    script.onload = () => {
      if (window.UtsabChat) {
        window.UtsabChat.init({
          apiUrl: 'https://your-chatbot-domain.vercel.app'
        });
      }
    };
    
    document.body.appendChild(script);
    
    return () => {
      // Cleanup
      document.body.removeChild(script);
    };
  }, []);
  
  return null;
}
```

Then add to your layout:

```jsx
import UtsabChatWidget from './components/UtsabChatWidget';

export default function Layout({ children }) {
  return (
    <html>
      <body>
        {children}
        <UtsabChatWidget />
      </body>
    </html>
  );
}
```

---

## Security & CORS

The chatbot API is configured with CORS headers to allow cross-origin requests. This means it will work on any domain.

**Note:** For production use, consider restricting CORS to specific domains by modifying the `Access-Control-Allow-Origin` header in `app/api/chat/route.ts`.

---

## White-Label for Clients

To customize the chatbot for each client:

1. Deploy a separate instance per client
2. Set environment variables for branding:
   - `NEXT_PUBLIC_PRODUCT_NAME` - Client's brand name
   - `BUSINESS_NAME` - Client's business name
   - `CHATBOT_PROMPT` - Use "advanced" for client-specific responses

3. Use their subdomain or custom domain:
   - `chat.clientdomain.com`
   - `support.clientdomain.com`

---

## Testing

Test the widget locally:

1. Replace `your-chatbot-domain.vercel.app` with `http://localhost:3000`
2. Open your website
3. The chat widget should appear in the bottom-right corner

---

## Support

For questions or customization requests:
- **Email:** utsab@gmail.com
- **Business:** Utsab.co

---

## License

© 2026 Utsab.co. All rights reserved.

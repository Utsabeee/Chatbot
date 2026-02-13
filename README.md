# Utsab.co AI Chatbot — Professional AI Customer Support

**Instant answers. 24/7. Ready to embed or white-label.**

A production-ready, sellable AI customer support widget built with Next.js and OpenRouter by Utsab.co. Use it on your own site or offer it to clients as a custom support solution.

**Author:** Utsab  
**Contact:** utsab@gmail.com  
**Business:** Utsab.co

---

## Why this sells

- **Professional UI** — Clean, modern chat with hero section, typing indicator, and “Talk to a human” handoff. No generic chatbot look.
- **White-label ready** — Rebrand in seconds with `NEXT_PUBLIC_PRODUCT_NAME` and optional `BUSINESS_NAME`. No code changes.
- **OpenRouter-powered** — One API key, many models (GPT-4, Claude, etc.). Easy to demo and cheap to run.
- **Pro prompts included** — Basic and advanced system prompts for support: products, pricing, orders, FAQs, escalation. Customize per client.
- **Deploy anywhere** — Next.js runs on Vercel, Netlify, or your own server. Embed as a page or full-screen chat.

---

## Quick start

```bash
npm install
cp .env.local.example .env.local
```

Edit `.env.local` and set:

```
OPENROUTER_API_KEY=sk-or-v1-your-key
```

Get a key at [openrouter.ai/keys](https://openrouter.ai/keys).


```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Make it yours (white-label)

| Variable | Purpose |
|----------|--------|
| `NEXT_PUBLIC_PRODUCT_NAME` | Brand name in the footer (e.g. “Acme Support”). |
| `CHATBOT_PROMPT=advanced` | Use the knowledge-base / business-focused prompt. |
| `BUSINESS_NAME` | Injects your or your client’s business name into the advanced prompt. |
| `OPENROUTER_MODEL` | Switch model (e.g. `anthropic/claude-3.5-sonnet`). |

Example for a client “Sunset Store”:

```
OPENROUTER_API_KEY=sk-or-v1-...
NEXT_PUBLIC_PRODUCT_NAME=Sunset Store
CHATBOT_PROMPT=advanced
BUSINESS_NAME=Sunset Store
```

---

## Features

- **Hero + value prop** — “How can we help?” and short 24/7 support line.
- **Live-style badge** — “Live support” pill with status dot.
- **Typing indicator** — Animated dots while the AI is replying.
- **Human handoff** — “Need a human? Request a callback” link (wire to your contact form or helpdesk).
- **Error handling** — Graceful error and not-found pages, consistent styling.
- **Mobile-friendly** — Responsive layout and touch-friendly input.

---

## Prompts (for you or your clients)

| File | Best for |
|------|----------|
| `prompts/system-prompt-basic.txt` | General support: products, pricing, refunds, delivery, contact. No knowledge base. |
| `prompts/system-prompt-advanced.txt` | Custom chatbot: answer only from your knowledge base, business name, escalation. |

Use the **advanced** prompt when selling to a business: add their FAQ/policies to the system prompt or a RAG layer for “only your content” answers.

---

## Selling this as a product

1. **Demo** — Run it with your OpenRouter key; show the hero, chat, and handoff.
2. **Rebrand** — Set `NEXT_PUBLIC_PRODUCT_NAME` and `BUSINESS_NAME` to the client’s name.
3. **Customize** — Use the advanced prompt and feed their docs/FAQ into the system prompt or a small RAG pipeline.
4. **Deploy** — Deploy to Vercel (or similar), point their domain or subdomain to it, or embed in an iframe.

You can charge for setup, monthly hosting, or per-conversation. The codebase is clean and easy to hand off or extend.

---

## 🚀 Deployment

Deploy your chatbot to production in minutes. See **[DEPLOYMENT.md](DEPLOYMENT.md)** for complete instructions.

### Quick Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to production
vercel --prod
```

Then add your `OPENROUTER_API_KEY` in Vercel Dashboard → Settings → Environment Variables.

**Live in 2 minutes!** Your chatbot will be at: `https://your-project.vercel.app`

### Other Platforms
- **Netlify** - Auto-deploy from GitHub
- **Self-hosted** - VPS with PM2 and Nginx
- **Docker** - Container deployment

Full guides in [DEPLOYMENT.md](DEPLOYMENT.md).

---

## 📦 Embed on Any Website

This chatbot is **fully embeddable** on any website! See **[EMBEDDING.md](EMBEDDING.md)** for complete instructions.

### Method 1: JavaScript Widget (Recommended)

Add to any website:

```html
<script src="https://your-chatbot.vercel.app/widget.js"></script>
<script>
  UtsabChat.init({
    apiUrl: 'https://your-chatbot.vercel.app'
  });
</script>
```

Widget appears as a floating button in the corner - works on **any platform** (WordPress, Shopify, custom sites, etc.).

### Method 2: Simple iFrame

```html
<iframe 
  src="https://your-chatbot.vercel.app/chat" 
  style="position: fixed; bottom: 20px; right: 20px; width: 400px; height: 600px; border: none; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.3);">
</iframe>
```

### For Clients

Deploy separate instances with custom domains:
- `chat.clientdomain.com`
- `support.clientdomain.com`

Complete embedding guides, React integration, and white-label setup in [EMBEDDING.md](EMBEDDING.md).

---

## Tech

- **Next.js 16** (App Router)
- **OpenRouter** (OpenAI-compatible API)
- **TypeScript**
- **CSS** (no UI framework; easy to restyle)
- **CORS enabled** for cross-domain embedding

---

## 📞 Contact

**Author:** Utsab  
**Email:** utsab@gmail.com  
**Business:** Utsab.co

---

## License

© 2026 Utsab.co. All rights reserved. Use and modify for your projects and clients.

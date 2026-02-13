# Deployment Guide - Utsab.co AI Chatbot

Complete guide to deploying your AI chatbot to production.

---

## Quick Deploy (5 Minutes)

### Prerequisites

- [Vercel Account](https://vercel.com) (free)
- [OpenRouter API Key](https://openrouter.ai/keys)
- Git installed locally

### Steps

1. **Push to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/CHATBOT.git
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Deploy"

3. **Add Environment Variable**:
   - In Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add: `OPENROUTER_API_KEY` = `your-api-key-here`
   - Click "Save"

4. **Redeploy**:
   - Go to Deployments tab
   - Click "Redeploy" on the latest deployment

**Done!** Your chatbot is now live at `https://your-project.vercel.app`

---

## Deployment Options

### Option 1: Vercel (Recommended)

**Pros:**
- Automatic SSL/HTTPS
- Global CDN
- Continuous deployment from Git
- Free tier available
- Zero config for Next.js

**Deploy:**

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

#### Environment Variables

Set via CLI:
```bash
vercel env add OPENROUTER_API_KEY
# Paste your key when prompted
# Select: Production, Preview, Development
```

Or via Dashboard:
1. Project → Settings → Environment Variables
2. Add each variable
3. Redeploy

#### Custom Domain

1. Go to Project → Settings → Domains
2. Add your domain (e.g., `chat.utsab.co`)
3. Add DNS records as shown:
   - **A Record**: Point to Vercel's IP
   - **CNAME**: Point to `cname.vercel-dns.com`
4. Wait for DNS propagation (5-60 minutes)

---

### Option 2: Netlify

**Deploy:**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize and deploy
netlify init

# Build settings:
# Build command: npm run build
# Publish directory: .next
```

#### Environment Variables

```bash
netlify env:set OPENROUTER_API_KEY your-key-here
```

Or via Dashboard:
1. Site Settings → Environment Variables
2. Add variables
3. Redeploy

---

### Option 3: Self-Hosted (VPS/Docker)

#### Prerequisites
- Node.js 18+ installed
- Domain with DNS configured
- Nginx or Apache

#### Steps

1. **Clone and Install**:
   ```bash
   git clone https://github.com/yourusername/CHATBOT.git
   cd CHATBOT
   npm install
   ```

2. **Set Environment Variables**:
   ```bash
   cp .env.local.example .env.local
   nano .env.local
   # Add OPENROUTER_API_KEY=your-key
   ```

3. **Build**:
   ```bash
   npm run build
   ```

4. **Start with PM2**:
   ```bash
   npm install -g pm2
   pm2 start npm --name "utsab-chatbot" -- start
   pm2 save
   pm2 startup
   ```

5. **Nginx Reverse Proxy**:
   ```nginx
   server {
       listen 80;
       server_name chat.utsab.co;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **SSL with Let's Encrypt**:
   ```bash
   sudo certbot --nginx -d chat.utsab.co
   ```

---

### Option 4: Docker

**Dockerfile** (create in project root):

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

**docker-compose.yml**:

```yaml
version: '3.8'
services:
  chatbot:
    build: .
    ports:
      - "3000:3000"
    environment:
      - OPENROUTER_API_KEY=${OPENROUTER_API_KEY}
    restart: unless-stopped
```

**Deploy**:
```bash
docker-compose up -d
```

---

## Environment Variables Reference

### Required

| Variable | Description | Example |
|----------|-------------|---------|
| `OPENROUTER_API_KEY` | Your OpenRouter API key | `sk-or-v1-...` |

### Optional

| Variable | Description | Default |
|----------|-------------|---------|
| `OPENROUTER_MODEL` | AI model to use | `openai/gpt-4o-mini` |
| `NEXT_PUBLIC_PRODUCT_NAME` | Brand name shown in UI | `UBOT` |
| `BUSINESS_NAME` | Business name in prompts | - |
| `CHATBOT_PROMPT` | Prompt style: `basic` or `advanced` | `basic` |

---

## Post-Deployment Checklist

- [ ] Test chat functionality at `/chat`
- [ ] Test widget on homepage
- [ ] Verify API responses (check Network tab)
- [ ] Test embedding on external site
- [ ] Set up custom domain (optional)
- [ ] Configure environment variables
- [ ] Enable preview deployments
- [ ] Set up monitoring (Vercel Analytics)
- [ ] Test mobile responsiveness
- [ ] Check CORS configuration

---

## Continuous Deployment

### GitHub Actions (Auto-deploy on push)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID}}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID}}
          vercel-args: '--prod'
```

---

## Monitoring & Analytics

### Vercel Analytics

Enable in Vercel Dashboard:
1. Project → Analytics
2. Enable "Web Analytics"
3. Deploy to activate

### Error Tracking

View errors in:
- Vercel Dashboard → Your Project → Logs
- Real-time function logs
- Build logs

---

## Scaling for Multiple Clients

### Single Deployment (Shared)

One deployment, multiple clients via embedding:
- Each client embeds your widget
- Same API, same costs
- Easiest to maintain

### Multiple Deployments (Isolated)

Separate deployment per client:
- Clone repo per client
- Custom branding per client
- Independent scaling
- Client-specific pricing

**Template for clients:**
```bash
# Deploy for Client A
vercel --name client-a-chatbot
vercel env add BUSINESS_NAME
# Enter: "Client A Inc"

# Deploy for Client B
vercel --name client-b-chatbot
vercel env add BUSINESS_NAME
# Enter: "Client B Corp"
```

---

## Pricing Estimates

### Vercel (Free Tier)
- ✅ 100GB bandwidth/month
- ✅ 100 deployments/day
- ✅ Unlimited API requests
- ✅ Custom domains

### OpenRouter Costs
- GPT-4o Mini: ~$0.15 per 1M input tokens
- Average conversation (20 messages): ~$0.001
- 10,000 conversations/month: ~$10

### Scaling
- 1M requests/month: Free on Vercel
- 100k conversations/month: ~$100 in AI costs

---

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working

- Ensure variables are set in Vercel Dashboard
- Must start with `NEXT_PUBLIC_` for client-side access
- Redeploy after adding variables

### CORS Errors

Check `app/api/chat/route.ts`:
```typescript
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};
```

### Widget Not Loading

1. Check browser console for errors
2. Verify `apiUrl` in `UtsabChat.init()`
3. Ensure `/chat` page is accessible
4. Check CORS configuration

---

## Backup & Recovery

### Backup Strategy

- Code: Stored in GitHub
- Environment variables: Document separately
- Deployments: Vercel keeps history

### Rollback

Via Vercel Dashboard:
1. Go to Deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"

Via CLI:
```bash
vercel rollback
```

---

## Support & Updates

**Automatic Updates:**
- Push to GitHub `main` branch
- Vercel auto-deploys
- Zero downtime

**Manual Updates:**
```bash
git pull origin main
vercel --prod
```

**Need Help?**
- Email: utsab@gmail.com
- Business: Utsab.co

---

## Security Best Practices

1. **Never commit `.env.local`** - Use `.gitignore`
2. **Rotate API keys** regularly
3. **Monitor usage** in OpenRouter dashboard
4. **Set rate limits** if needed
5. **Use HTTPS** only (automatic on Vercel)
6. **Restrict CORS** to specific domains in production

---

## License

© 2026 Utsab.co. All rights reserved.

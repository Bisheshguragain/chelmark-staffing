# Deployment Instructions

## GitHub Repository Setup

Your GitHub repository is ready at: **https://github.com/Bisheshguragain/chelmark-staffing**

### Pushing Code to GitHub

Since the sandbox cannot authenticate with GitHub directly, you have two options:

#### Option 1: Manual Push from Local Machine

1. **Clone the repository**
   ```bash
   git clone https://github.com/Bisheshguragain/chelmark-staffing.git
   cd chelmark-staffing
   ```

2. **Download project files from Manus**
   - Use the checkpoint: `manus-webdev://7e32e38a`
   - Extract all files to the cloned directory

3. **Commit and push**
   ```bash
   git add -A
   git commit -m "Initial commit: Chelmark Staffing recruitment website"
   git push origin main
   ```

#### Option 2: Provide GitHub Personal Access Token

If you provide a GitHub Personal Access Token, I can push the code directly from the sandbox.

**To create a token:**
1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Name: "Chelmark Staffing Deploy"
4. Scope: Select `repo` (Full control of private repositories)
5. Click "Generate token"
6. Copy the token (shown only once!)

---

## Deployment Options

### Option 1: Manus Platform (Recommended) ✅

**Advantages:**
- ✅ Zero configuration required
- ✅ Backend + Frontend deployed together
- ✅ Environment variables auto-configured
- ✅ Custom domain support
- ✅ SSL certificates included
- ✅ One-click deployment

**Steps:**
1. Click the **"Publish"** button in the Manus UI
2. Your site will be live immediately
3. Optional: Configure custom domain in settings

---

### Option 2: Vercel

**Advantages:**
- ✅ Serverless functions support
- ✅ Automatic deployments from GitHub
- ✅ Custom domains
- ✅ SSL certificates

**Steps:**

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd chelmark-staffing
   vercel
   ```

4. **Configure Environment Variables** in Vercel Dashboard:
   - `DATABASE_URL` - PostgreSQL connection string
   - `JWT_SECRET` - Random secret key
   - `VITE_APP_TITLE` - Chelmark Staffing Ltd
   - `VITE_APP_ID` - chelmark-staffing

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

---

### Option 3: Self-Hosted (VPS/Cloud Server)

**Requirements:**
- Ubuntu 22.04+ server
- Node.js 22.x
- PostgreSQL database
- Nginx (reverse proxy)
- PM2 (process manager)

**Steps:**

1. **Install dependencies**
   ```bash
   # Install Node.js 22
   curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install pnpm
   npm install -g pnpm
   
   # Install PM2
   npm install -g pm2
   ```

2. **Clone and setup**
   ```bash
   git clone https://github.com/Bisheshguragain/chelmark-staffing.git
   cd chelmark-staffing
   pnpm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your values
   nano .env
   ```

4. **Build application**
   ```bash
   pnpm build
   ```

5. **Start with PM2**
   ```bash
   pm2 start server/_core/index.ts --name chelmark-staffing
   pm2 save
   pm2 startup
   ```

6. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name chelmark.co.uk www.chelmark.co.uk;
       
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

7. **Enable SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d chelmark.co.uk -d www.chelmark.co.uk
   ```

---

## ⚠️ NOT Supported: Netlify

**Netlify CANNOT be used** for this project because:
- ❌ No backend server support
- ❌ Cannot run Node.js Express server
- ❌ EmailJS integration requires backend
- ❌ tRPC API requires server-side execution

---

## Post-Deployment Checklist

After deploying, verify:

- [ ] Homepage loads correctly
- [ ] All 15 job listings display
- [ ] Job detail pages work
- [ ] Contact form sends emails
- [ ] Job application form works
- [ ] CV uploads and emails to info@chelmark.co.uk
- [ ] EmailJS template shows candidate details correctly
- [ ] CAPTCHA protection works
- [ ] All sector pages load
- [ ] Mobile responsive design works

---

## EmailJS Configuration

**Critical**: Ensure your EmailJS template is configured correctly:

1. Login to [EmailJS Dashboard](https://dashboard.emailjs.com/)
2. Go to Email Templates
3. Edit template `template_wdm7m4l`
4. **Subject**: `{{subject}}`
5. **Content**: `{{message}}` (ONLY this variable, nothing else)
6. Save template

This ensures the recruitment team receives complete candidate details.

---

## Support

For deployment issues:
- **Email**: info@chelmark.co.uk
- **Phone**: 0121 269 0130

---

**Recommended**: Use Manus Platform for fastest, easiest deployment with zero configuration.

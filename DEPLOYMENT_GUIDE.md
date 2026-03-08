# DocuFlow PDF Editor — Deployment Guide

## What You Have

A complete React + Vite project ready to deploy. The folder structure:

```
docuflow-app/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── netlify.toml
├── .gitignore
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    └── App.jsx
```

---

## Step 1: Test Locally

On your computer, open a terminal in the `docuflow-app` folder:

```bash
npm install
npm run dev
```

This starts the app at `http://localhost:3000`. Verify everything works.

Build the production version:

```bash
npm run build
npm run preview
```

This generates the `dist/` folder — your deployable files.

---

## Step 2: Push to GitHub

```bash
cd docuflow-app
git init
git add .
git commit -m "Initial commit - DocuFlow PDF Editor"
```

Create a new repo on GitHub (https://github.com/new), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/docuflow-app.git
git branch -M main
git push -u origin main
```

---

## Step 3: Choose a Hosting Platform

### Option A: Vercel (Recommended — Easiest)

**Why:** Free tier, automatic deploys, global CDN, custom domains included.

1. Go to https://vercel.com and sign up with your GitHub account
2. Click "Add New Project"
3. Import your `docuflow-app` repository
4. Vercel auto-detects Vite — just click "Deploy"
5. Your site goes live at `docuflow-app.vercel.app` in about 60 seconds

**Add your custom domain:**

1. In Vercel dashboard → your project → Settings → Domains
2. Type your domain (e.g., `docuflow.com`) and click Add
3. Vercel shows you DNS records to set up
4. Go to your domain registrar and add the records (see Step 4)
5. SSL certificate is generated automatically

---

### Option B: Netlify (Also Excellent)

**Why:** Free tier, form handling, serverless functions built-in.

1. Go to https://netlify.com and sign up with GitHub
2. Click "Add new site" → "Import an existing project"
3. Select your GitHub repo
4. Build settings are auto-configured via `netlify.toml`
5. Click "Deploy site"
6. Your site goes live at `random-name.netlify.app`

**Add your custom domain:**

1. In Netlify dashboard → Domain management → Add custom domain
2. Enter your domain name
3. Follow DNS configuration instructions
4. SSL auto-configured

---

### Option C: Cloudflare Pages (Best Performance)

**Why:** Fastest global CDN, generous free tier, DDoS protection.

1. Go to https://pages.cloudflare.com
2. Connect your GitHub account
3. Select the repository
4. Set build command: `npm run build`
5. Set output directory: `dist`
6. Deploy

**Add your custom domain:**

1. Go to your Cloudflare Pages project → Custom domains
2. Add your domain
3. If domain is already on Cloudflare DNS, it connects automatically
4. Otherwise, update nameservers at your registrar

---

### Option D: Traditional VPS (Full Control)

For a VPS (DigitalOcean, Linode, AWS EC2, Hetzner):

```bash
# On your server
sudo apt update
sudo apt install nginx nodejs npm

# Clone and build
git clone https://github.com/YOUR_USERNAME/docuflow-app.git
cd docuflow-app
npm install
npm run build

# Copy to nginx
sudo cp -r dist/* /var/www/html/

# Nginx config
sudo nano /etc/nginx/sites-available/docuflow
```

Nginx configuration:

```nginx
server {
    listen 80;
    server_name docuflow.com www.docuflow.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/docuflow /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

Add SSL with Let's Encrypt:

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d docuflow.com -d www.docuflow.com
```

---

## Step 4: Buy and Connect a Domain

### Where to Buy a Domain

| Registrar     | Price Range   | Notes                          |
|---------------|---------------|--------------------------------|
| Namecheap     | $8-12/year    | Good prices, free WhoisGuard   |
| Cloudflare    | At-cost       | Cheapest, no markup            |
| Google Domains| $12/year      | Clean interface, free privacy   |
| GoDaddy       | $10-15/year   | Largest but upsells a lot      |
| Porkbun       | $8-10/year    | Affordable, good support       |

### DNS Setup (Same for All Platforms)

After buying your domain, you need to point it to your hosting.

**For Vercel:**
```
Type: A      Name: @    Value: 76.76.21.21
Type: CNAME  Name: www  Value: cname.vercel-dns.com
```

**For Netlify:**
```
Type: A      Name: @    Value: 75.2.60.5
Type: CNAME  Name: www  Value: your-site.netlify.app
```

**For Cloudflare Pages:**
If your domain is on Cloudflare DNS, it auto-connects. Otherwise:
```
Type: CNAME  Name: @    Value: your-project.pages.dev
Type: CNAME  Name: www  Value: your-project.pages.dev
```

**For VPS:**
```
Type: A      Name: @    Value: YOUR_SERVER_IP
Type: A      Name: www  Value: YOUR_SERVER_IP
```

### Where to Set DNS Records

Log in to wherever you bought the domain:

1. Find "DNS Management" or "Name Servers"
2. Add the records listed above
3. Wait 5-30 minutes for propagation (can take up to 48 hours)

---

## Step 5: Post-Deployment Checklist

After your site is live:

- [ ] Visit your domain — confirm the site loads
- [ ] Test PDF upload and editing
- [ ] Check that HTTPS works (padlock icon in browser)
- [ ] Test on mobile devices
- [ ] Set up redirects (www → non-www or vice versa)
- [ ] Add Google Analytics or Plausible for tracking
- [ ] Submit sitemap to Google Search Console

---

## Quick Comparison

| Feature          | Vercel     | Netlify    | Cloudflare | VPS        |
|------------------|------------|------------|------------|------------|
| Free tier        | Yes        | Yes        | Yes        | No ($5/mo) |
| Custom domain    | Free       | Free       | Free       | Free       |
| SSL              | Auto       | Auto       | Auto       | Certbot    |
| Deploy speed     | ~60s       | ~90s       | ~60s       | Manual     |
| CDN              | Global     | Global     | Best       | Single     |
| Setup difficulty | Easy       | Easy       | Easy       | Moderate   |

**My recommendation:** Start with **Vercel** — it's the fastest path from code to live site. You can migrate later if needed.

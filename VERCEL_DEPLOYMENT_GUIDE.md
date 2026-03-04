# Vercel Deployment Guide for Low-Light Image Enhancer Frontend

## Method 1: Deploy via Vercel CLI (Quickest)

### Step 1: Login to Vercel

```bash
cd frontend
vercel login
```

Follow the prompts to authenticate with your email or GitHub account.

### Step 2: Deploy

```bash
vercel
```

**During the setup, answer:**

- Set up and deploy? **Y**
- Which scope? _Select your account_
- Link to existing project? **N**
- What's your project's name? **low-light-image-enhancer** (or your preferred name)
- In which directory is your code located? **./** (press Enter)
- Want to override settings? **N**

### Step 3: Set Environment Variables

After initial deployment, add your backend URL:

```bash
vercel env add NEXT_PUBLIC_BACKEND_URL
```

- Select: **Production**, **Preview**, and **Development**
- Enter value: Your backend URL (e.g., your ngrok URL or permanent backend URL)

### Step 4: Deploy to Production

```bash
vercel --prod
```

---

## Method 2: Deploy via Vercel Dashboard (Easier for Beginners)

### Step 1: Push to GitHub

Ensure your code is pushed to a GitHub repository.

### Step 2: Import Project

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Project"**
3. Select your GitHub repository: `kavindamihiran/low-light-image-enhancer`
4. Vercel will auto-detect it's a Next.js project

### Step 3: Configure Project

**Framework Preset:** Next.js (auto-detected)

**Root Directory:** `frontend`

**Build Command:** `npm run build` (auto-detected)

**Output Directory:** `.next` (auto-detected)

**Install Command:** `npm install` (auto-detected)

### Step 4: Add Environment Variables

In the Vercel dashboard during import, add:

- **Key:** `NEXT_PUBLIC_BACKEND_URL`
- **Value:** Your backend URL (e.g., `https://your-backend.com`)
- **Scope:** Production, Preview, Development

### Step 5: Deploy

Click **"Deploy"** and wait for the build to complete (~2-3 minutes).

---

## Important Notes

### 🔒 Backend URL Configuration

Your current backend is using ngrok (temporary URL):

```
https://uncheerful-apheliotropically-lizbeth.ngrok-free.dev
```

**⚠️ IMPORTANT:** ngrok URLs are temporary and change when you restart the tunnel. For production:

**Option A: Deploy Backend to a Permanent Host**

- Use services like:
  - **Render** (recommended, has free tier)
  - **Railway**
  - **Fly.io**
  - **AWS/GCP/Azure**

**Option B: Keep Using ngrok (Not recommended for production)**

- You'll need to update the environment variable in Vercel every time your ngrok URL changes
- Update via CLI: `vercel env add NEXT_PUBLIC_BACKEND_URL`
- Or update via Vercel Dashboard: Settings → Environment Variables

### 📝 After Deployment

1. **Your app will be live at:** `https://your-project-name.vercel.app`

2. **Custom Domain (Optional):**
   - Go to Project Settings → Domains
   - Add your custom domain

3. **Automatic Deployments:**
   - Every push to your main branch will auto-deploy
   - Pull requests get preview deployments

4. **View Logs:**
   - Go to your project dashboard
   - Click on a deployment to see build/runtime logs

### 🔧 Updating Environment Variables

**Via CLI:**

```bash
vercel env rm NEXT_PUBLIC_BACKEND_URL production
vercel env add NEXT_PUBLIC_BACKEND_URL production
```

**Via Dashboard:**

1. Go to your project on vercel.com
2. Settings → Environment Variables
3. Edit or add variables
4. Redeploy for changes to take effect

### 🚀 Redeployment

**Via CLI:**

```bash
cd frontend
vercel --prod
```

**Via Dashboard:**

- Push to GitHub (automatic deployment)
- Or click "Redeploy" in the Deployments tab

---

## Troubleshooting

### Build Fails

- Check build logs in Vercel dashboard
- Ensure `npm run build` works locally
- Verify all dependencies are in `package.json`

### Environment Variables Not Working

- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Redeploy after changing environment variables
- Check variables are set for correct environment (Production/Preview)

### CORS Issues

- Ensure your backend allows requests from your Vercel domain
- Add CORS headers in your backend (Python FastAPI):

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-vercel-domain.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Next Steps

1. **Deploy your backend** to a permanent hosting service
2. **Update** `NEXT_PUBLIC_BACKEND_URL` in Vercel with the permanent backend URL
3. **Test** your deployed application
4. **(Optional)** Set up a custom domain
5. **(Optional)** Configure Vercel Analytics for monitoring

---

**Need Help?**

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment

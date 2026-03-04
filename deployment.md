# Deployment Guide: Portfolio Website

This guide will walk you through hosting your portfolio on the internet using **Vercel** and **GitHub**. This setup provides a live URL and automatically updates your site every time you push new code.

---

## Step 1: Push your code to GitHub

If you haven't already, you need to put your code on GitHub.

1.  **Create a new repository** on [GitHub](https://github.com/new). Name it `christeen-portfolio`.
2.  **Open your terminal** in the project folder and run:
    ```bash
    git init
    git add .
    git commit -m "initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/christeen-portfolio.git
    git push -u origin main
    ```
    *(Replace `YOUR_USERNAME` with your actual GitHub username)*

---

## Step 2: Connect to Vercel

Vercel is the best platform for Next.js apps.

1.  **Sign up/Log in** to [Vercel](https://vercel.com/signup) using your GitHub account.
2.  Click **"Add New..."** → **"Project"**.
3.  Find your `christeen-portfolio` repository and click **"Import"**.
4.  **Keep the default settings** (Vercel automatically detects Next.js).
5.  Click **"Deploy"**.

---

## Step 3: Your Live URL

- Once the deployment finishes (usually takes ~1 minute), Vercel will give you a live URL (e.g., `christeen-portfolio.vercel.app`).
- **Done!** Your portfolio is now live on the internet.

---

> [!TIP]
> **Continuous Deployment**: From now on, whenever you make a change and run `git push`, Vercel will automatically rebuild and update your live website instantly.

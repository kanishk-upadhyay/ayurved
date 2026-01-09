# How to Deploy to GitHub Pages

Since I have already configured the scripts and dependencies, here is the simple workflow to deploy your site.

## Prerequisites (Already Completed)
- [x] Installed `gh-pages` package
- [x] Added `deploy` script to `package.json`
- [x] Configured `vite.config.js` with `base: '/ayurved/'`

## Step-by-Step Instructions

1.  **Commit your changes**
    Make sure all your latest changes (including the config updates I just made) are committed.
    ```bash
    git add .
    git commit -m "Configure deployment settings"
    git push origin main
    ```

2.  **Run the Deploy Script**
    This command will build your project and upload the `dist` folder to a `gh-pages` branch on your repository.
    ```bash
    npm run deploy
    ```

3.  **Enable GitHub Pages**
    -   Go to your repository on GitHub: [https://github.com/kanishk-upadhyay/ayurved](https://github.com/kanishk-upadhyay/ayurved)
    -   Navigate to **Settings** > **Pages** (in the sidebar).
    -   Under **Build and deployment** > **Source**, ensure "Deploy from a branch" is selected.
    -   Under **Branch**, select `gh-pages` and `/ (root)`.
    -   Click **Save**.

4.  **View Your Site**
    -   Wait a minute or two for the GitHub Action to finish.
    -   Your site will be live at: **https://kanishk-upadhyay.github.io/ayurved/**

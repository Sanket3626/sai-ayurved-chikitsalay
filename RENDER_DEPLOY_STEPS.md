# Deploy to Render for free (static website)

1. Extract `sai_ayurved_zero_budget.zip` on a computer.
2. Sign in or create a GitHub account: https://github.com/.
3. Click **New repository**. Name it `sai-ayurved-chikitsalay`. Choose Private or Public (Render can connect either when authorized). Create the repository.
4. Choose **Add file → Upload files**. Upload `index.html`, `styles.css`, `engine3d.js`, `app.js`, `privacy.html`, `README.md`, `robots.txt`, and the `assets` folder. Commit the upload.
5. Sign in to Render: https://render.com/.
6. From the dashboard choose **New → Static Site**.
7. Connect GitHub if prompted, then select `sai-ayurved-chikitsalay`.
8. Set:
   - Name: `sai-ayurved-chikitsalay` (if available)
   - Branch: `main`
   - Build Command: leave blank
   - Publish Directory: `.`
9. Choose the Free static-site option if shown and deploy.
10. Render will provide an address similar to `https://sai-ayurved-chikitsalay.onrender.com` if that subdomain is available.

After any future code edit, upload/commit the changed files to the same GitHub repository. Render can automatically redeploy from the connected branch.

No payment card or custom domain should be needed for a basic free static-site deployment, subject to Render's current account and usage policies. Review the latest free-plan limits: https://render.com/docs/static-sites and https://render.com/docs/free.

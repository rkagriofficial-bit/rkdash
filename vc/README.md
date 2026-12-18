# VC Hall booking Portal

Static SPA frontend for **GitHub Pages** paired with a **Google Apps Script + Google Sheets** backend (`Code.gs`), featuring OTP-only email login, Google Calendar + Gmeet auto-creation, Zoho Meet link confirmation, strict per-user link privacy, no-login Full-Screen VC Display, and an interactive **Learn This Portal** user manual.

---

## Project Structure

```text
vc-hall-booking-portal/
├── index.html                      # SPA entry point
├── styles.css                      # Light (default) & Dark theme variables + UI styles
├── config.js                       # Frontend config (set APPS_SCRIPT_URL here)
├── app.js                          # Production SPA (live API + Demo mode fallback)
├── .github/workflows/deploy.yml    # GitHub Pages auto-deploy workflow
├── backend/
│   ├── Code.gs                     # Google Apps Script Web App backend
│   └── appsscript.json             # Apps Script manifest (Calendar v3 Advanced Service)
└── README.md                       # Deployment & setup guide
```

---

## 1. Google Sheets & Apps Script Backend Setup

1. Create a new **Google Sheet** (e.g., `VC Hall booking Portal DB`).
2. Open **Extensions → Apps Script**.
3. Replace the default `Code.gs` contents with [backend/Code.gs](backend/Code.gs).
4. In Apps Script **Project Settings** (gear icon), check **"Show 'appsscript.json' manifest file in editor"**, then replace its contents with [backend/appsscript.json](backend/appsscript.json) (this enables the **Google Calendar API v3** Advanced Service).
   - Alternatively, in the Apps Script editor sidebar click **Services (+)** → add **Google Calendar API** with identifier `Calendar`.
5. In the editor toolbar, select **`setupDatabase`** and click **Run**.
   - Grant permissions when prompted.
   - This creates the 5 sheet tabs (`Users`, `Bookings`, `OTP_Codes`, `Settings`, `Audit_Logs`) and seeds your Google account email as the initial `SuperAdmin` in `Users`.
6. Click **Deploy → New deployment**:
   - **Type:** Web app
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
7. Copy the **Web app URL** (ending in `/exec`).

---

## 2. Configure & Deploy Frontend to GitHub Pages

1. Open [config.js](config.js) and paste your Apps Script `/exec` URL:
   ```js
   window.VC_PORTAL_CONFIG = {
     APPS_SCRIPT_URL: "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec",
     PORTAL_TITLE: "VC Hall booking Portal",
     DEFAULT_THEME: "light",
     MAX_PARTICIPANTS: 250,
     PHYSICAL_LIMIT: 50,
     GMEET_LIMIT: 100
   };
   ```
   > **Note:** Leaving `APPS_SCRIPT_URL` as `""` runs the portal in **Demo Mode** with local sample data.
2. Push this folder to a GitHub repository on the `main` branch.
3. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. The included [.github/workflows/deploy.yml](.github/workflows/deploy.yml) will automatically deploy your site to `https://<username>.github.io/<repo>/`.

---

## 3. Public Full-Screen VC Display (No Login)

For lobby or VC room TV screens, open:
- `https://<your-site>/#display` (or click **📺 VC Display** in the portal header).
- Displays Live & Upcoming meetings without requiring login and **never exposes private meeting links**.

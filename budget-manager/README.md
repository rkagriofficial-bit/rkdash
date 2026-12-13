# Budget Manager (GitHub Pages + Google Sheets)

A mobile-first personal budget manager that hosts the UI on **GitHub Pages** (`index.html`) and uses **Google Sheets** as the live database via **Google Apps Script** (`Code.gs`).

## Key Features
- **3rd Working Day Salary Countdown:** Automatically calculates the 3rd weekday (Mon–Fri) of the month and divides your remaining cash into a daily allowance.
- **Salary Day Shortfall / Surplus:** Compares `Salary + Allowances` against active proposed expenses and credit card dues.
- **No Double-Counting on CC EMIs:** Credit Card due amounts include attached EMIs; the app uses the entered CC due amount (or falls back to attached proposed EMIs if due is `₹0`).
- **Pay / Defer (Postpone):** Marking an expense as **Defer** moves it out of the current month's outflow and carries it forward to next month.
- **Master Data Management:** Add, edit, and delete **Expenses**, **Credit Cards**, **Savings Accounts** (3 accounts, 1 Primary), and **Income** sources directly from the **Master** tab.

## 1. Set Up Google Sheets Database (`Code.gs`)
1. Create a new Google Sheet in Google Drive.
2. Go to **Extensions → Apps Script**.
3. Replace the default code in `Code.gs` with the contents of [`Code.gs`](./Code.gs) and save.
4. Click **Deploy → New deployment**.
   - Select type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, authorize the script, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## 2. Host `index.html` on GitHub Pages
1. Create a new GitHub repository (e.g., `budget-manager`).
2. Upload [`index.html`](./index.html) to the root of the repository.
3. Go to **Settings → Pages**, set Source to **Deploy from a branch** (`main` / `root`), and save.
4. Open your GitHub Pages URL on your phone or desktop.

## 3. Connect the App to Your Google Sheet
1. Tap the **Local Mode** badge in the top bar (or go to **Income → Google Sheets Sync Settings**).
2. Paste your **Web app URL** and tap **Push Current Data to Sheet Now** to initialize your Google Sheet tabs (`Master_Income`, `Master_Accounts`, `Master_Cards`, `Master_Expenses`, `Monthly_Tracker`), then tap **Save**.

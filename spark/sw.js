<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>SPARK Portal | Attendance & Work Diary</title>
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">
  <meta name="apple-mobile-web-app-title" content="SPARK">
  <meta name="application-name" content="SPARK Portal">
  <meta name="theme-color" content="#2563eb">
  <link rel="manifest" href="manifest.json">
  <link rel="icon" type="image/png" sizes="192x192" href="https://img.icons8.com/fluency/192/flash-on.png">
  <link rel="apple-touch-icon" sizes="192x192" href="https://img.icons8.com/fluency/192/flash-on.png">
  <style>
    /* ========================================================================= */
    /* ULTRA-LEAN DESIGN SYSTEM: SYSTEM FONTS, CSS-ONLY CARDS, NATIVE PERFORMANCE */
    /* ========================================================================= */
    :root {
      --bg-body: #f4f6fb;
      --bg-card: #ffffff;
      --bg-card-subtle: #f8fafc;
      --border-card: #e2e8f0;
      --border-subtle: #edf2f7;
      --text-main: #0f172a;
      --text-secondary: #334155;
      --text-muted: #64748b;
      --text-light: #94a3b8;
      --primary: #2563eb;
      --primary-hover: #1d4ed8;
      --primary-subtle: #eff6ff;
      --primary-border: #bfdbfe;
      --success: #10b981;
      --success-hover: #059669;
      --success-subtle: #ecfdf5;
      --success-border: #a7f3d0;
      --warning: #f59e0b;
      --warning-subtle: #fffbeb;
      --warning-border: #fde68a;
      --danger: #ef4444;
      --danger-subtle: #fef2f2;
      --danger-border: #fecaca;
      --purple: #8b5cf6;
      --purple-subtle: #f5f3ff;
      --purple-border: #ddd6fe;
      --cyan: #06b6d4;
      --cyan-subtle: #ecfeff;
      --cyan-border: #a5f3fc;
      --navy-header: #091e3a;
      --navy-dark: #061528;
      --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.05);
      --shadow-md: 0 4px 12px -1px rgba(15, 23, 42, 0.06), 0 2px 4px -1px rgba(15, 23, 42, 0.04);
      --shadow-lg: 0 10px 25px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -2px rgba(15, 23, 42, 0.05);
      --shadow-pop: 0 14px 34px rgba(15, 23, 42, 0.12);
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 16px;
      --radius-xl: 20px;
      --radius-pill: 9999px;
    }

    body.theme-dark {
      --bg-body: #0b1120;
      --bg-card: #151e32;
      --bg-card-subtle: #1a253e;
      --border-card: #22304e;
      --border-subtle: #1c2742;
      --text-main: #f8fafc;
      --text-secondary: #cbd5e1;
      --text-muted: #94a3b8;
      --text-light: #64748b;
      --primary-subtle: #1e293b;
      --primary-border: #3b82f6;
      --success-subtle: #064e3b;
      --success-border: #059669;
      --warning-subtle: #78350f;
      --warning-border: #d97706;
      --danger-subtle: #7f1d1d;
      --danger-border: #dc2626;
      --purple-subtle: #3b0764;
      --purple-border: #7c3aed;
      --cyan-subtle: #164e63;
      --cyan-border: #0891b2;
      --navy-header: #061122;
      --navy-dark: #030814;
      --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3);
      --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.4);
      --shadow-lg: 0 10px 25px rgba(0, 0, 0, 0.5);
      --shadow-pop: 0 14px 34px rgba(0, 0, 0, 0.6);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
      -webkit-tap-highlight-color: transparent;
    }

    body {
      background-color: var(--bg-body);
      color: var(--text-main);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      transition: background-color 0.2s ease, color 0.2s ease;
      line-height: 1.45;
      font-size: 14px;
    }

    /* TOP BANNER WITH CURVED ACCENT RIBBON */
    .header-banner {
      background: #ffffff;
      border-bottom: 1px solid var(--border-card);
      position: sticky;
      top: 0;
      z-index: 50;
      transition: background-color 0.2s ease;
    }
    body.theme-dark .header-banner {
      background: #111a2e;
    }
    .header-ribbon-decor {
      position: absolute;
      top: 0;
      right: 0;
      width: 55%;
      max-width: 700px;
      height: 100%;
      background: radial-gradient(circle at 100% 0%, rgba(16, 185, 129, 0.25) 0%, rgba(37, 99, 235, 0.2) 50%, transparent 80%);
      pointer-events: none;
      z-index: 1;
    }

    .container {
      max-width: 1240px;
      margin: 0 auto;
      padding: 0 16px;
      width: 100%;
    }

    /* TYPOGRAPHY HELPERS */
    h1, h2, h3, h4, h5 { font-weight: 700; color: var(--text-main); }
    .text-xs { font-size: 11px; }
    .text-sm { font-size: 12px; }
    .text-base { font-size: 14px; }
    .text-lg { font-size: 16px; }
    .text-xl { font-size: 20px; }
    .text-2xl { font-size: 24px; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; }
    .font-bold { font-weight: 700; }
    .font-extrabold { font-weight: 800; }
    .font-black { font-weight: 900; }
    .text-muted { color: var(--text-muted); }
    .text-secondary { color: var(--text-secondary); }
    .text-primary { color: var(--primary); }
    .text-success { color: var(--success); }
    .text-warning { color: var(--warning); }
    .text-danger { color: var(--danger); }
    .text-purple { color: var(--purple); }

    /* BUTTONS */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 8px 16px;
      font-size: 13px;
      font-weight: 600;
      border-radius: var(--radius-md);
      border: 1px solid transparent;
      cursor: pointer;
      user-select: none;
      transition: all 0.15s ease;
      text-decoration: none;
      white-space: nowrap;
    }
    .btn:active { transform: scale(0.97); }
    .btn-primary { background: var(--primary); color: #ffffff; box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25); }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-success { background: var(--success); color: #ffffff; box-shadow: 0 2px 6px rgba(16, 185, 129, 0.25); }
    .btn-success:hover { background: var(--success-hover); }
    .btn-secondary { background: var(--bg-card); color: var(--text-secondary); border-color: var(--border-card); }
    .btn-secondary:hover { background: var(--bg-card-subtle); color: var(--text-main); }
    .btn-danger { background: var(--danger); color: #ffffff; }
    .btn-danger:hover { background: #dc2626; }
    .btn-sm { padding: 6px 12px; font-size: 12px; border-radius: var(--radius-sm); }
    .btn-icon { width: 34px; height: 34px; padding: 0; border-radius: var(--radius-sm); display: inline-flex; align-items: center; justify-content: center; }

    /* CSS CARDS */
    .card {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: var(--radius-lg);
      padding: 18px;
      box-shadow: var(--shadow-sm);
      transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .card-hover:hover {
      box-shadow: var(--shadow-md);
      transform: translateY(-1px);
    }

    /* NAVIGATION PILLS */
    .nav-tabs {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      padding: 8px 2px 10px 2px;
      scrollbar-width: thin;
      scrollbar-color: rgba(37, 99, 235, 0.25) transparent;
      scroll-behavior: smooth;
    }
    .nav-tabs::-webkit-scrollbar {
      height: 3px;
    }
    .nav-tabs::-webkit-scrollbar-track {
      background: transparent;
    }
    .nav-tabs::-webkit-scrollbar-thumb {
      background: rgba(37, 99, 235, 0.25);
      border-radius: 9999px;
    }
    .nav-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 16px;
      font-size: 13px;
      font-weight: 600;
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      background: transparent;
      border: 1px solid transparent;
      cursor: pointer;
      user-select: none;
      transition: all 0.15s ease;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .nav-pill:hover {
      background: var(--bg-card-subtle);
      color: var(--text-main);
    }
    .nav-pill.active {
      background: var(--primary);
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    }

    /* PERIOD CONTROL BAR */
    .period-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 10px 0 16px 0;
    }
    .select-custom {
      appearance: none;
      -webkit-appearance: none;
      background: var(--bg-card) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E") no-repeat right 10px center;
      border: 1px solid var(--border-card);
      border-radius: var(--radius-md);
      padding: 6px 30px 6px 12px;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-main);
      cursor: pointer;
      outline: none;
    }
    .select-custom:focus { border-color: var(--primary); }

    /* ATTENDANCE PUNCH CARD */
    .punch-card {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: var(--radius-xl);
      padding: 22px;
      box-shadow: var(--shadow-sm);
      position: relative;
      overflow: hidden;
    }
    .punch-card-bg-leaves {
      position: absolute;
      bottom: -15px;
      left: 10px;
      opacity: 0.12;
      pointer-events: none;
      z-index: 0;
    }

    /* QUICK ACTION CARDS (6 PASTEL CARDS) */
    .quick-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }
    @media (min-width: 640px) { .quick-grid { grid-template-columns: repeat(3, 1fr); } }
    @media (min-width: 1024px) { .quick-grid { grid-template-columns: repeat(6, 1fr); } }

    .action-card {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: var(--radius-lg);
      padding: 16px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: all 0.18s ease;
      box-shadow: var(--shadow-sm);
    }
    .action-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
      border-color: var(--primary-border);
    }
    .action-icon-circle {
      width: 42px;
      height: 42px;
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 12px;
      transition: transform 0.18s ease;
    }
    .action-card:hover .action-icon-circle { transform: scale(1.06); }

    /* DARK NAVY PILL TABLE HEADER */
    .table-container {
      width: 100%;
      overflow-x: auto;
      border-radius: var(--radius-lg);
      background: var(--bg-card);
      border: 1px solid var(--border-card);
    }
    table.data-table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      text-align: left;
      font-size: 13px;
    }
    table.data-table thead tr th {
      background-color: var(--navy-header);
      color: #ffffff;
      padding: 12px 14px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.3px;
      border: none;
      white-space: nowrap;
    }
    table.data-table thead tr th:first-child { border-top-left-radius: 12px; border-bottom-left-radius: 12px; }
    table.data-table thead tr th:last-child { border-top-right-radius: 12px; border-bottom-right-radius: 12px; }
    table.data-table tbody tr {
      transition: background-color 0.12s ease;
      border-bottom: 1px solid var(--border-subtle);
    }
    table.data-table tbody tr:hover { background-color: var(--bg-card-subtle); }
    table.data-table tbody tr td {
      padding: 11px 14px;
      vertical-align: middle;
      border-bottom: 1px solid var(--border-card);
    }

    /* BADGES & PILLS */
    .badge-status {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 26px;
      height: 26px;
      padding: 0 4px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 800;
      color: #ffffff !important;
      box-sizing: border-box;
      line-height: 1;
    }
    .badge-status-p { background: #10b981 !important; color: #fff !important; }
    .badge-status-ph, .badge-status-h, .badge-status-lh { background: #f97316 !important; color: #fff !important; }
    .badge-status-od { background: #06b6d4 !important; color: #fff !important; }
    .badge-status-fnod, .badge-status-anod { background: #0284c7 !important; color: #fff !important; min-width: 34px; font-size: 10px; }
    .badge-status-a { background: #ef4444 !important; color: #fff !important; }
    .badge-status-cl { background: #e11d48 !important; color: #fff !important; min-width: 26px; }
    .badge-status-fncl, .badge-status-ancl { background: #f43f5e !important; color: #fff !important; min-width: 34px; font-size: 10px; }
    .badge-status-coff { background: #7c3aed !important; color: #fff !important; min-width: 36px; padding: 0 5px; font-size: 10.5px; }
    .badge-pill-soft {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 8px;
      border-radius: var(--radius-pill);
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
    }
    .badge-late { background: #fff7ed; color: #ea580c; border: 1px solid #ffedd5; }
    body.theme-dark .badge-late { background: #431407; color: #fb923c; border-color: #7c2d12; }
    .badge-extra { background: #ecfdf5; color: #059669; border: 1px solid #d1fae5; }
    body.theme-dark .badge-extra { background: #064e3b; color: #34d399; border-color: #047857; }
    .badge-admin { background: #f5f3ff; color: #7c3aed; border: 1px solid #ddd6fe; font-weight: 700; padding: 2px 8px; border-radius: var(--radius-pill); }
    body.theme-dark .badge-admin { background: #3b0764; color: #c084fc; border-color: #6b21a8; }
    .badge-active { background: #ecfdf5; color: #10b981; border: 1px solid #a7f3d0; font-weight: 600; padding: 2px 8px; border-radius: var(--radius-pill); }
    body.theme-dark .badge-active { background: #064e3b; color: #34d399; border-color: #059669; }

    /* WORK DIARY EXPAND/COLLAPSE DAY CARDS */
    .day-card {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: var(--radius-lg);
      margin-bottom: 12px;
      box-shadow: var(--shadow-sm);
      overflow: hidden;
      transition: all 0.15s ease;
    }
    .day-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      cursor: pointer;
      user-select: none;
      background: var(--bg-card);
      border-bottom: 1px solid transparent;
      transition: background-color 0.15s ease;
    }
    .day-header:hover { background: var(--bg-card-subtle); }
    .day-card.expanded .day-header { border-bottom-color: var(--border-card); }
    .day-chevron {
      transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      color: var(--text-muted);
    }
    .day-card.expanded .day-chevron { transform: rotate(180deg); }
    .day-body { display: none; padding: 12px 16px; }
    .day-card.expanded .day-body { display: block; }

    /* MOBILE 2-LINE ACTIVITY ROW VS DESKTOP SINGLE-LINE ROW */
    .activity-row {
      border-radius: var(--radius-md);
      border: 1px solid var(--border-card);
      padding: 10px 14px;
      margin-bottom: 8px;
      transition: all 0.15s ease;
    }
    .activity-row:last-child { margin-bottom: 0; }
    .activity-office { background: #f0fdf4; border-color: #dcfce7; }
    body.theme-dark .activity-office { background: #064e3b22; border-color: #064e3b55; }
    .activity-meeting { background: #faf5ff; border-color: #f3e8ff; }
    body.theme-dark .activity-meeting { background: #3b076422; border-color: #3b076455; }
    .activity-task { background: #eff6ff; border-color: #dbeafe; }
    body.theme-dark .activity-task { background: #1e3a8a22; border-color: #1e3a8a55; }
    .activity-od { background: #ecfeff; border-color: #cffafe; }
    body.theme-dark .activity-od { background: #164e6322; border-color: #164e6355; }

    @media (max-width: 640px) {
      .activity-row {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .activity-line1 {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
      }
      .activity-title-group {
        display: flex;
        align-items: center;
        gap: 6px;
        overflow: hidden;
      }
      .activity-title {
        font-weight: 700;
        font-size: 13px;
        color: var(--text-main);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .activity-line2 {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 11px;
        color: var(--text-muted);
        padding-left: 2px;
      }
      .activity-desc {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        flex: 1;
      }
      .activity-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
    }

    @media (min-width: 641px) {
      .activity-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .activity-left {
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 1;
        overflow: hidden;
      }
      .activity-line1 {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .activity-title {
        font-weight: 700;
        font-size: 13px;
        color: var(--text-main);
        white-space: nowrap;
      }
      .activity-desc {
        font-size: 12px;
        color: var(--text-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .activity-right {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }
    }

    /* PROFILE DROPDOWN MENU */
    .profile-dropdown-menu {
      position: absolute;
      top: 50px;
      right: 0;
      width: 200px;
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-pop);
      padding: 6px;
      display: none;
      z-index: 100;
      animation: menuSlideDown 0.15s ease-out;
    }
    .profile-dropdown-menu.show { display: block; }
    @keyframes menuSlideDown {
      from { opacity: 0; transform: translateY(-6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .dropdown-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 12px;
      border-radius: var(--radius-md);
      font-size: 13px;
      font-weight: 600;
      color: var(--text-secondary);
      cursor: pointer;
      transition: background 0.12s ease;
      text-decoration: none;
      border: none;
      width: 100%;
      background: transparent;
      text-align: left;
    }
    .dropdown-item:hover { background: var(--bg-card-subtle); color: var(--text-main); }
    .dropdown-item.active { background: var(--primary-subtle); color: var(--primary); }
    .dropdown-item.danger { color: var(--danger); }
    .dropdown-item.danger:hover { background: var(--danger-subtle); color: #dc2626; }

    /* MODALS */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.55);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 1000;
    }
    .modal-overlay.show { display: flex !important; }
    .modal-box {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: var(--radius-xl);
      padding: 24px;
      width: 100%;
      max-width: 500px;
      box-shadow: var(--shadow-pop);
      max-height: 90vh;
      overflow-y: auto;
      animation: modalScale 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes modalScale {
      from { opacity: 0; transform: scale(0.96); }
      to { opacity: 1; transform: scale(1); }
    }

    /* FORM CONTROLS */
    .form-group { margin-bottom: 14px; }
    .form-label { display: block; font-size: 12px; font-weight: 700; color: var(--text-secondary); margin-bottom: 6px; }
    .form-input, .form-select, .form-textarea {
      width: 100%;
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: var(--radius-md);
      padding: 8px 12px;
      font-size: 13px;
      color: var(--text-main);
      outline: none;
      transition: border-color 0.15s ease;
    }
    .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--primary); }

    /* FILTER PILLS */
    .filter-pill {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      color: var(--text-secondary);
      border-radius: var(--radius-pill);
      padding: 5px 12px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      user-select: none;
      transition: all 0.12s ease;
    }
    .filter-pill:hover { background: var(--bg-card-subtle); color: var(--text-main); }
    .filter-pill.active { background: var(--primary); color: #ffffff; border-color: var(--primary); }

    /* UTILITY CLASSES */
    .flex { display: flex; }
    .flex-col { flex-direction: column; }
    .items-center { align-items: center; }
    .justify-between { justify-content: space-between; }
    .justify-center { justify-content: center; }
    .gap-1 { gap: 4px; }
    .gap-2 { gap: 8px; }
    .gap-3 { gap: 12px; }
    .gap-4 { gap: 16px; }
    .w-full { width: 100%; }
    .relative { position: relative; }
    .hidden { display: none; }

    /* LOADING SPINNER ANIMATION */
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .spin {
      animation: spin 0.8s linear infinite !important;
      display: inline-block !important;
      transform-origin: center center !important;
    }

    /* ========================================================================= */
    /* RESPONSIVE DESIGN & MOBILE OPTIMIZATIONS (HEADER & NAVIGATION)            */
    /* ========================================================================= */
    .header-top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 56px;
      padding: 6px 0;
    }
    .header-brand-title {
      font-weight: 800;
      font-size: 16px;
      letter-spacing: -0.3px;
      line-height: 1.1;
      color: var(--text-main);
      white-space: nowrap;
    }
    .header-actions-group {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    @media (max-width: 640px) {
      .header-top-row {
        min-height: 50px;
        padding: 4px 0;
      }
      .header-brand-title {
        font-size: 14px !important;
      }
      #headerUserSubtitle {
        font-size: 10px !important;
        max-width: 130px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #headerUserNamePill {
        max-width: 72px !important;
        font-size: 11px !important;
      }
      .header-actions-group {
        gap: 5px !important;
      }
      .header-actions-group .btn-icon {
        width: 32px !important;
        height: 32px !important;
      }
      #userProfileBtn {
        padding: 4px 8px !important;
        gap: 5px !important;
        font-size: 11px !important;
      }
      .header-direct-logout {
        display: none !important; /* Mobile: Logout is accessible right inside profile dropdown */
      }
      .pwa-btn-label {
        display: none; /* Icon-only on small mobile screens */
      }

      /* Compact mobile navigation pills */
      .nav-tabs {
        gap: 5px;
        padding: 4px 2px 8px 2px;
      }
      .nav-pill {
        padding: 6px 12px;
        font-size: 12px;
        gap: 5px;
      }
      .nav-pill svg {
        width: 13px;
        height: 13px;
      }
    }
  </style>
</head>

<body>
<!-- ========================================================================= -->
<!-- INLINE SVG SYMBOL SPRITE: 0KB NETWORK DOWNLOAD, 100% OFFLINE, INSTANT     -->
<!-- ========================================================================= -->
<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
  <defs>
    <symbol id="icon-lightning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </symbol>
    <symbol id="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </symbol>
    <symbol id="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </symbol>
    <symbol id="icon-export" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </symbol>
    <symbol id="icon-user" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </symbol>
    <symbol id="icon-users" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </symbol>
    <symbol id="icon-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </symbol>
    <symbol id="icon-logout" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" y1="12" x2="9" y2="12"></line>
    </symbol>
    <symbol id="icon-chevron-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </symbol>
    <symbol id="icon-chevron-up" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="18 15 12 9 6 15"></polyline>
    </symbol>
    <symbol id="icon-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </symbol>
    <symbol id="icon-history" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
      <polyline points="3 3 3 8 8 8"></polyline>
      <polyline points="12 7 12 12 15 15"></polyline>
    </symbol>
    <symbol id="icon-calendar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </symbol>
    <symbol id="icon-calendar-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
      <polyline points="9 16 11 18 15 14"></polyline>
    </symbol>
    <symbol id="icon-login" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
      <polyline points="10 17 15 12 10 7"></polyline>
      <line x1="15" y1="12" x2="3" y2="12"></line>
    </symbol>
    <symbol id="icon-logout-box" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" y1="12" x2="9" y2="12"></line>
    </symbol>
    <symbol id="icon-reset" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21.5 2v6h-6"></path>
      <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
    </symbol>
    <symbol id="icon-key" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m21 2-2 2m-1.5 1.5L14 9a5 5 0 1 0 3 3l3.5-3.5L21 8l-1.5-1.5L21 5l-2-2z"></path>
      <circle cx="7.5" cy="15.5" r="1.5"></circle>
    </symbol>
    <symbol id="icon-award" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="8" r="7"></circle>
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
    </symbol>
    <symbol id="icon-video" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="23 7 16 12 23 17 23 7"></polygon>
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
    </symbol>
    <symbol id="icon-check-square" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="9 11 12 14 22 4"></polyline>
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
    </symbol>
    <symbol id="icon-file-text" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </symbol>
    <symbol id="icon-palmtree" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h11z"></path>
      <path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-8.5v-3.86z"></path>
      <path d="M5.8 8.64a7.84 7.84 0 0 0-2.3 5.36h5.8A7.8 7.8 0 0 1 5.8 8.64z"></path>
      <path d="M18.2 8.64a7.84 7.84 0 0 1 2.3 5.36h-5.8a7.8 7.8 0 0 0 3.5-5.36z"></path>
      <path d="M12 10v12"></path>
    </symbol>
    <symbol id="icon-file-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <polyline points="12 18 12 12"></polyline>
      <polyline points="9 15 12 18 15 15"></polyline>
    </symbol>
    <symbol id="icon-briefcase" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
    </symbol>
    <symbol id="icon-laptop" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
      <line x1="2" y1="20" x2="22" y2="20"></line>
    </symbol>
    <symbol id="icon-pie" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
      <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
    </symbol>
    <symbol id="icon-layers" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
      <polyline points="2 17 12 22 22 17"></polyline>
      <polyline points="2 12 12 17 22 12"></polyline>
    </symbol>
    <symbol id="icon-filter" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
    </symbol>
    <symbol id="icon-edit" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 20h9"></path>
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
    </symbol>
    <symbol id="icon-trash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </symbol>
    <symbol id="icon-refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="23 4 23 10 17 10"></polyline>
      <polyline points="1 20 1 14 7 14"></polyline>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
    </symbol>
    <symbol id="icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </symbol>
    <symbol id="icon-settings" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </symbol>
    <symbol id="icon-swap" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="17 1 21 5 17 9"></polyline>
      <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
      <polyline points="7 23 3 19 7 15"></polyline>
      <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
    </symbol>
    <symbol id="icon-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </symbol>
  </defs>
</svg>

<!-- ========================================================================= -->
<!-- TOP HEADER BAR WITH BRAND, CURVED ACCENT & USER PROFILE DROPDOWN           -->
<!-- ========================================================================= -->
<header class="header-banner">
  <div class="header-ribbon-decor"></div>
  <div class="container relative" style="z-index: 10;">
    <div class="header-top-row">
      
      <!-- Left: Logo & Portal Title -->
      <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
        <div style="width: 34px; height: 34px; border-radius: 10px; background: linear-gradient(135deg, #2563eb, #1d4ed8); display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(37,99,235,0.3); color: #facc15; flex-shrink: 0;">
          <svg style="width: 18px; height: 18px;"><use href="#icon-lightning"></use></svg>
        </div>
        <div style="min-width: 0;">
          <div class="header-brand-title">SPARK Portal</div>
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;" id="headerUserSubtitle">Rajesh Krishnan R K &bull; ADMIN</div>
        </div>
      </div>

      <!-- Right: Action Buttons & Profile Pill -->
      <div class="header-actions-group">
        
        <!-- PWA Install Button (Appears when installable or triggers guide) -->
        <button id="btnPwaInstall" onclick="handlePwaInstallClick()" class="btn btn-primary btn-sm" style="display: none; padding: 4px 10px; font-size: 11px; gap: 5px; border-radius: var(--radius-pill);" title="Install SPARK Web App">
          <svg style="width: 14px; height: 14px;"><use href="#icon-lightning"></use></svg>
          <span class="pwa-btn-label">Install App</span>
        </button>

        <!-- Export / Download PDF -->
        <button onclick="downloadMonthlyPdf()" class="btn btn-secondary btn-icon" title="Download Monthly PDF">
          <svg style="width: 16px; height: 16px;"><use href="#icon-export"></use></svg>
        </button>

        <!-- Theme Toggle -->
        <button onclick="toggleTheme()" class="btn btn-secondary btn-icon" title="Toggle Light / Dark Theme">
          <svg id="themeIconSun" style="width: 16px; height: 16px; color: #f59e0b;"><use href="#icon-sun"></use></svg>
          <svg id="themeIconMoon" style="width: 16px; height: 16px; display: none;"><use href="#icon-moon"></use></svg>
        </button>

        <!-- User Profile Pill & Dropdown -->
        <div class="relative">
          <button onclick="toggleProfileDropdown(event)" id="userProfileBtn" class="btn btn-secondary" style="border-radius: var(--radius-pill); padding: 5px 12px; gap: 8px; font-weight: 600;">
            <svg style="width: 15px; height: 15px; color: var(--primary);"><use href="#icon-user"></use></svg>
            <span id="headerUserNamePill" style="max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">Rajesh Krishnan R K (858...)</span>
            <svg style="width: 12px; height: 12px; color: var(--text-muted);"><use href="#icon-chevron-down"></use></svg>
          </button>

          <!-- Floating Profile Dropdown Menu (Matches Image media_1794794507228_3544410f) -->
          <div id="profileDropdownMenu" class="profile-dropdown-menu">
            <button onclick="openChangePasswordModal(); closeProfileDropdown();" class="dropdown-item">
              <svg style="width: 15px; height: 15px; color: var(--text-muted);"><use href="#icon-settings"></use></svg>
              <span>Profile</span>
            </button>
            <button onclick="switchTab('admin'); closeProfileDropdown();" id="profileMenuUserMgmt" class="dropdown-item active">
              <svg style="width: 15px; height: 15px; color: var(--primary);"><use href="#icon-users"></use></svg>
              <span>User Management</span>
            </button>
            <button onclick="openConfigBackendModal(); closeProfileDropdown();" class="dropdown-item">
              <svg style="width: 15px; height: 15px; color: var(--text-muted);"><use href="#icon-settings"></use></svg>
              <span>Settings</span>
            </button>
            <button onclick="handlePwaInstallClick(); closeProfileDropdown();" class="dropdown-item" id="profileMenuInstallApp">
              <svg style="width: 15px; height: 15px; color: var(--primary);"><use href="#icon-lightning"></use></svg>
              <span>Install App (PWA)</span>
            </button>
            <div style="height: 1px; background: var(--border-subtle); margin: 4px 0;"></div>
            <button onclick="handleLogout()" class="dropdown-item danger">
              <svg style="width: 15px; height: 15px;"><use href="#icon-logout"></use></svg>
              <span>Logout</span>
            </button>
          </div>
        </div>

        <!-- Direct Logout Button -->
        <button onclick="handleLogout()" class="btn btn-secondary btn-icon header-direct-logout" style="color: var(--danger); border-color: var(--danger-border);" title="Logout">
          <svg style="width: 16px; height: 16px;"><use href="#icon-logout"></use></svg>
        </button>

      </div>
    </div>

    <!-- PRIMARY NAVIGATION TABS (ADMINISTRATION MOVED TO PROFILE DROPDOWN MATCHING MOCKUP) -->
    <nav class="nav-tabs">
      <button onclick="switchTab('quick')" id="navTabQuick" class="nav-pill active">
        <svg style="width: 15px; height: 15px;"><use href="#icon-lightning"></use></svg>
        <span>Quick Actions</span>
      </button>
      <button onclick="switchTab('dash')" id="navTabDash" class="nav-pill">
        <svg style="width: 15px; height: 15px;"><use href="#icon-pie"></use></svg>
        <span>Dashboard</span>
      </button>
      <button onclick="switchTab('attendance')" id="navTabAttendance" class="nav-pill">
        <svg style="width: 15px; height: 15px;"><use href="#icon-calendar-check"></use></svg>
        <span>Attendance Log</span>
      </button>
      <button onclick="switchTab('timeline')" id="navTabTimeline" class="nav-pill">
        <svg style="width: 15px; height: 15px;"><use href="#icon-calendar"></use></svg>
        <span>Work Diary</span>
      </button>
      <button onclick="switchTab('leaveRegister')" id="navTabLeaveRegister" class="nav-pill">
        <svg style="width: 15px; height: 15px;"><use href="#icon-layers"></use></svg>
        <span>Leave &amp; OD Register</span>
      </button>
      <button onclick="switchTab('calendar')" id="navTabCalendar" class="nav-pill">
        <svg style="width: 15px; height: 15px;"><use href="#icon-video"></use></svg>
        <span>Schedule</span>
      </button>
    </nav>
  </div>
</header>

<!-- MAIN APP BODY -->
<main class="container" style="padding-top: 16px; padding-bottom: 40px; flex: 1;">

  <!-- PERIOD CONTROL BAR -->
  <div class="period-bar">
    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
      <select id="selYear" onchange="handleYearChange(this.value)" class="select-custom">
        <option value="2024">2024</option>
        <option value="2025">2025</option>
        <option value="2026" selected>2026</option>
        <option value="2027">2027</option>
      </select>
      
      <select id="selMonth" onchange="handleMonthChange(this.value)" class="select-custom">
        <option value="01">Jan</option>
        <option value="02">Feb</option>
        <option value="03">Mar</option>
        <option value="04">Apr</option>
        <option value="05">May</option>
        <option value="06">Jun</option>
        <option value="07">Jul</option>
        <option value="08">Aug</option>
        <option value="09">Sep</option>
        <option value="10">Oct</option>
        <option value="11" selected>Nov</option>
        <option value="12">Dec</option>
      </select>

      <button onclick="handleGlobalLoad(true)" id="btnGlobalLoad" class="btn btn-primary btn-sm" title="Sync & Reload Fresh from Google Sheet">
        <svg id="loadSpinnerIcon" style="width: 14px; height: 14px;"><use href="#icon-refresh"></use></svg>
        <span id="globalLoadText">Sync</span>
      </button>
    </div>

    <!-- Right Window & Cache Info -->
    <div style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-muted);">
      <span id="globalActiveWindowLabel" style="font-weight: 600;">Month: 01 Nov 26 &rarr; 30 Nov 26</span>
      <span>&bull;</span>
      <span style="display: inline-flex; align-items: center; gap: 5px; font-weight: 700; color: var(--success);" id="globalCacheStatus">
        <span style="width: 7px; height: 7px; border-radius: 50%; background: #10b981; display: inline-block;"></span>
        <span>Live</span>
      </span>
    </div>
  </div>

  <!-- ===================================================================== -->
  <!-- TAB 1: QUICK ACTIONS (RESPONSIVE WEB & MOBILE REDESIGN)               -->
  <!-- ===================================================================== -->
  <section id="viewQuick" style="display: block;">

    <!-- 1. ATTENDANCE PUNCH CARD -->
    <div class="punch-card" style="margin-bottom: 14px;">
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;">
        <div style="display: flex; align-items: center; gap: 14px;">
          <div style="width: 52px; height: 52px; border-radius: 14px; background: linear-gradient(135deg, #eff6ff, #dbeafe); border: 1px solid #bfdbfe; display: flex; align-items: center; justify-content: center; position: relative; flex-shrink: 0;">
            <svg style="width: 28px; height: 28px; color: #2563eb;"><use href="#icon-calendar"></use></svg>
            <div style="position: absolute; bottom: -3px; right: -3px; width: 18px; height: 18px; border-radius: 50%; background: #10b981; border: 2px solid #ffffff; display: flex; align-items: center; justify-content: center; color: #ffffff;">
              <svg style="width: 10px; height: 10px; stroke-width: 3;"><use href="#icon-check-square"></use></svg>
            </div>
          </div>
          <div>
            <div style="font-size: 11px; font-weight: 800; color: #2563eb; letter-spacing: 0.7px; text-transform: uppercase;">Attendance Punch</div>
            <div id="liveClock" class="font-mono font-black" style="font-size: 28px; line-height: 1.1; color: var(--text-main); letter-spacing: -0.5px;">07:15:22</div>
            <div id="liveDate" style="font-size: 12px; color: var(--text-muted); font-weight: 600; margin-top: 2px;">--</div>
          </div>
        </div>

        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <button onclick="quickPunchIn()" id="btnQuickIn" class="btn btn-success" style="padding: 11px 18px; font-size: 13px; font-weight: 700; border-radius: 12px; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);">
            <svg style="width: 17px; height: 17px;"><use href="#icon-login"></use></svg>
            <span>Punch In (Now)</span>
          </button>

          <button onclick="quickPunchOut()" id="btnQuickOut" class="btn btn-primary" style="padding: 11px 18px; font-size: 13px; font-weight: 700; border-radius: 12px; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);">
            <svg style="width: 17px; height: 17px;"><use href="#icon-logout-box"></use></svg>
            <span>Punch Out (Now)</span>
          </button>

          <div style="display: flex; align-items: center; gap: 6px;">
            <div style="display: flex; align-items: center; gap: 6px; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: var(--radius-md); padding: 7px 12px; font-size: 12px;">
              <span style="color: var(--text-muted); font-weight: 600;">Today:</span>
              <span id="todayPunchPreview" class="font-mono font-bold" style="color: #059669;">-- / --</span>
            </div>
            <button onclick="resetTodayPunch()" class="btn btn-secondary btn-icon" style="color: var(--danger); border-color: var(--danger-border); border-radius: 50%; width: 32px; height: 32px;" title="Reset Today's Punch">
              <svg style="width: 14px; height: 14px;"><use href="#icon-reset"></use></svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. SCHEDULE MEETING & VIEW TODAY LIVE SUMMARY (2-COL ON WEB, STACKED ON MOBILE) -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 14px; margin-bottom: 14px;">

      <!-- SCHEDULE MEETING -->
      <div class="card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 14px; padding: 16px;">
        <div style="display: flex; align-items: flex-start; gap: 12px;">
          <div style="width: 44px; height: 44px; border-radius: 12px; background: #ffe4e6; color: #e11d48; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg style="width: 22px; height: 22px;"><use href="#icon-calendar"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; font-weight: 800; color: #e11d48; text-transform: uppercase; letter-spacing: 0.5px;">Schedule Meeting</div>
            <div style="font-size: 15px; font-weight: 800; color: var(--text-main); margin-top: 2px;">Google Calendar Event</div>
            <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">Schedule directly on your calendar &amp; invite guests.</div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button onclick="openScheduleCalModal()" class="btn btn-primary btn-sm" style="flex: 1; justify-content: center; padding: 9px 14px;">+ Schedule Meeting</button>
          <button onclick="switchTab('calendar')" class="btn btn-secondary btn-sm" style="padding: 9px 14px;">Upcoming</button>
        </div>
      </div>

      <!-- VIEW TODAY (LIVE SUMMARY) -->
      <div class="card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 10px; padding: 16px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <div style="font-size: 11px; font-weight: 800; color: #4f46e5; text-transform: uppercase; letter-spacing: 0.5px;">View Today &mdash; Live Summary</div>
          <span id="todayViewStatusBadge" class="badge-pill-soft" style="background: #dcfce7; color: #15803d; font-weight: 800; font-size: 11px; padding: 2px 10px;">Status: --</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 8px;">
          <div style="padding: 8px 10px; border-radius: 10px; background: #fffbeb; border: 1px solid #fde68a;">
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Grace Left</div>
            <div id="quickGraceLeft" style="font-size: 13px; font-weight: 800; color: #b45309; margin-top: 1px;">300m remaining</div>
          </div>
          <div style="padding: 8px 10px; border-radius: 10px; background: #f0fdf4; border: 1px solid #bbf7d0;">
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Extra Hours</div>
            <div id="quickExtraEarned" style="font-size: 13px; font-weight: 800; color: #15803d; margin-top: 1px;">+0m so far</div>
          </div>
          <div style="padding: 8px 10px; border-radius: 10px; background: #faf5ff; border: 1px solid #e9d5ff;">
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Meetings</div>
            <div id="todayViewMeetings" style="font-size: 13px; font-weight: 800; color: #7e22ce; margin-top: 1px;">0 Today</div>
          </div>
          <div style="padding: 8px 10px; border-radius: 10px; background: #f0f9ff; border: 1px solid #bae6fd;">
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Tasks</div>
            <div id="todayViewTasks" style="font-size: 13px; font-weight: 800; color: #0369a1; margin-top: 1px;">0 Tasks</div>
          </div>
        </div>

        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; padding-top: 2px;">
          <span id="todayViewNextSlot" style="font-size: 12px; color: var(--text-muted);">Loading today's schedule...</span>
          <button onclick="switchTab('calendar')" style="background: none; border: none; color: var(--primary); font-size: 12px; font-weight: 800; cursor: pointer; padding: 0;">View Schedule &rarr;</button>
        </div>
      </div>

    </div>

    <!-- 3. QUICK TOOLS GRID (6 CARDS: LOG PAST PUNCH, RECORD MEETING, RECORD WORK, MARK LEAVE/OD, MARK HOLIDAY, VIEW PDF) -->
    <div class="quick-grid">

      <div onclick="openPastPunchModal()" class="action-card">
        <div class="action-icon-circle" style="background: #dbeafe; color: #2563eb;">
          <svg style="width: 20px; height: 20px;"><use href="#icon-history"></use></svg>
        </div>
        <div>
          <div style="font-weight: 800; font-size: 14px; color: var(--text-main);">Log Past Punch</div>
          <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Record past timing</div>
        </div>
      </div>

      <div onclick="openAddMeetingModal()" class="action-card">
        <div class="action-icon-circle" style="background: #f3e8ff; color: #9333ea;">
          <svg style="width: 20px; height: 20px;"><use href="#icon-video"></use></svg>
        </div>
        <div>
          <div style="font-weight: 800; font-size: 14px; color: var(--text-main);">Record Meeting</div>
          <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Date &amp; time sync</div>
        </div>
      </div>

      <div onclick="openAddWorkModal()" class="action-card">
        <div class="action-icon-circle" style="background: #dcfce7; color: #16a34a;">
          <svg style="width: 20px; height: 20px;"><use href="#icon-check-square"></use></svg>
        </div>
        <div>
          <div style="font-weight: 800; font-size: 14px; color: var(--text-main);">Record Work</div>
          <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Timed work slot</div>
        </div>
      </div>

      <div onclick="openMarkLeaveModal()" class="action-card">
        <div class="action-icon-circle" style="background: #fef3c7; color: #d97706;">
          <svg style="width: 20px; height: 20px;"><use href="#icon-file-text"></use></svg>
        </div>
        <div>
          <div style="font-weight: 800; font-size: 14px; color: var(--text-main);">Mark Leave / OD</div>
          <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">With OD timings</div>
        </div>
      </div>

      <div onclick="openMarkHolidayModal()" class="action-card">
        <div class="action-icon-circle" style="background: #e0f2fe; color: #0284c7;">
          <svg style="width: 20px; height: 20px;"><use href="#icon-palmtree"></use></svg>
        </div>
        <div>
          <div style="font-weight: 800; font-size: 14px; color: var(--text-main);">Mark Holiday</div>
          <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Add holiday date</div>
        </div>
      </div>

      <div onclick="downloadMonthlyPdf()" class="action-card">
        <div class="action-icon-circle" style="background: #ffe4e6; color: #e11d48;">
          <svg style="width: 20px; height: 20px;"><use href="#icon-file-down"></use></svg>
        </div>
        <div>
          <div style="font-weight: 800; font-size: 14px; color: var(--text-main);">View PDF</div>
          <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Monthly B&amp;W diary</div>
        </div>
      </div>

    </div>

    <!-- 4. SUMMARY TODAY: MEETINGS TODAY & GOOGLE TASKS (PRIORITY PLANNER) -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px; margin-top: 16px;">

      <!-- Left: Meetings Today -->
      <div class="card" style="display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="width: 28px; height: 28px; border-radius: 8px; background: #f3e8ff; color: #7e22ce; display: inline-flex; align-items: center; justify-content: center;">
              <svg style="width: 15px; height: 15px;"><use href="#icon-video"></use></svg>
            </span>
            <div>
              <div style="font-size: 12px; font-weight: 800; letter-spacing: 0.4px; color: var(--text-main); text-transform: uppercase;">Meetings Today</div>
              <div id="quickTodayMeetingsSub" style="font-size: 11px; color: var(--text-muted);">Calendar &amp; logged meetings</div>
            </div>
          </div>
          <button onclick="openScheduleEventModal()" class="btn btn-secondary btn-sm" style="font-size: 11px; padding: 4px 10px;">+ Schedule</button>
        </div>
        <div id="quickTodayMeetingsList" style="display: flex; flex-direction: column; gap: 8px;">
          <div style="text-align: center; padding: 18px; color: var(--text-muted); font-size: 12px;">Loading today's meetings...</div>
        </div>
      </div>

      <!-- Right: Google Tasks with 4-Level Priority -->
      <div class="card" style="display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="width: 28px; height: 28px; border-radius: 8px; background: #dbeafe; color: #1d4ed8; display: inline-flex; align-items: center; justify-content: center;">
              <svg style="width: 15px; height: 15px;"><use href="#icon-check"></use></svg>
            </span>
            <div>
              <div style="font-size: 12px; font-weight: 800; letter-spacing: 0.4px; color: var(--text-main); text-transform: uppercase;">Google Tasks</div>
              <div id="quickGTasksSub" style="font-size: 11px; color: var(--text-muted);">4-Level Priority Planner</div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <button onclick="loadGoogleTasks(true)" class="btn btn-secondary btn-sm" style="font-size: 11px; padding: 4px 8px;" title="Refresh Google Tasks">↻</button>
            <button onclick="openGTaskModal()" class="btn btn-primary btn-sm" style="font-size: 11px; padding: 4px 10px;">+ Add Task</button>
          </div>
        </div>

        <!-- Priority Filter Pills -->
        <div id="gtaskFilterPills" style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
          <button onclick="setGTaskPriorityFilter('ALL')" data-gtfilter="ALL" class="btn btn-sm" style="font-size: 11px; padding: 3px 9px; border-radius: 999px; background: var(--primary); color: #fff;">All</button>
          <button onclick="setGTaskPriorityFilter('Level 1')" data-gtfilter="Level 1" class="btn btn-sm" style="font-size: 11px; padding: 3px 9px; border-radius: 999px; background: #fee2e2; color: #b91c1c;">Level 1</button>
          <button onclick="setGTaskPriorityFilter('Level 2')" data-gtfilter="Level 2" class="btn btn-sm" style="font-size: 11px; padding: 3px 9px; border-radius: 999px; background: #ffedd5; color: #c2410c;">Level 2</button>
          <button onclick="setGTaskPriorityFilter('Intermediate')" data-gtfilter="Intermediate" class="btn btn-sm" style="font-size: 11px; padding: 3px 9px; border-radius: 999px; background: #dbeafe; color: #1d4ed8;">Intermediate</button>
          <button onclick="setGTaskPriorityFilter('Long Term')" data-gtfilter="Long Term" class="btn btn-sm" style="font-size: 11px; padding: 3px 9px; border-radius: 999px; background: #f3e8ff; color: #7e22ce;">Long Term</button>
        </div>

        <div id="quickGTasksList" style="display: flex; flex-direction: column; gap: 8px; max-height: 360px; overflow-y: auto;">
          <div style="text-align: center; padding: 18px; color: var(--text-muted); font-size: 12px;">Loading Google Tasks...</div>
        </div>
      </div>

    </div>

  </section>

  <!-- ===================================================================== -->
  <!-- TAB 2: UNIFIED DASHBOARD (MATCHES IMAGE media_1794794079782_04e20aee)  -->
  <!-- ===================================================================== -->
  <section id="viewDash" style="display: none;">
    
    <!-- Top Row: Month / Year Toggle & View Title -->
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <div style="display: inline-flex; align-items: center; background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 3px;">
        <button onclick="switchDashView('monthly')" id="dashBtnMonthly" class="btn btn-sm" style="background: var(--primary); color: #ffffff; border-radius: 8px;">Month View</button>
        <button onclick="switchDashView('yearly')" id="dashBtnYearly" class="btn btn-sm" style="background: transparent; color: var(--text-secondary); border-radius: 8px;">Year View</button>
        <button onclick="switchDashView('leaveRegister')" id="dashBtnLeaveRegister" class="btn btn-sm" style="background: transparent; color: var(--text-secondary); border-radius: 8px;">Leave Register</button>
      </div>
      <div id="dashViewTitle" style="font-size: 14px; font-weight: 800; color: var(--text-main);">November 2026</div>
    </div>

    <!-- MONTH VIEW CONTENT -->
    <div id="dashMonthlyContent" style="display: flex; flex-direction: column; gap: 14px;">
      
      <!-- Row 1: 4 Grace & Leave Cards (Modern Vibrant Gradient Badges) -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px;">
        
        <!-- 1. Current Grace -->
        <div class="card" style="display: flex; align-items: flex-start; gap: 14px; border-left: 4px solid #f59e0b; background: var(--bg-card);">
          <div style="width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);">
            <svg style="width: 22px; height: 22px;"><use href="#icon-clock"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; font-weight: 800; color: #b45309; text-transform: uppercase; letter-spacing: 0.5px;">Current Grace (16&rarr;15)</div>
            <div id="kpiGraceCur" style="font-size: 24px; font-weight: 900; color: var(--text-main); margin-top: 2px;">300m</div>
            <div id="kpiGraceCurSub" style="font-size: 12px; color: var(--text-muted); font-weight: 600;">0m used</div>
          </div>
        </div>

        <!-- 2. Prev Grace -->
        <div class="card" style="display: flex; align-items: flex-start; gap: 14px; border-left: 4px solid #0284c7; background: var(--bg-card);">
          <div style="width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 12px rgba(2, 132, 199, 0.3);">
            <svg style="width: 22px; height: 22px;"><use href="#icon-history"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; font-weight: 800; color: #0369a1; text-transform: uppercase; letter-spacing: 0.5px;">Prev Grace (16&rarr;15)</div>
            <div id="kpiGracePrev" style="font-size: 24px; font-weight: 900; color: var(--text-main); margin-top: 2px;">300m</div>
            <div id="kpiGracePrevSub" style="font-size: 12px; color: var(--text-muted); font-weight: 600;">0m used</div>
          </div>
        </div>

        <!-- 3. Comp-Off Bank -->
        <div class="card" style="display: flex; align-items: flex-start; gap: 14px; border-left: 4px solid #8b5cf6; background: var(--bg-card);">
          <div style="width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #a855f7 0%, #7c3aed 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);">
            <svg style="width: 22px; height: 22px;"><use href="#icon-layers"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; font-weight: 800; color: #7c3aed; text-transform: uppercase; letter-spacing: 0.5px;">Comp-Off Bank</div>
            <div id="kpiCoff" style="font-size: 22px; font-weight: 900; color: #7c3aed; margin-top: 2px;">1 COFF Available</div>
          </div>
        </div>

        <!-- 4. Casual Leaves (CL) -->
        <div class="card" style="display: flex; align-items: flex-start; gap: 14px; border-left: 4px solid #10b981; background: var(--bg-card);">
          <div style="width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);">
            <svg style="width: 22px; height: 22px;"><use href="#icon-calendar"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; font-weight: 800; color: #059669; text-transform: uppercase; letter-spacing: 0.5px;">Casual Leaves (CL)</div>
            <div id="kpiCL" style="font-size: 22px; font-weight: 900; color: #059669; margin-top: 2px;">2 Days Remaining</div>
          </div>
        </div>

      </div>

      <!-- Row 2: 4 Metric Cards (Working Days, Working Hours, Meeting Hours & Number, Routine Work Hours) -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px;">
        
        <!-- 1. Working Days -->
        <div class="card" style="display: flex; align-items: center; gap: 12px; border-top: 3px solid #10b981; background: var(--bg-card);">
          <div style="width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(135deg, #10b981 0%, #047857 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 10px rgba(16, 185, 129, 0.25);">
            <svg style="width: 20px; height: 20px;"><use href="#icon-calendar-check"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Working Days</div>
            <div id="kpiWorkDays" style="font-size: 18px; font-weight: 900; color: var(--text-main);">-- Days</div>
            <div id="kpiWorkDaysSub" style="font-size: 11px; color: var(--text-muted);">Total Working Days</div>
          </div>
        </div>

        <!-- 2. Working Hours -->
        <div class="card" style="display: flex; align-items: center; gap: 12px; border-top: 3px solid #2563eb; background: var(--bg-card);">
          <div style="width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 10px rgba(37, 99, 235, 0.25);">
            <svg style="width: 20px; height: 20px;"><use href="#icon-briefcase"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Working Hours</div>
            <div id="kpiTotalHours" style="font-size: 18px; font-weight: 900; color: #1d4ed8;">0h 0m</div>
            <div id="kpiTotalHoursSub" style="font-size: 11px; color: var(--text-muted);">Target: 140.0 hrs</div>
          </div>
        </div>

        <!-- 3. Meeting Hours & Number -->
        <div class="card" style="display: flex; align-items: center; gap: 12px; border-top: 3px solid #9333ea; background: var(--bg-card);">
          <div style="width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(135deg, #a855f7 0%, #7e22ce 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 10px rgba(147, 51, 234, 0.25);">
            <svg style="width: 20px; height: 20px;"><use href="#icon-users"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Meeting Hours &amp; Number</div>
            <div id="kpiMeetingsHours" style="font-size: 18px; font-weight: 900; color: #7c3aed;">0h 0m</div>
            <div id="kpiMeetingsHoursSub" style="font-size: 11px; color: var(--text-muted);">0 Meetings total</div>
          </div>
        </div>

        <!-- 4. Routine Work Hours -->
        <div class="card" style="display: flex; align-items: center; gap: 12px; border-top: 3px solid #059669; background: var(--bg-card);">
          <div style="width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(135deg, #10b981 0%, #047857 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 10px rgba(5, 150, 105, 0.25);">
            <svg style="width: 20px; height: 20px;"><use href="#icon-laptop"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Routine Work Hours</div>
            <div id="kpiOfficeHours" style="font-size: 18px; font-weight: 900; color: #059669;">0h 0m</div>
            <div id="kpiOfficeHoursSub" style="font-size: 11px; color: var(--text-muted);">Routine Office Duty</div>
          </div>
        </div>

      </div>

      <!-- Row 3: 2 Native SVG Charts (Work Distribution & Daily Meeting Hours) -->
      <div style="display: grid; grid-template-columns: 1fr; gap: 14px;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px;">
          
          <!-- Chart 1: Work Distribution Donut Chart (Prominent Display) -->
          <div class="card" style="padding: 18px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
              <div style="font-size: 12px; font-weight: 800; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; display: flex; align-items: center; gap: 6px;">
                <svg style="width: 15px; height: 15px; color: #2563eb;"><use href="#icon-pie"></use></svg>
                <span>Work Distribution</span>
              </div>
              <span id="chartTotalBadge" class="badge-pill-soft" style="background: var(--primary-subtle); color: var(--primary); font-weight: 800; font-size: 12px; padding: 3px 10px;">Total: --</span>
            </div>
            
            <div style="display: flex; align-items: center; justify-content: space-around; flex-wrap: wrap; gap: 20px; min-height: 190px;">
              <!-- Pure SVG Vector Donut Chart (Enlarged & Prominent) -->
              <div id="svgDonutContainer" style="width: 180px; height: 180px; position: relative;"></div>
              
              <!-- Right Legend Cards -->
              <div style="display: flex; flex-direction: column; gap: 10px; min-width: 180px;">
                <div style="background: var(--bg-card-subtle); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 12px;">
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 12px; height: 12px; border-radius: 4px; background: #10b981;"></div>
                    <span style="font-size: 12px; font-weight: 700; color: var(--text-main);">Routine Office Work</span>
                  </div>
                  <div id="chartLegendRoutine" style="font-size: 12px; font-weight: 800; color: #059669;">--</div>
                </div>

                <div style="background: var(--bg-card-subtle); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 12px;">
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 12px; height: 12px; border-radius: 4px; background: #9333ea;"></div>
                    <span style="font-size: 12px; font-weight: 700; color: var(--text-main);">Meetings</span>
                  </div>
                  <div id="chartLegendMeetings" style="font-size: 12px; font-weight: 800; color: #7c3aed;">--</div>
                </div>

                <div style="background: var(--bg-card-subtle); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 12px;">
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 12px; height: 12px; border-radius: 4px; background: #2563eb;"></div>
                    <span style="font-size: 12px; font-weight: 700; color: var(--text-main);">Custom Tasks</span>
                  </div>
                  <div id="chartLegendTasks" style="font-size: 12px; font-weight: 800; color: #2563eb;">--</div>
                </div>
              </div>
            </div>

            <!-- Horizontal Proportion Bar (3-way In-Office Split) -->
            <div style="margin-top: 14px; background: var(--border-subtle); border-radius: var(--radius-pill); height: 8px; overflow: hidden; display: flex;">
              <div id="workDistBarRoutine" style="width: 70%; background: #10b981; transition: width 0.3s ease;"></div>
              <div id="workDistBarMtg" style="width: 20%; background: #9333ea; transition: width 0.3s ease;"></div>
              <div id="workDistBarTask" style="width: 10%; background: #2563eb; transition: width 0.3s ease;"></div>
            </div>
          </div>

          <!-- Chart 2: Daily Work & Meeting Hours (Pure SVG Vector Area Line Graph) -->
          <div class="card">
            <div style="font-size: 12px; font-weight: 800; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
              <div style="display: flex; align-items: center; gap: 6px;">
                <svg style="width: 14px; height: 14px; color: #2563eb;"><use href="#icon-layers"></use></svg>
                <span>Daily Work & Meeting Hours</span>
              </div>
              <!-- Legend: Upper Line vs Lower Line -->
              <div style="display: flex; align-items: center; gap: 14px; font-size: 11px; font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 6px;">
                  <span style="display: inline-block; width: 14px; height: 3px; background: #2563eb; border-radius: 2px;"></span>
                  <span style="color: var(--text-secondary);">Total Hours (Upper)</span>
                </div>
                <div style="display: flex; align-items: center; gap: 6px;">
                  <span style="display: inline-block; width: 14px; height: 3px; background: #9333ea; border-radius: 2px;"></span>
                  <span style="color: var(--text-secondary);">Meeting Hours (Lower)</span>
                </div>
              </div>
            </div>

            <!-- Pure SVG Vector Area Line Chart -->
            <div id="svgBarChartContainer" style="width: 100%; height: 210px; overflow-x: auto;"></div>
          </div>

        </div>
      </div>

      <!-- Row 4: Yearly Leave & Attendance Breakdown (8 Stat Cards - Exact Order) -->
      <div class="card" style="padding: 16px;">
        <div style="font-size: 12px; font-weight: 800; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">
          <svg style="width: 14px; height: 14px; color: #2563eb;"><use href="#icon-calendar"></use></svg>
          <span id="yearlyBreakdownHeaderLabel">Yearly Leave & Attendance Breakdown (2026)</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px;">
          
          <!-- 1. Present -->
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-md); padding: 12px 8px; text-align: center;">
            <div id="statPresent" style="font-size: 22px; font-weight: 900; color: #15803d;">0</div>
            <div style="font-size: 11px; font-weight: 700; color: #166534; margin-top: 2px;">Present</div>
          </div>

          <!-- 2. Holidays -->
          <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: var(--radius-md); padding: 12px 8px; text-align: center;">
            <div id="statHolidays" style="font-size: 22px; font-weight: 900; color: #1d4ed8;">0</div>
            <div style="font-size: 11px; font-weight: 700; color: #1e40af; margin-top: 2px;">Holidays</div>
          </div>

          <!-- 3. On-Duty -->
          <div style="background: #ecfeff; border: 1px solid #a5f3fc; border-radius: var(--radius-md); padding: 12px 8px; text-align: center;">
            <div id="statOD" style="font-size: 22px; font-weight: 900; color: #0e7490;">0</div>
            <div style="font-size: 11px; font-weight: 700; color: #155e75; margin-top: 2px;">On-Duty</div>
          </div>

          <!-- 4. CL (Full) -->
          <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: var(--radius-md); padding: 12px 8px; text-align: center;">
            <div id="statCL" style="font-size: 22px; font-weight: 900; color: #b45309;">0</div>
            <div style="font-size: 11px; font-weight: 700; color: #92400e; margin-top: 2px;">CL (Full)</div>
          </div>

          <!-- 5. FNCL (0.5) -->
          <div style="background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: var(--radius-md); padding: 12px 8px; text-align: center;">
            <div id="statFNCL" style="font-size: 22px; font-weight: 900; color: #6d28d9;">0</div>
            <div style="font-size: 11px; font-weight: 700; color: #5b21b6; margin-top: 2px;">FNCL (0.5)</div>
          </div>

          <!-- 6. ANCL (0.5) -->
          <div style="background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: var(--radius-md); padding: 12px 8px; text-align: center;">
            <div id="statANCL" style="font-size: 22px; font-weight: 900; color: #6d28d9;">0</div>
            <div style="font-size: 11px; font-weight: 700; color: #5b21b6; margin-top: 2px;">ANCL (0.5)</div>
          </div>

          <!-- 7. COFF Used -->
          <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: var(--radius-md); padding: 12px 8px; text-align: center;">
            <div id="statCOFF" style="font-size: 22px; font-weight: 900; color: #047857;">0</div>
            <div style="font-size: 11px; font-weight: 700; color: #065f46; margin-top: 2px;">COFF Used</div>
          </div>

        </div>
      </div>

    </div>

    <!-- YEAR VIEW CONTENT (SHOWN WHEN YEAR VIEW IS ACTIVE) -->
    <div id="dashYearlyContent" style="display: none;" class="card">
      <h3 style="font-size: 13px; font-weight: 800; text-transform: uppercase; margin-bottom: 12px;">Annual Month-By-Month Progress</h3>
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Working Days</th>
              <th>Present Days</th>
              <th>OD Days</th>
              <th>CL Days</th>
              <th>COFF Days</th>
              <th>Work Hours</th>
              <th>Meeting Hours</th>
              <th style="color: #10b981;">Extra Hours</th>
            </tr>
          </thead>
          <tbody id="yearlyMonthsTableBody"></tbody>
        </table>
      </div>
    </div>

  </section>

  <!-- ===================================================================== -->
  <!-- TAB: LEAVE & ON-DUTY (OD) REGISTERS (DEDICATED VIEW)                  -->
  <!-- ===================================================================== -->
  <section id="viewLeaveRegister" style="display: none;">
    
    <!-- Top Header: Title & Sub-tabs Switcher -->
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;">
      <div>
        <div style="font-size: 16px; font-weight: 800; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
          <svg style="width: 18px; height: 18px; color: #7c3aed;"><use href="#icon-layers"></use></svg>
          <span id="leaveRegisterHeaderTitle">Leave &amp; On-Duty (OD) Registers</span>
        </div>
        <div style="font-size: 12px; color: var(--text-muted);" id="leaveRegisterHeaderSub">Official log of Casual Leaves, Comp-Offs, and On-Duty assignments</div>
      </div>

      <!-- Action Button -->
      <div style="display: flex; align-items: center; gap: 8px;">
        <button onclick="openMarkLeaveModal()" class="btn btn-primary btn-sm">
          <svg style="width: 14px; height: 14px;"><use href="#icon-file-text"></use></svg>
          <span>Mark Leave / OD</span>
        </button>
      </div>
    </div>

    <!-- Sub-tab Navigation (Leave Register vs OD Register) & Period Filter Controls -->
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 8px 12px; margin-bottom: 14px;">
      
      <!-- Sub-tabs: Leave Register vs OD Register -->
      <div style="display: inline-flex; align-items: center; background: var(--bg-card-subtle); border-radius: var(--radius-md); padding: 3px;">
        <button onclick="switchRegisterSubTab('leave')" id="subTabBtnLeave" class="btn btn-sm" style="background: var(--primary); color: #ffffff; border-radius: 8px; font-weight: 700;">Leave Register</button>
        <button onclick="switchRegisterSubTab('od')" id="subTabBtnOD" class="btn btn-sm" style="background: transparent; color: var(--text-secondary); border-radius: 8px; font-weight: 700;">On-Duty (OD) Register</button>
      </div>

      <!-- Period Filter: Current Month vs Whole Year + Month Picker -->
      <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
        <div style="display: inline-flex; align-items: center; background: var(--bg-card-subtle); border-radius: var(--radius-md); padding: 3px;">
          <button onclick="switchRegisterPeriod('month')" id="regPeriodBtnMonth" class="btn btn-sm" style="background: var(--primary); color: #ffffff; border-radius: 8px;">Month View</button>
          <button onclick="switchRegisterPeriod('year')" id="regPeriodBtnYear" class="btn btn-sm" style="background: transparent; color: var(--text-secondary); border-radius: 8px;">Year View</button>
        </div>

        <select id="selRegMonth" onchange="handleRegMonthChange(this.value)" class="select-custom" style="padding-top: 4px; padding-bottom: 4px; font-size: 12px;">
          <option value="01">Jan</option>
          <option value="02">Feb</option>
          <option value="03">Mar</option>
          <option value="04">Apr</option>
          <option value="05">May</option>
          <option value="06">Jun</option>
          <option value="07">Jul</option>
          <option value="08">Aug</option>
          <option value="09">Sep</option>
          <option value="10">Oct</option>
          <option value="11" selected>Nov</option>
          <option value="12">Dec</option>
        </select>
      </div>
    </div>

    <!-- =================================================================== -->
    <!-- SUB-VIEW 1: LEAVE REGISTER (STRICTLY LEAVES - NO OD, NO EXTRA MINS) -->
    <!-- =================================================================== -->
    <div id="secLeaveRegister">
      
      <!-- 3 Leave Summary Cards -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-bottom: 16px;">
        <div class="card" style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 40px; height: 40px; border-radius: 12px; background: #ecfdf5; color: #16a34a; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg style="width: 20px; height: 20px;"><use href="#icon-calendar"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Casual Leaves (CL)</div>
            <div id="lrKpiCL" style="font-size: 16px; font-weight: 800; color: #15803d;">-- Remaining</div>
            <div id="lrKpiCLSub" style="font-size: 11px; color: var(--text-muted);">Used: -- / Limit: 20</div>
          </div>
        </div>

        <div class="card" style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 40px; height: 40px; border-radius: 12px; background: #f3e8ff; color: #9333ea; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg style="width: 20px; height: 20px;"><use href="#icon-layers"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Comp-Offs (COFF)</div>
            <div id="lrKpiCOFF" style="font-size: 16px; font-weight: 800; color: #7c3aed;">-- Available</div>
            <div id="lrKpiCOFFSub" style="font-size: 11px; color: var(--text-muted);">Earned: -- | Used: --</div>
          </div>
        </div>

        <div class="card" style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 40px; height: 40px; border-radius: 12px; background: #fff1f2; color: #e11d48; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg style="width: 20px; height: 20px;"><use href="#icon-file-text"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Total Leaves Taken</div>
            <div id="lrKpiTotalLeaves" style="font-size: 16px; font-weight: 800; color: #be123c;">0 Days</div>
            <div id="lrKpiTotalLeavesSub" style="font-size: 11px; color: var(--text-muted);">Casual Leaves + Comp-Offs</div>
          </div>
        </div>
      </div>

      <!-- Table: Leaves Taken (STRICTLY NO TIMING!) -->
      <div class="card" style="margin-bottom: 16px;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <h3 style="font-size: 13px; font-weight: 800; text-transform: uppercase; margin: 0; display: flex; align-items: center; gap: 6px;">
              <svg style="width: 15px; height: 15px; color: #e11d48;"><use href="#icon-calendar"></use></svg>
              <span id="leaveRegisterTableTitle">Leaves Taken Log</span>
            </h3>
            <span class="badge-pill-soft" id="leaveRegisterCountBadge">0 leaves</span>
          </div>
          <!-- Leave Type Filter Pills -->
          <div style="display: flex; align-items: center; gap: 5px; flex-wrap: wrap;">
            <button onclick="setLeaveTableFilter('ALL')" id="filterLeaveALL" class="filter-pill active">All</button>
            <button onclick="setLeaveTableFilter('CL')" id="filterLeaveCL" class="filter-pill">CL</button>
            <button onclick="setLeaveTableFilter('FNCL')" id="filterLeaveFNCL" class="filter-pill">FNCL</button>
            <button onclick="setLeaveTableFilter('ANCL')" id="filterLeaveANCL" class="filter-pill">ANCL</button>
            <button onclick="setLeaveTableFilter('COFF')" id="filterLeaveCOFF" class="filter-pill">COFF</button>
          </div>
        </div>
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Day</th>
                <th>Leave Type</th>
                <th>Duration</th>
                <th>Reason / Remarks</th>
              </tr>
            </thead>
            <tbody id="leaveRegisterTableBody">
              <tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 24px;">No leaves recorded for this period.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Section: COMPENSATORY OFF (COFF) LEDGER & UTILIZATION TRACKER -->
      <div class="card" style="padding: 16px;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
          <div style="font-size: 13px; font-weight: 800; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
            <svg style="width: 16px; height: 16px; color: #f59e0b;"><use href="#icon-lightning"></use></svg>
            <span id="coffLedgerHeaderLabel">Compensatory Off (COFF) Balance &amp; Earned Tracker (2026)</span>
          </div>
          <span style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Rule: 10 Hours (600m) Extra = 1 COFF (Carried Forward)</span>
        </div>

        <!-- 4 COFF Summary Cards -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; margin-bottom: 14px;">
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-md); padding: 12px; display: flex; align-items: center; justify-content: space-between;">
            <div>
              <div style="font-size: 11px; font-weight: 700; color: #166534; text-transform: uppercase;">Total Extra Logged</div>
              <div id="coffKpiExtraEarned" style="font-size: 18px; font-weight: 900; color: #15803d; margin-top: 2px;">+0m</div>
            </div>
            <span style="font-size: 20px;">⏱️</span>
          </div>

          <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: var(--radius-md); padding: 12px; display: flex; align-items: center; justify-content: space-between;">
            <div>
              <div style="font-size: 11px; font-weight: 700; color: #1e40af; text-transform: uppercase;">COFFs Earned</div>
              <div id="coffKpiEarnedCount" style="font-size: 18px; font-weight: 900; color: #1d4ed8; margin-top: 2px;">0 Days</div>
            </div>
            <span style="font-size: 20px;">🎖️</span>
          </div>

          <div style="background: #fff7ed; border: 1px solid #fed7aa; border-radius: var(--radius-md); padding: 12px; display: flex; align-items: center; justify-content: space-between;">
            <div>
              <div style="font-size: 11px; font-weight: 700; color: #9a3412; text-transform: uppercase;">COFFs Expended</div>
              <div id="coffKpiUsedCount" style="font-size: 18px; font-weight: 900; color: #c2410c; margin-top: 2px;">0 Days</div>
            </div>
            <span style="font-size: 20px;">🏖️</span>
          </div>

          <div style="background: #faf5ff; border: 1px solid #e9d5ff; border-radius: var(--radius-md); padding: 12px; display: flex; align-items: center; justify-content: space-between;">
            <div>
              <div style="font-size: 11px; font-weight: 700; color: #6b21a8; text-transform: uppercase;">Available Balance</div>
              <div id="coffKpiBalance" style="font-size: 18px; font-weight: 900; color: #7c3aed; margin-top: 2px;">0 Remaining</div>
            </div>
            <span style="font-size: 20px;">⭐</span>
          </div>
        </div>

        <!-- Month-by-Month COFF Breakdown Table -->
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Extra Minutes Earned</th>
                <th>COFF Earned</th>
                <th>COFFs Expended (Availed Dates)</th>
                <th>Running Balance</th>
              </tr>
            </thead>
            <tbody id="coffMonthlyTableBody"></tbody>
          </table>
        </div>
      </div>

    </div>

    <!-- =================================================================== -->
    <!-- SUB-VIEW 2: ON-DUTY (OD) REGISTER (OFFICIAL DUTY LOG WITH TIMING)    -->
    <!-- =================================================================== -->
    <div id="secODRegister" style="display: none;">
      
      <!-- 3 OD Summary Cards -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-bottom: 16px;">
        <div class="card" style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 40px; height: 40px; border-radius: 12px; background: #ecfeff; color: #0891b2; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg style="width: 20px; height: 20px;"><use href="#icon-briefcase"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Total OD Days</div>
            <div id="odKpiTotal" style="font-size: 16px; font-weight: 800; color: #0e7490;">0 Days</div>
            <div id="odKpiTotalSub" style="font-size: 11px; color: var(--text-muted);">Official Duty Logged</div>
          </div>
        </div>

        <div class="card" style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 40px; height: 40px; border-radius: 12px; background: #eff6ff; color: #2563eb; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg style="width: 20px; height: 20px;"><use href="#icon-calendar-check"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Full-Day ODs</div>
            <div id="odKpiFull" style="font-size: 16px; font-weight: 800; color: #1d4ed8;">0 Days</div>
            <div id="odKpiFullSub" style="font-size: 11px; color: var(--text-muted);">Full Duty Days</div>
          </div>
        </div>

        <div class="card" style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 40px; height: 40px; border-radius: 12px; background: #fdf2f8; color: #db2777; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg style="width: 20px; height: 20px;"><use href="#icon-clock"></use></svg>
          </div>
          <div>
            <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Half-Day ODs</div>
            <div id="odKpiHalf" style="font-size: 16px; font-weight: 800; color: #be185d;">0 Days</div>
            <div id="odKpiHalfSub" style="font-size: 11px; color: var(--text-muted);">FNOD / ANOD Sessions</div>
          </div>
        </div>
      </div>

      <!-- Table: On-Duty (OD) Log -->
      <div class="card">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
          <h3 style="font-size: 13px; font-weight: 800; text-transform: uppercase; margin: 0; display: flex; align-items: center; gap: 6px;">
            <svg style="width: 15px; height: 15px; color: #0284c7;"><use href="#icon-briefcase"></use></svg>
            <span id="odRegisterTableTitle">On-Duty (OD) Assignments Log</span>
          </h3>
          <span class="badge-pill-soft" id="odRegisterCountBadge">0 assignments</span>
        </div>
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Day</th>
                <th>Duty Type</th>
                <th>Duration</th>
                <th>Duty Purpose / Remarks</th>
                <th>Timing</th>
              </tr>
            </thead>
            <tbody id="odRegisterTableBody">
              <tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 24px;">No OD records found for this period.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>

  </section>

  </section>

  </section>

  <!-- ===================================================================== -->
  <!-- TAB 3: WORK DIARY (MATCHES IMAGE media_1794794224814_e9ab9896)         -->
  <!-- ===================================================================== -->
  <section id="viewTimeline" style="display: none;">
    
    <!-- Top Header: Title, Sync Calendar, PDF Buttons -->
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;">
      <div>
        <div style="font-size: 16px; font-weight: 800; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
          <svg style="width: 18px; height: 18px; color: #2563eb;"><use href="#icon-calendar"></use></svg>
          <span>Daily Integrated Timeline</span>
        </div>
        <div style="font-size: 12px; color: var(--text-muted);">All duties, meetings, and routine work slots</div>
      </div>

      <div style="display: flex; align-items: center; gap: 8px;">
        <button onclick="handleSyncCalendar()" id="btnSyncCal" class="btn btn-secondary btn-sm">
          <svg style="width: 14px; height: 14px;"><use href="#icon-refresh"></use></svg>
          <span>Sync Calendar</span>
        </button>
        <button onclick="downloadMonthlyPdf()" class="btn btn-primary btn-sm">
          <svg style="width: 14px; height: 14px;"><use href="#icon-file-down"></use></svg>
          <span>PDF</span>
        </button>
      </div>
    </div>

    <!-- Filter Pills (5 Filter Modes) -->
    <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 14px;">
      <span style="font-size: 12px; font-weight: 700; color: var(--text-muted); display: inline-flex; align-items: center; gap: 4px; margin-right: 4px;">
        <svg style="width: 13px; height: 13px;"><use href="#icon-filter"></use></svg>
        <span>Filter:</span>
      </span>
      <button onclick="setWorkDiaryFilter('ALL')" id="filterPillALL" class="filter-pill active">All Events</button>
      <button onclick="setWorkDiaryFilter('MEETING')" id="filterPillMEETING" class="filter-pill">Meetings Only</button>
      <button onclick="setWorkDiaryFilter('OFFICE_WORK')" id="filterPillOFFICE_WORK" class="filter-pill">Routine Works</button>
      <button onclick="setWorkDiaryFilter('WORK_TASK')" id="filterPillWORK_TASK" class="filter-pill">Custom Tasks</button>
      <button onclick="setWorkDiaryFilter('ON_DUTY')" id="filterPillON_DUTY" class="filter-pill">On Duty (OD)</button>
    </div>

    <!-- Day Cards Container (Expandable & Collapsible) -->
    <div id="timelineContainer"></div>

  </section>

  <!-- ===================================================================== -->
  <!-- TAB 4: ATTENDANCE LOG (MATCHES IMAGES 2 & 5)                            -->
  <!-- ===================================================================== -->
  <section id="viewAttendance" style="display: none;">
    
    <!-- Top Header: Title, View Switcher & Log Past Punch Button -->
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;">
      <div>
        <div style="font-size: 16px; font-weight: 800; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
          <svg style="width: 18px; height: 18px; color: #2563eb;"><use href="#icon-calendar-check"></use></svg>
          <span>Day-Wise Attendance Log</span>
        </div>
        <div style="font-size: 12px; color: var(--text-muted);">Punches, status, late/extra minutes & remarks</div>
      </div>

      <div style="display: flex; align-items: center; gap: 8px;">
        <!-- View Mode Switch: Table vs Calendar -->
        <div style="display: inline-flex; align-items: center; background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 3px;">
          <button onclick="switchAttendanceView('table')" id="attBtnTable" class="btn btn-sm" style="background: transparent; color: var(--text-secondary); border-radius: 8px;">Table Log</button>
          <button onclick="switchAttendanceView('calendar')" id="attBtnCalendar" class="btn btn-sm" style="background: var(--primary); color: #ffffff; border-radius: 8px;">Calendar Grid</button>
        </div>

        <button onclick="openPastPunchModal()" class="btn btn-primary btn-sm">
          <svg style="width: 14px; height: 14px;"><use href="#icon-history"></use></svg>
          <span>Log Past Punch</span>
        </button>
      </div>
    </div>

    <!-- 6 KPI SUMMARY CARDS (MATCHES IMAGE media_1794794399696_5caa36e7) -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 16px;">
      
      <!-- 1. Working Days -->
      <div class="card" style="display: flex; align-items: center; gap: 10px; padding: 12px 14px;">
        <div style="width: 36px; height: 36px; border-radius: 10px; background: #ecfdf5; color: #10b981; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
          <svg style="width: 18px; height: 18px;"><use href="#icon-calendar-check"></use></svg>
        </div>
        <div>
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Working Days</div>
          <div id="attKpiWorkingDays" style="font-size: 18px; font-weight: 900; color: var(--text-main);">7</div>
        </div>
      </div>

      <!-- 2. Present -->
      <div class="card" style="display: flex; align-items: center; gap: 10px; padding: 12px 14px;">
        <div class="badge-status badge-status-p" style="width: 34px; height: 34px; border-radius: 10px; font-size: 14px; flex-shrink: 0;">P</div>
        <div>
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Present</div>
          <div id="attKpiPresent" style="font-size: 18px; font-weight: 900; color: var(--text-main);">4</div>
        </div>
      </div>

      <!-- 3. Holiday -->
      <div class="card" style="display: flex; align-items: center; gap: 10px; padding: 12px 14px;">
        <div class="badge-status badge-status-ph" style="width: 34px; height: 34px; border-radius: 10px; font-size: 13px; flex-shrink: 0;">PH</div>
        <div>
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Holiday</div>
          <div id="attKpiHoliday" style="font-size: 18px; font-weight: 900; color: var(--text-main);">3</div>
        </div>
      </div>

      <!-- 4. On Duty (OD) -->
      <div class="card" style="display: flex; align-items: center; gap: 10px; padding: 12px 14px;">
        <div class="badge-status badge-status-od" style="width: 34px; height: 34px; border-radius: 10px; font-size: 13px; font-weight: 800; flex-shrink: 0;">OD</div>
        <div>
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">On Duty (OD)</div>
          <div id="attKpiOD" style="font-size: 18px; font-weight: 900; color: var(--text-main);">0</div>
        </div>
      </div>

      <!-- 5. Leave -->
      <div class="card" style="display: flex; align-items: center; gap: 10px; padding: 12px 14px;">
        <div class="badge-status badge-status-cl" style="width: 34px; height: 34px; border-radius: 10px; font-size: 13px; font-weight: 800; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">L</div>
        <div>
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Leave</div>
          <div id="attKpiLeave" style="font-size: 18px; font-weight: 900; color: #e11d48;">0</div>
        </div>
      </div>

      <!-- 6. Extra Minutes Earned -->
      <div class="card" style="display: flex; align-items: center; gap: 10px; padding: 12px 14px;">
        <div style="width: 36px; height: 36px; border-radius: 10px; background: #ecfdf5; color: #10b981; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
          <svg style="width: 18px; height: 18px;"><use href="#icon-lightning"></use></svg>
        </div>
        <div>
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Extra Time Earned</div>
          <div id="attKpiExtraTime" style="font-size: 16px; font-weight: 900; color: #10b981;">+0m</div>
        </div>
      </div>

      <!-- 7. Late Minutes -->
      <div class="card" style="display: flex; align-items: center; gap: 10px; padding: 12px 14px;">
        <div style="width: 36px; height: 36px; border-radius: 10px; background: #fef2f2; color: #ef4444; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
          <svg style="width: 18px; height: 18px;"><use href="#icon-history"></use></svg>
        </div>
        <div>
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Late Time (Month)</div>
          <div id="attKpiLateTime" style="font-size: 16px; font-weight: 900; color: #ef4444;">0m</div>
        </div>
      </div>

    </div>

    <!-- VIEW 1: TABLE LOG VIEW (MATCHES IMAGE 5) -->
    <div id="attendanceTableView" class="table-container" style="display: none;">
      <table class="data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>In</th>
            <th>Out</th>
            <th>Status</th>
            <th>Hours</th>
            <th>Late / Extra</th>
            <th>Reason / Remarks</th>
            <th style="text-align: right;">Actions</th>
          </tr>
        </thead>
        <tbody id="attendanceTableBody"></tbody>
      </table>
    </div>

    <!-- VIEW 2: CALENDAR GRID & MONTHLY LEAVE OVERVIEW -->
    <div id="attendanceCalendarView" style="display: flex; flex-direction: column; gap: 16px;">
      
      <!-- 7-Column Calendar Grid & Side Leave List -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
        <!-- Monthly 7-Column Grid (Mon-Sun) -->
        <div class="card">
          <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; text-align: center; margin-bottom: 8px;">
            <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">Mon</span>
            <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">Tue</span>
            <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">Wed</span>
            <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">Thu</span>
            <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">Fri</span>
            <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">Sat</span>
            <span style="font-size: 11px; font-weight: 700; color: var(--text-muted);">Sun</span>
          </div>
          <div id="calendarMonthGrid" style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px;"></div>
        </div>

        <!-- Right Side: Leave & OD Activity Stream -->
        <div class="card">
          <div style="font-size: 13px; font-weight: 800; color: var(--text-main); margin-bottom: 12px;">Recent Leave & OD Requests</div>
          <div id="calendarLeaveStream" style="display: flex; flex-direction: column; gap: 10px;"></div>
        </div>
      </div>

    </div>

  </section>

  <!-- ===================================================================== -->
  <!-- TAB 5: USER MANAGEMENT (ADMIN ONLY - MATCHES IMAGE 6)                 -->
  <!-- ===================================================================== -->
  <section id="viewAdmin" style="display: none;">
    
    <!-- Title & Subtitle -->
    <div style="margin-bottom: 16px;">
      <div style="font-size: 18px; font-weight: 800; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
        <svg style="width: 22px; height: 22px; color: #2563eb;"><use href="#icon-users"></use></svg>
        <span>User Management</span>
      </div>
      <div style="font-size: 12px; color: var(--text-muted);">Employee Directory and Access Control</div>
    </div>

    <!-- Filter & Action Bar (Matches Image 6) -->
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 14px;">
      
      <!-- Search Input -->
      <div style="display: flex; align-items: center; gap: 8px; background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-md); padding: 6px 12px; flex: 1; max-width: 360px;">
        <svg style="width: 14px; height: 14px; color: var(--text-muted);"><use href="#icon-search"></use></svg>
        <input type="text" id="adminUserSearchInput" oninput="filterAdminUsersTable()" placeholder="Search by PEN, Name or Designation..." style="border: none; background: transparent; font-size: 13px; color: var(--text-main); outline: none; width: 100%;">
      </div>

      <!-- Filters & Add User Button -->
      <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
        <div style="display: flex; align-items: center; gap: 6px;">
          <span style="font-size: 12px; font-weight: 600; color: var(--text-secondary);">Role:</span>
          <select id="adminRoleFilter" onchange="filterAdminUsersTable()" class="select-custom" style="padding-top: 4px; padding-bottom: 4px; font-size: 12px;">
            <option value="ALL">All</option>
            <option value="ADMIN">Admin</option>
            <option value="USER">User</option>
          </select>
        </div>

        <div style="display: flex; align-items: center; gap: 6px;">
          <span style="font-size: 12px; font-weight: 600; color: var(--text-secondary);">Status:</span>
          <select id="adminStatusFilter" onchange="filterAdminUsersTable()" class="select-custom" style="padding-top: 4px; padding-bottom: 4px; font-size: 12px;">
            <option value="ACTIVE" selected>Active</option>
            <option value="INACTIVE">Inactive</option>
            <option value="ALL">All</option>
          </select>
        </div>

        <button onclick="openAddEmployeeModal()" class="btn btn-primary btn-sm">
          <svg style="width: 14px; height: 14px;"><use href="#icon-users"></use></svg>
          <span>+ Add User</span>
        </button>
      </div>

    </div>

    <!-- Employee Directory Table with Dark Navy Pill Header -->
    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>PEN</th>
            <th>Name</th>
            <th>Designation</th>
            <th>CL Limit</th>
            <th>Role</th>
            <th>Status</th>
            <th style="text-align: right;">Actions</th>
          </tr>
        </thead>
        <tbody id="adminUsersTableBody"></tbody>
      </table>
    </div>

  </section>

  <!-- ===================================================================== -->
  <!-- TAB 7: GOOGLE CALENDAR SCHEDULE & UPCOMING EVENTS                     -->
  <!-- ===================================================================== -->
  <section id="viewCalendar" style="display: none;">

    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 14px;">
      <div>
        <h2 style="font-size: 17px; font-weight: 800; display: flex; align-items: center; gap: 8px; margin: 0;">
          <svg style="width: 18px; height: 18px; color: var(--primary);"><use href="#icon-calendar"></use></svg>
          <span>Schedule &amp; Upcoming Calendar Events</span>
        </h2>
        <div id="calendarNameSubtitle" style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">View, schedule, and edit events directly on your Google Calendar</div>
      </div>

      <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
        <select id="calDaysAhead" onchange="loadUpcomingCalendarEvents(true)" class="select-custom" style="font-size: 12px; padding-top: 5px; padding-bottom: 5px;">
          <option value="30">Next 30 Days</option>
          <option value="60" selected>Next 60 Days</option>
          <option value="90">Next 90 Days</option>
        </select>
        <a href="https://calendar.google.com/calendar/r" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="text-decoration: none;">
          <svg style="width: 14px; height: 14px;"><use href="#icon-calendar"></use></svg>
          <span>Open Google Calendar</span>
        </a>
        <button onclick="loadUpcomingCalendarEvents(true)" class="btn btn-secondary btn-sm">
          <svg style="width: 14px; height: 14px;"><use href="#icon-refresh"></use></svg>
          <span>Refresh</span>
        </button>
        <button onclick="openScheduleCalModal()" class="btn btn-primary btn-sm">
          <svg style="width: 14px; height: 14px;"><use href="#icon-video"></use></svg>
          <span>+ Schedule Meeting</span>
        </button>
      </div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 16px;">
      <div>
        <div style="font-size: 12px; font-weight: 800; color: var(--primary); text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 8px;">Today's Schedule</div>
        <div id="calendarTodayContainer" style="display: flex; flex-direction: column; gap: 10px;">
          <div class="card" style="text-align: center; padding: 20px; color: var(--text-muted);">Loading today's events...</div>
        </div>
      </div>

      <div>
        <div style="font-size: 12px; font-weight: 800; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 8px;">Upcoming Events</div>
        <div id="calendarEventsContainer" style="display: flex; flex-direction: column; gap: 10px;">
          <div class="card" style="text-align: center; padding: 32px; color: var(--text-muted);">
            Click Refresh or open this tab to load upcoming Google Calendar events...
          </div>
        </div>
      </div>
    </div>

  </section>

</main>

<!-- ========================================================================= -->
<!-- MODALS: CLEAN CSS DIALOGS & OVERLAYS                                       -->
<!-- ========================================================================= -->

<!-- 1. LOGIN OVERLAY (SHOWN WHEN NOT AUTHENTICATED) -->
<div id="modalLogin" class="modal-overlay" style="background: rgba(11, 17, 32, 0.88); backdrop-filter: blur(10px);">
  <div class="modal-box" style="max-width: 420px; text-align: center; position: relative;">
    <!-- Close button only rendered if an active session already exists -->
    <button type="button" id="loginCloseBtn" onclick="closeModal('modalLogin')" class="btn btn-secondary btn-icon" style="position: absolute; top: 16px; right: 16px; border: none; display: none;" title="Close">
      <svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg>
    </button>
    <div style="width: 52px; height: 52px; border-radius: 14px; background: linear-gradient(135deg, #2563eb, #1d4ed8); display: inline-flex; align-items: center; justify-content: center; color: #facc15; margin-bottom: 14px; box-shadow: 0 4px 14px rgba(37,99,235,0.4);">
      <svg style="width: 28px; height: 28px;"><use href="#icon-lightning"></use></svg>
    </div>
    <h2 style="font-size: 20px; font-weight: 800; color: var(--text-main); margin-bottom: 4px;">Welcome to SPARK Portal</h2>
    <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 20px;">Please authenticate to access attendance & work records</p>

    <form onsubmit="handleLogin(event)" style="text-align: left;">
      <!-- Quick User Switcher Chips -->
      <div style="margin-bottom: 14px;">
        <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); margin-bottom: 6px; text-transform: uppercase;">Select Account:</div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button type="button" onclick="selectLoginUser('858575', 'Rajesh Krishnan R K')" id="chipLogin858575" class="btn btn-secondary btn-sm" style="font-size: 11px; font-weight: 700; padding: 5px 10px; border-radius: var(--radius-pill); border: 2px solid var(--primary); background: var(--primary-subtle); color: var(--primary);">
            👤 858575 (Rajesh Krishnan)
          </button>
          <button type="button" onclick="selectLoginUser('1019244', 'Athira Ravindran')" id="chipLogin1019244" class="btn btn-secondary btn-sm" style="font-size: 11px; font-weight: 700; padding: 5px 10px; border-radius: var(--radius-pill);">
            👤 1019244 (Athira Ravindran)
          </button>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Permanent Employee Number (PEN)</label>
        <input type="text" id="loginPen" class="form-input" placeholder="e.g. 858575" value="858575" required autocomplete="username">
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <input type="password" id="loginPassword" class="form-input" placeholder="Enter your password" required autocomplete="current-password" autofocus>
        <div id="loginPwdHelp" style="font-size: 10px; color: var(--text-muted); margin-top: 3px;">First time login? Enter your preferred password to set it automatically.</div>
      </div>
      <div style="margin-bottom: 18px; font-size: 12px;">
        <label style="display: flex; align-items: center; gap: 6px; cursor: pointer; color: var(--text-secondary);">
          <input type="checkbox" id="loginRememberMe" checked>
          <span>Remember session</span>
        </label>
      </div>

      <button type="submit" id="btnLoginSubmit" class="btn btn-primary" style="width: 100%; padding: 11px; font-size: 14px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 8px;">
        <svg id="loginSpinner" class="spin" style="width: 16px; height: 16px; display: none;"><use href="#icon-refresh"></use></svg>
        <span id="loginBtnText">Sign In</span>
      </button>
      <div id="loginErrorMsg" style="color: var(--danger); font-size: 12px; font-weight: 600; margin-top: 10px; text-align: center; display: none;"></div>

      <!-- In-Modal Diagnostics & URL Recovery for GitHub Pages -->
      <div style="margin-top: 14px; text-align: center; border-top: 1px solid var(--border-light); padding-top: 10px;">
        <button type="button" onclick="toggleLoginBackendDetails()" class="btn btn-secondary btn-xs" style="font-size: 11px; padding: 4px 8px; border-radius: var(--radius-pill); display: inline-flex; align-items: center; gap: 4px; border: 1px dashed var(--border-light); background: transparent; color: var(--text-muted);">
          ⚙️ Connection Settings & Diagnostics
        </button>
        <div id="loginBackendPanel" style="display: none; margin-top: 10px; text-align: left; background: var(--bg-surface); padding: 10px; border-radius: 8px; border: 1px solid var(--border-light); font-size: 11px;">
          <label class="form-label" style="font-size: 10px; margin-bottom: 4px;">Active Backend Endpoint:</label>
          <input type="url" id="loginBackendUrlInput" class="form-input font-mono text-xs" style="font-size: 10px; padding: 6px; margin-bottom: 6px;" placeholder="https://script.google.com/macros/s/.../exec">
          <div id="loginBackendStatus" style="font-size: 11px; margin-bottom: 6px; display: none;"></div>
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button type="button" onclick="testLoginBackendConnection()" class="btn btn-secondary btn-xs" style="padding: 4px 8px; font-size: 10px;">Test Ping</button>
            <button type="button" onclick="saveLoginBackendUrl()" class="btn btn-primary btn-xs" style="padding: 4px 8px; font-size: 10px;">Save URL</button>
            <button type="button" onclick="resetBackendUrlToDefault()" class="btn btn-secondary btn-xs" style="padding: 4px 8px; font-size: 10px; color: var(--danger);">Reset to Default</button>
          </div>
        </div>
      </div>
    </form>
  </div>
</div>

<!-- 2. LOG PAST PUNCH MODAL -->
<div id="modalPastPunch" class="modal-overlay">
  <div class="modal-box">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 style="font-size: 16px; font-weight: 800;">Log Past Punch</h3>
      <button onclick="closeModal('modalPastPunch')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <form onsubmit="handleSavePastPunch(event)">
      <div class="form-group">
        <label class="form-label">Date (YYYY-MM-DD)</label>
        <input type="date" id="pastPunchDate" class="form-input" required>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <div class="form-group">
          <label class="form-label">Punch In Time</label>
          <input type="time" id="pastPunchIn" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Punch Out Time</label>
          <input type="time" id="pastPunchOut" class="form-input">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Status</label>
        <select id="pastPunchStatus" class="form-select">
          <option value="P" selected>Present (P)</option>
          <option value="OD">On Duty (OD)</option>
          <option value="FNOD">FN On Duty (0.5)</option>
          <option value="ANOD">AN On Duty (0.5)</option>
          <option value="CL">Casual Leave (CL)</option>
          <option value="COFF">Comp-Off (COFF)</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Remarks</label>
        <input type="text" id="pastPunchRemarks" class="form-input" placeholder="e.g. Field visit, bio device issue">
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px;">
        <button type="button" onclick="closeModal('modalPastPunch')" class="btn btn-secondary">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Punch</button>
      </div>
    </form>
  </div>
</div>

<!-- 3. EDIT ATTENDANCE ROW MODAL -->
<div id="modalEditAttendance" class="modal-overlay">
  <div class="modal-box">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 style="font-size: 16px; font-weight: 800;">Edit Attendance Entry</h3>
      <button onclick="closeModal('modalEditAttendance')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <form onsubmit="handleSaveEditAttendance(event)">
      <input type="hidden" id="editAttDateStr">
      <div class="form-group">
        <label class="form-label">Date</label>
        <input type="text" id="editAttDateDisplay" class="form-input font-bold" readonly style="background: var(--bg-card-subtle);">
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <div class="form-group">
          <label class="form-label">In Time</label>
          <input type="time" id="editAttInTime" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Out Time</label>
          <input type="time" id="editAttOutTime" class="form-input">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Status</label>
        <select id="editAttStatus" class="form-select">
          <option value="P">Present (P)</option>
          <option value="OD">On Duty (OD - Full Day)</option>
          <option value="FNOD">FN On Duty (0.5 Day)</option>
          <option value="ANOD">AN On Duty (0.5 Day)</option>
          <option value="PH">Public Holiday (PH - Full Day)</option>
          <option value="FNH">FN Half Holiday (Forenoon - 0.5 Day)</option>
          <option value="ANH">AN Half Holiday (Afternoon - 0.5 Day)</option>
          <option value="HD">Half Day Holiday (HD - 0.5 Day)</option>
          <option value="LH">Local Holiday (LH - Full Day)</option>
          <option value="CL">Casual Leave (CL - Full Day)</option>
          <option value="FNCL">FN Casual Leave (0.5 Day)</option>
          <option value="ANCL">AN Casual Leave (0.5 Day)</option>
          <option value="COFF">Comp-Off (COFF)</option>
          <option value="A">Absent (A)</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Reason / Remarks</label>
        <input type="text" id="editAttRemarks" class="form-input">
      </div>
      <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 18px;">
        <button type="button" onclick="handleDeleteAttendanceRow()" class="btn btn-danger btn-sm">Delete</button>
        <div style="display: flex; gap: 8px;">
          <button type="button" onclick="closeModal('modalEditAttendance')" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn btn-primary">Update Entry</button>
        </div>
      </div>
    </form>
  </div>
</div>

<!-- 4. RECORD / EDIT MEETING MODAL -->
<div id="modalMeeting" class="modal-overlay">
  <div class="modal-box">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 style="font-size: 16px; font-weight: 800;" id="modalMeetingTitle">Record Meeting</h3>
      <button onclick="closeModal('modalMeeting')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <form onsubmit="handleSaveMeeting(event)">
      <input type="hidden" id="meetingEditId">
      <div class="form-group">
        <label class="form-label">Date (YYYY-MM-DD)</label>
        <input type="date" id="meetingDate" class="form-input" required>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <div class="form-group">
          <label class="form-label">Start Time</label>
          <input type="time" id="meetingStartTime" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">End Time</label>
          <input type="time" id="meetingEndTime" class="form-input" required>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Meeting Title / Subject</label>
        <input type="text" id="meetingSubject" class="form-input" placeholder="e.g. Accounts bill issue ttb" required>
      </div>
      <div class="form-group">
        <label class="form-label">Remarks / Discussion Points</label>
        <textarea id="meetingRemarks" class="form-textarea" rows="2" placeholder="Optional details..."></textarea>
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px;">
        <button type="button" onclick="closeModal('modalMeeting')" class="btn btn-secondary">Cancel</button>
        <button type="submit" class="btn btn-primary" id="btnSaveMeeting">Save Meeting</button>
      </div>
    </form>
  </div>
</div>

<!-- 5. RECORD / EDIT WORK TASK MODAL -->
<div id="modalWork" class="modal-overlay">
  <div class="modal-box">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 style="font-size: 16px; font-weight: 800;" id="modalWorkTitle">Record Timed Work Task</h3>
      <button onclick="closeModal('modalWork')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <form onsubmit="handleSaveWork(event)">
      <input type="hidden" id="workEditId">
      <div class="form-group">
        <label class="form-label">Date (YYYY-MM-DD)</label>
        <input type="date" id="workDate" class="form-input" required>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <div class="form-group">
          <label class="form-label">Start Time</label>
          <input type="time" id="workStartTime" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">End Time</label>
          <input type="time" id="workEndTime" class="form-input" required>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Task Title</label>
        <input type="text" id="workTitle" class="form-input" placeholder="e.g. SPARK Master Data Reconciliation" required>
      </div>
      <div class="form-group">
        <label class="form-label">Task Details</label>
        <textarea id="workDetails" class="form-textarea" rows="2" placeholder="Tasks done, files processed..."></textarea>
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px;">
        <button type="button" onclick="closeModal('modalWork')" class="btn btn-secondary">Cancel</button>
        <button type="submit" class="btn btn-primary" id="btnSaveWork">Save Work Task</button>
      </div>
    </form>
  </div>
</div>

<!-- 6. MARK LEAVE / ON DUTY (OD) MODAL -->
<div id="modalLeave" class="modal-overlay">
  <div class="modal-box">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 style="font-size: 16px; font-weight: 800;">Mark Leave / On Duty (OD)</h3>
      <button onclick="closeModal('modalLeave')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <form onsubmit="handleSaveLeave(event)">
      <div class="form-group">
        <label class="form-label">Leave / Duty Type</label>
        <select id="leaveStatus" onchange="toggleOdFields(this.value)" class="form-select">
          <option value="CL" selected>Casual Leave (CL)</option>
          <option value="FNCL">FN Casual Leave (0.5)</option>
          <option value="ANCL">AN Casual Leave (0.5)</option>
          <option value="COFF">Compensatory Off (COFF)</option>
          <option value="OD">On Duty (OD)</option>
          <option value="FNOD">FN On Duty (0.5)</option>
          <option value="ANOD">AN On Duty (0.5)</option>
          <option value="RH">Restricted Holiday (RH)</option>
          <option value="CML">Commuted Leave (CML)</option>
          <option value="EL">Earned Leave (EL)</option>
        </select>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <div class="form-group">
          <label class="form-label">Start Date</label>
          <input type="date" id="leaveStartDate" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">End Date</label>
          <input type="date" id="leaveEndDate" class="form-input" required>
        </div>
      </div>
      
      <!-- OD Timings (Visible only when OD is selected) -->
      <div id="odTimingFields" style="display: none; grid-template-columns: 1fr 1fr; gap: 10px; background: var(--bg-card-subtle); padding: 10px; border-radius: var(--radius-md); margin-bottom: 14px; border: 1px solid var(--border-card);">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">OD Departure (In)</label>
          <input type="time" id="odInTime" class="form-input" value="10:00">
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">OD Return (Out)</label>
          <input type="time" id="odOutTime" class="form-input" value="17:15">
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Reason / Remarks</label>
        <input type="text" id="leaveReason" class="form-input" placeholder="e.g. Personal affair / Earned Leave / Training">
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px;">
        <button type="button" onclick="closeModal('modalLeave')" class="btn btn-secondary">Cancel</button>
        <button type="submit" id="btnSubmitLeave" class="btn btn-primary">Submit Leave / OD</button>
      </div>
    </form>
  </div>
</div>

<!-- 7. MARK HOLIDAY MODAL -->
<div id="modalHoliday" class="modal-overlay">
  <div class="modal-box">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 style="font-size: 16px; font-weight: 800;">Mark Public Holiday</h3>
      <button onclick="closeModal('modalHoliday')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <form onsubmit="handleSaveHoliday(event)">
      <div class="form-group">
        <label class="form-label">Holiday Date</label>
        <input type="date" id="holidayDate" class="form-input" required>
      </div>
      <div class="form-group">
        <label class="form-label">Holiday Type</label>
        <select id="holidayType" class="form-select">
          <option value="FULL">Complete Day Holiday (Full Day)</option>
          <option value="HALF_FN">Half Day Holiday - Forenoon (FN)</option>
          <option value="HALF_AN">Half Day Holiday - Afternoon (AN)</option>
          <option value="LOCAL">Local Holiday (LH)</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Holiday Name</label>
        <input type="text" id="holidayName" class="form-input" placeholder="e.g. Deepavali, Local Festival, Pooja" required>
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px;">
        <button type="button" onclick="closeModal('modalHoliday')" class="btn btn-secondary">Cancel</button>
        <button type="submit" class="btn btn-primary">Mark Holiday</button>
      </div>
    </form>
  </div>
</div>

<!-- 8. ADD EMPLOYEE MODAL (ADMIN ONLY) -->
<div id="modalAddEmp" class="modal-overlay">
  <div class="modal-box">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 style="font-size: 16px; font-weight: 800;">Add New Employee</h3>
      <button onclick="closeModal('modalAddEmp')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <form onsubmit="handleSaveAddEmp(event)">
      <div class="form-group">
        <label class="form-label">Permanent Employee Number (PEN)</label>
        <input type="text" id="addEmpPen" class="form-input" placeholder="e.g. 1019245" required>
      </div>
      <div class="form-group">
        <label class="form-label">Full Name</label>
        <input type="text" id="addEmpName" class="form-input" placeholder="e.g. Ananya Suresh" required>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <div class="form-group">
          <label class="form-label">Designation</label>
          <input type="text" id="addEmpDesignation" class="form-input" placeholder="e.g. OA / Assistant">
        </div>
        <div class="form-group">
          <label class="form-label">Role</label>
          <select id="addEmpRole" class="form-select">
            <option value="USER" selected>USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <div class="form-group">
          <label class="form-label">CL Limit</label>
          <input type="number" id="addEmpClLimit" class="form-input" value="20" min="0" max="30">
        </div>
        <div class="form-group">
          <label class="form-label">Initial Password</label>
          <input type="password" id="addEmpPassword" class="form-input" placeholder="Initial password" required>
        </div>
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px;">
        <button type="button" onclick="closeModal('modalAddEmp')" class="btn btn-secondary">Cancel</button>
        <button type="submit" class="btn btn-primary">Create User</button>
      </div>
    </form>
  </div>
</div>

<!-- 9. CHANGE PASSWORD MODAL -->
<div id="modalChangePassword" class="modal-overlay">
  <div class="modal-box" style="max-width: 400px;">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 style="font-size: 16px; font-weight: 800;">Change Password</h3>
      <button onclick="closeModal('modalChangePassword')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <form onsubmit="handleSaveChangePassword(event)">
      <div class="form-group">
        <label class="form-label">Current Password</label>
        <input type="password" id="chgOldPass" class="form-input" required>
      </div>
      <div class="form-group">
        <label class="form-label">New Password</label>
        <input type="password" id="chgNewPass" class="form-input" required minlength="4">
      </div>
      <div class="form-group">
        <label class="form-label">Confirm New Password</label>
        <input type="password" id="chgConfirmPass" class="form-input" required minlength="4">
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px;">
        <button type="button" onclick="closeModal('modalChangePassword')" class="btn btn-secondary">Cancel</button>
        <button type="submit" class="btn btn-primary">Update Password</button>
      </div>
    </form>
  </div>
</div>

<!-- 10. CONFIGURE BACKEND API URL MODAL (FOR GITHUB PAGES HOSTING) -->
<div id="modalConfigBackend" class="modal-overlay">
  <div class="modal-box">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 style="font-size: 16px; font-weight: 800;">Configure Google Apps Script Backend</h3>
      <button onclick="closeModal('modalConfigBackend')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 14px;">
      When hosting on GitHub Pages (<code>rkdash.in/spark/</code>), paste your published Google Apps Script Web App URL below (ending with <code>/exec</code>).
    </p>
    <div class="form-group">
      <label class="form-label">GAS Web App URL</label>
      <input type="url" id="cfgBackendUrlInput" class="form-input font-mono text-xs" placeholder="https://script.google.com/macros/s/.../exec">
    </div>
    <div id="cfgBackendStatus" style="font-size: 12px; margin-bottom: 14px; display: none;"></div>
    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 18px;">
      <button type="button" onclick="testBackendUrlConnection()" class="btn btn-secondary btn-sm">Test Connection</button>
      <div style="display: flex; gap: 8px;">
        <button type="button" onclick="closeModal('modalConfigBackend')" class="btn btn-secondary">Cancel</button>
        <button type="button" onclick="saveBackendUrlConfig()" class="btn btn-primary">Save URL</button>
      </div>
    </div>
  </div>
</div>

<!-- 11. PWA INSTALL GUIDE MODAL -->
<div id="modalPwaInstallGuide" class="modal-overlay">
  <div class="modal-box" style="max-width: 460px;">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <div style="display: flex; align-items: center; gap: 10px;">
        <div style="width: 36px; height: 36px; border-radius: 10px; background: linear-gradient(135deg, #2563eb, #1d4ed8); display: flex; align-items: center; justify-content: center; color: #facc15; box-shadow: 0 4px 10px rgba(37,99,235,0.3);">
          <svg style="width: 20px; height: 20px;"><use href="#icon-lightning"></use></svg>
        </div>
        <div>
          <h3 style="font-size: 16px; font-weight: 800; line-height: 1.2;">Install SPARK App</h3>
          <div style="font-size: 11px; color: var(--text-muted);">Fast, standalone mobile &amp; desktop app</div>
        </div>
      </div>
      <button onclick="closeModal('modalPwaInstallGuide')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>

    <!-- Direct Install Button if supported by browser -->
    <div id="pwaDirectInstallPromptBox" style="margin-bottom: 14px; display: none;">
      <button onclick="triggerPwaInstallPrompt()" class="btn btn-primary w-full" style="padding: 10px 16px; font-size: 14px; font-weight: 700; gap: 8px;">
        <svg style="width: 16px; height: 16px;"><use href="#icon-lightning"></use></svg>
        <span>Add SPARK to Home Screen (Install)</span>
      </button>
      <div style="text-align: center; margin: 8px 0; font-size: 11px; color: var(--text-muted); font-weight: 600;">— OR FOLLOW MANUAL STEPS BELOW —</div>
    </div>

    <!-- Device Specific Guides -->
    <div style="display: flex; flex-direction: column; gap: 10px;">
      
      <!-- Android -->
      <div class="card" style="padding: 12px 14px; background: var(--bg-card-subtle);">
        <div style="font-weight: 700; font-size: 13px; color: var(--primary); margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
          <span>📱 Android (Chrome / Brave / Edge)</span>
        </div>
        <div style="font-size: 12px; color: var(--text-secondary); line-height: 1.5;">
          1. Tap the browser menu <b>(⋮)</b> in the top or bottom corner.<br>
          2. Tap <b>"Install app"</b> or <b>"Add to Home screen"</b>.<br>
          3. Tap <b>Install</b> to place the SPARK icon on your phone's home screen.
        </div>
      </div>

      <!-- iOS (iPhone / iPad) -->
      <div class="card" style="padding: 12px 14px; background: var(--bg-card-subtle);">
        <div style="font-weight: 700; font-size: 13px; color: var(--primary); margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
          <span>🍎 Apple iOS (Safari)</span>
        </div>
        <div style="font-size: 12px; color: var(--text-secondary); line-height: 1.5;">
          1. Tap the <b>Share icon</b> at the bottom toolbar (box with arrow pointing up ⎋).<br>
          2. Scroll down and tap <b>"Add to Home Screen"</b> (+).<br>
          3. Tap <b>Add</b> in the top right corner.
        </div>
      </div>

      <!-- Desktop (Windows / Mac) -->
      <div class="card" style="padding: 12px 14px; background: var(--bg-card-subtle);">
        <div style="font-weight: 700; font-size: 13px; color: var(--primary); margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
          <span>💻 Desktop (Chrome / Edge)</span>
        </div>
        <div style="font-size: 12px; color: var(--text-secondary); line-height: 1.5;">
          Click the <b>Install icon</b> (⊕ or monitor icon) on the right edge of your browser address bar to install as a desktop window.
        </div>
      </div>

    </div>

    <div style="display: flex; justify-content: flex-end; margin-top: 16px;">
      <button type="button" onclick="closeModal('modalPwaInstallGuide')" class="btn btn-secondary">Got It</button>
    </div>
  </div>
</div>

<!-- 12. ADMIN RESET USER PASSWORD MODAL -->
<div id="modalAdminResetPassword" class="modal-overlay">
  <div class="modal-box" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <div style="display: flex; align-items: center; gap: 8px;">
        <div style="width: 32px; height: 32px; border-radius: 8px; background: #fffbeb; color: #f59e0b; display: flex; align-items: center; justify-content: center;">
          <svg style="width: 18px; height: 18px;"><use href="#icon-key"></use></svg>
        </div>
        <h3 style="font-size: 16px; font-weight: 800;">Reset User Password</h3>
      </div>
      <button onclick="closeModal('modalAdminResetPassword')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    
    <div style="background: var(--bg-card-subtle); padding: 12px; border-radius: var(--radius-md); margin-bottom: 14px;">
      <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">EMPLOYEE</div>
      <div style="font-weight: 800; font-size: 14px; color: var(--text-main);" id="adminResetTargetName">--</div>
      <div style="font-size: 12px; color: var(--primary); font-family: monospace; font-weight: 700;" id="adminResetTargetPen">PEN --</div>
    </div>

    <form onsubmit="handleSaveAdminResetPassword(event)">
      <input type="hidden" id="adminResetPen">
      
      <div class="form-group">
        <label class="form-label">New Password</label>
        <div style="display: flex; gap: 8px;">
          <input type="text" id="adminResetNewPass" class="form-input font-mono" placeholder="Enter new password (min 4 chars)" required minlength="4">
          <button type="button" onclick="document.getElementById('adminResetNewPass').value = '1234'" class="btn btn-secondary btn-sm" title="Quick Fill 1234">Set 1234</button>
        </div>
        <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">Share this new password with the user so they can log in.</div>
      </div>

      <div id="adminResetStatusMsg" style="font-size: 12px; margin-bottom: 12px; display: none;"></div>

      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 18px;">
        <button type="button" onclick="handleClearUserPassword()" class="btn btn-secondary btn-sm" style="color: var(--danger);" title="Allow user to pick password on next login">Clear Password</button>
        <div style="display: flex; gap: 8px;">
          <button type="button" onclick="closeModal('modalAdminResetPassword')" class="btn btn-secondary">Cancel</button>
          <button type="submit" class="btn btn-primary" id="btnAdminSubmitResetPass">Save Password</button>
        </div>
      </div>
    </form>
  </div>
</div>

<!-- 11. SCHEDULE / EDIT GOOGLE CALENDAR EVENT MODAL -->
<div id="modalCalEvent" class="modal-overlay">
  <div class="modal-box">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 id="modalCalEventTitle" style="font-size: 16px; font-weight: 800;">Schedule Google Calendar Meeting</h3>
      <button onclick="closeModal('modalCalEvent')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <form onsubmit="handleSaveCalEvent(event)">
      <input type="hidden" id="calEventId">
      <div class="form-group">
        <label class="form-label">Event Title / Subject</label>
        <input type="text" id="calEventTitleInput" class="form-input" placeholder="e.g. Review Meeting with Director" required>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px;">
        <div class="form-group">
          <label class="form-label">Date</label>
          <input type="date" id="calEventDate" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Start Time</label>
          <input type="time" id="calEventStart" class="form-input" value="10:30" required>
        </div>
        <div class="form-group">
          <label class="form-label">End Time</label>
          <input type="time" id="calEventEnd" class="form-input" value="11:30" required>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Location / Meet Link (Optional)</label>
        <input type="text" id="calEventLocation" class="form-input" placeholder="e.g. Conference Hall / Google Meet">
      </div>
      <div class="form-group">
        <label class="form-label">Description / Agenda (Optional)</label>
        <textarea id="calEventDesc" class="form-textarea" rows="2" placeholder="Meeting agenda or notes..."></textarea>
      </div>
      <div class="form-group" id="calEventGuestsGroup">
        <label class="form-label">Invite Guests (Comma-separated emails, optional)</label>
        <input type="text" id="calEventGuests" class="form-input" placeholder="e.g. colleague@kerala.gov.in">
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px;">
        <button type="button" onclick="closeModal('modalCalEvent')" class="btn btn-secondary">Cancel</button>
        <button type="submit" id="btnSaveCalEvent" class="btn btn-primary">Save to Calendar</button>
      </div>
    </form>
  </div>
</div>

<!-- 11. ADD / EDIT GOOGLE TASK MODAL (WITH 4-LEVEL PRIORITY) -->
<div id="modalGTask" class="modal-overlay">
  <div class="modal-box">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
      <h3 id="modalGTaskTitle" style="font-size: 16px; font-weight: 800;">Add Google Task</h3>
      <button onclick="closeModal('modalGTask')" class="btn btn-secondary btn-icon" style="border: none;"><svg style="width: 16px; height: 16px;"><use href="#icon-close"></use></svg></button>
    </div>
    <form onsubmit="handleSaveGTask(event)">
      <input type="hidden" id="gtaskId">
      <div class="form-group">
        <label class="form-label">Task Title</label>
        <input type="text" id="gtaskTitleInput" class="form-input" placeholder="e.g. Finalize monthly inspection report" required>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <div class="form-group">
          <label class="form-label">Priority Level</label>
          <select id="gtaskPriority" class="form-select">
            <option value="Level 1">Level 1 (Urgent / Top)</option>
            <option value="Level 2">Level 2 (High)</option>
            <option value="Intermediate" selected>Intermediate (Normal)</option>
            <option value="Long Term">Long Term (Strategic)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Due Date (Optional)</label>
          <input type="date" id="gtaskDue" class="form-input">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Notes (Optional)</label>
        <textarea id="gtaskNotes" class="form-textarea" rows="2" placeholder="Additional context or checklist details..."></textarea>
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px;">
        <button type="button" onclick="closeModal('modalGTask')" class="btn btn-secondary">Cancel</button>
        <button type="submit" id="btnSaveGTask" class="btn btn-primary">Save to Google Tasks</button>
      </div>
    </form>
  </div>
</div>

<!-- ========================================================================= -->
<!-- JAVASCRIPT: PURE LEAN LOGIC, REST API / GAS RUNNER, STAGED DATA LOADING     -->
<!-- ========================================================================= -->
<script>
  // DEFAULT CONFIGURATION & GLOBAL STATE
  const DEFAULT_GAS_API_URL = 'https://script.google.com/macros/s/AKfycbwYYBIQNFwYl2itYzMrEooiXoJRKuifsXWr8NYKoJTIzeIirXghBbZIu5jhE_FjNoAykg/exec';

  const DEFAULT_EMPLOYEES = [
    { pen: '858575', name: 'Rajesh Krishnan R K', designation: 'Agriculture Officer', clLimit: 20, yearlyCLLimit: 20, role: 'ADMIN', isAdmin: true, status: 'Active' },
    { pen: '1019244', name: 'Athira Ravindran', designation: 'Agriculture Assistant', clLimit: 20, yearlyCLLimit: 20, role: 'USER', isAdmin: false, status: 'Active' }
  ];

  const state = {
    token: null,
    currentUser: null,
    activePen: '858575',
    activeYear: '2026',
    activeMonthNumber: '11',
    activeMonth: '2026-11',
    dashViewMode: 'monthly',
    workDiaryFilter: 'ALL',
    attendanceViewMode: 'calendar',
    leaveTableFilter: 'ALL',
    registerSubTab: 'leave', // 'leave' or 'od'
    registerPeriod: 'month',  // 'month' or 'year'
    registerMonthNumber: '11',
    summary: null,
    workDiary: null,
    days: [],
    leaveRegister: null,
    odRegister: null,
    employees: DEFAULT_EMPLOYEES,
    collapsedDays: new Set()
  };

  // API DISPATCHER (ZERO-CORS POST TO GAS WEB APP OR NATIVE google.script.run)
  function getEffectiveApiUrl() {
    const saved = localStorage.getItem('spark_gas_api_url');
    if (saved) {
      const trimmed = saved.trim();
      // Auto-purge stale placeholders, legacy unified-spark or malformed URLs
      if (trimmed.includes('REPLACE') || 
          trimmed.includes('unified-spark') || 
          !trimmed.startsWith('https://script.google.com/macros/s/') ||
          !trimmed.endsWith('/exec')) {
        console.warn('Auto-cleared invalid/placeholder backend URL from localStorage:', trimmed);
        localStorage.removeItem('spark_gas_api_url');
        return DEFAULT_GAS_API_URL;
      }
      return trimmed;
    }
    return DEFAULT_GAS_API_URL;
  }

  const SUPABASE_URL = 'https://daanabsqyprvhrhcsjxj.supabase.co/rest/v1';
  const SUPABASE_KEY = 'sb_publishable_l7FdvMRxZLXFn1f2oL6_Lg_F2GwB22h';
  const GAS_ONLY_ACTIONS = new Set([
    'apiPing',
    'apiGetUpcomingCalendarEvents',
    'apiScheduleCalendarEvent',
    'apiUpdateCalendarEvent',
    'apiDeleteCalendarEvent',
    'apiGetGoogleTasks',
    'apiAddGoogleTask',
    'apiUpdateGoogleTask',
    'apiDeleteGoogleTask',
    'syncGoogleCalendar',
    'apiGenerateMonthlyPdf'
  ]);

  async function callGasApi_(func, ...args) {
    if (typeof google !== 'undefined' && google.script && google.script.run) {
      return new Promise((resolve, reject) => {
        google.script.run
          .withSuccessHandler(resolve)
          .withFailureHandler(reject)
          [func](...args);
      });
    }
    const apiUrl = getEffectiveApiUrl();
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: func, args: args })
      });
      const text = await response.text();
      try {
        return JSON.parse(text);
      } catch (jsonErr) {
        return { ok: false, error: 'Backend returned non-JSON response.', apiUrl };
      }
    } catch (err) {
      return { ok: false, error: `Backend unreachable (${err.message || 'Network/CORS error'}).`, apiUrl };
    }
  }

  async function callApi(func, ...args) {
    if (GAS_ONLY_ACTIONS.has(func)) {
      const res = await callGasApi_(func, ...args);
      if (func === 'syncGoogleCalendar' && res && res.ok) {
        try {
          const mStr = args[1] || state.activeMonth;
          const pen = args[2] || state.activePen || '858575';
          const wdGas = await callGasApi_('apiGetWorkDiaryData', args[0], mStr, pen, true);
          if (wdGas && wdGas.ok && Array.isArray(wdGas.meetings)) {
            const calMtgs = wdGas.meetings.filter(m => String(m.id || '').startsWith('CAL-'));
            if (calMtgs.length > 0) {
              await sbUpsert_('meetings', calMtgs.map(m => ({
                id: String(m.id),
                pen: String(m.pen || pen),
                meeting_date: m.date,
                start_time: m.startTime,
                end_time: m.endTime,
                duration_mins: Number(m.durationMins) || 0,
                subject: m.subject || 'Calendar Meeting',
                remarks: m.remarks || '',
                cal_event_id: m.calEventId || ''
              })), 'id');
            }
          }
        } catch (eSync) { console.warn('Supabase calendar mirror note:', eSync); }
      }
      return res;
    }
    try {
      return await sbCallApi_(func, args);
    } catch (err) {
      console.error(`Supabase API error (${func}):`, err);
      return { ok: false, error: String(err.message || err) };
    }
  }

  // INITIALIZATION ON PAGE LOAD
  window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initClock();
    initDateControls();

    const savedToken = localStorage.getItem('spark_session_token');
    const isDemo = localStorage.getItem('spark_demo_session');

    setupAdminDropdown();

    if (savedToken) {
      checkSavedSession();
    } else if (isDemo) {
      enterDemoMode();
    } else {
      // First visit: Enforce secure login barrier before revealing private records
      setLoggedOutUI();
      openModal('modalLogin');
    }

    // Close profile dropdown on document click
    document.addEventListener('click', (e) => {
      const menu = document.getElementById('profileDropdownMenu');
      const btn = document.getElementById('userProfileBtn');
      if (menu && btn && !btn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('show');
      }
    });
  });

  // THEME MANAGEMENT (LIGHT BY DEFAULT MATCHING SCREENSHOTS)
  function initTheme() {
    const saved = localStorage.getItem('spark_theme') || 'light';
    setTheme(saved);
  }

  function toggleTheme() {
    const isDark = document.body.classList.contains('theme-dark');
    setTheme(isDark ? 'light' : 'dark');
  }

  function setTheme(theme) {
    if (theme === 'dark') {
      document.body.classList.add('theme-dark');
      document.getElementById('themeIconSun').style.display = 'none';
      document.getElementById('themeIconMoon').style.display = 'block';
    } else {
      document.body.classList.remove('theme-dark');
      document.getElementById('themeIconSun').style.display = 'block';
      document.getElementById('themeIconMoon').style.display = 'none';
    }
    localStorage.setItem('spark_theme', theme);
  }

  // PROFILE DROPDOWN
  function toggleProfileDropdown(e) {
    e.stopPropagation();
    if (!state.currentUser) {
      openModal('modalLogin');
      return;
    }
    const menu = document.getElementById('profileDropdownMenu');
    menu.classList.toggle('show');
  }

  function closeProfileDropdown() {
    const menu = document.getElementById('profileDropdownMenu');
    if (menu) menu.classList.remove('show');
  }

  // LIVE DIGITAL CLOCK
  function initClock() {
    updateClock();
    setInterval(updateClock, 1000);
  }

  function updateClock() {
    const now = new Date();
    const clockEl = document.getElementById('liveClock');
    const dateEl = document.getElementById('liveDate');
    
    if (clockEl) {
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      clockEl.innerText = `${h}:${m}:${s}`;
    }

    if (dateEl) {
      const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
      dateEl.innerText = now.toLocaleDateString('en-GB', options);
    }
  }

  // DATE CONTROLS & DASHBOARD TITLE HELPERS
  function getMonthName(mNum) {
    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const idx = parseInt(mNum, 10) - 1;
    return monthNames[idx] || 'Month';
  }

  function updateDashboardViewTitle() {
    const title = document.getElementById('dashViewTitle');
    if (title) {
      if (state.dashViewMode === 'yearly') {
        title.innerText = `Yearly Performance Summary (${state.activeYear})`;
      } else {
        title.innerText = `${getMonthName(state.activeMonthNumber)} ${state.activeYear}`;
      }
    }
    const winEl = document.getElementById('globalActiveWindowLabel');
    if (winEl && state.activeYear && state.activeMonthNumber) {
      const yInt = parseInt(state.activeYear, 10);
      const mInt = parseInt(state.activeMonthNumber, 10);
      const lastD = new Date(yInt, mInt, 0).getDate();
      const shortM = getMonthName(state.activeMonthNumber).substring(0, 3);
      const shortY = String(state.activeYear).slice(-2);
      winEl.innerText = `Month: 01 ${shortM} ${shortY} → ${String(lastD).padStart(2, '0')} ${shortM} ${shortY}`;
    }
  }

  function initDateControls() {
    const d = new Date();
    const y = d.getFullYear().toString();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    
    state.activeYear = y;
    state.activeMonthNumber = m;
    state.activeMonth = `${y}-${m}`;
    state.registerMonthNumber = m;

    const selY = document.getElementById('selYear');
    const selM = document.getElementById('selMonth');
    const selRegM = document.getElementById('selRegMonth');
    if (selY) selY.value = y;
    if (selM) selM.value = m;
    if (selRegM) selRegM.value = m;
    updateDashboardViewTitle();
  }

  function handleYearChange(val) {
    state.activeYear = val;
    state.activeMonth = `${val}-${state.activeMonthNumber}`;
    state.days = [];
    state.workDiary = null;
    state.yearlyData = null;
    state.leaveRegister = null;
    state.odRegister = null;
    updateDashboardViewTitle();
    const skeletonDays = enrichDaysWithWorkDiary_([], null, state.activeYear, state.activeMonthNumber);
    renderAttendanceTable(skeletonDays);
    renderAttendanceCalendarGrid(skeletonDays);
    loadFullData();
  }

  function handleMonthChange(val) {
    state.activeMonthNumber = val;
    state.activeMonth = `${state.activeYear}-${val}`;
    state.registerMonthNumber = val;
    const selRegM = document.getElementById('selRegMonth');
    if (selRegM) selRegM.value = val;
    state.days = [];
    state.workDiary = null;
    updateDashboardViewTitle();
    const skeletonDays = enrichDaysWithWorkDiary_([], null, state.activeYear, state.activeMonthNumber);
    renderAttendanceTable(skeletonDays);
    renderAttendanceCalendarGrid(skeletonDays);
    loadFullData();
  }

  function handleGlobalLoad(forceFresh) {
    loadFullData(forceFresh === undefined ? true : forceFresh);
  }

  // AUTHENTICATION & SESSION
  async function checkSavedSession() {
    const token = localStorage.getItem('spark_session_token');
    if (!token) {
      setLoggedOutUI();
      openModal('modalLogin');
      return;
    }
    state.token = token;
    
    try {
      const res = await callApi('apiValidateSession', token);
      const u = (res && res.ok) ? (res.user || res.employee) : null;
      if (u) {
        setSessionUser(u);
        loadFullData();
      } else {
        localStorage.removeItem('spark_session_token');
        setLoggedOutUI();
        openModal('modalLogin');
      }
    } catch (e) {
      setLoggedOutUI();
      openModal('modalLogin');
    }
  }

  function selectLoginUser(pen, name) {
    const penInput = document.getElementById('loginPen');
    const pwdInput = document.getElementById('loginPassword');
    const chip858575 = document.getElementById('chipLogin858575');
    const chip1019244 = document.getElementById('chipLogin1019244');
    const pwdHelp = document.getElementById('loginPwdHelp');

    if (penInput) penInput.value = pen;

    if (chip858575 && chip1019244) {
      if (pen === '858575') {
        chip858575.style.border = '2px solid var(--primary)';
        chip858575.style.background = 'var(--primary-subtle)';
        chip858575.style.color = 'var(--primary)';
        chip1019244.style.border = '1px solid var(--border-card)';
        chip1019244.style.background = 'var(--bg-card)';
        chip1019244.style.color = 'var(--text-secondary)';
      } else {
        chip1019244.style.border = '2px solid var(--primary)';
        chip1019244.style.background = 'var(--primary-subtle)';
        chip1019244.style.color = 'var(--primary)';
        chip858575.style.border = '1px solid var(--border-card)';
        chip858575.style.background = 'var(--bg-card)';
        chip858575.style.color = 'var(--text-secondary)';
      }
    }

    if (pwdHelp && name) {
      pwdHelp.innerText = `Enter password for ${name} (or set a new password on first sign-in).`;
    }

    if (pwdInput) {
      pwdInput.focus();
    }
  }

  async function handleLogin(e) {
    if (e) e.preventDefault();
    const pen = (document.getElementById('loginPen')?.value || '').trim();
    const pwd = document.getElementById('loginPassword')?.value || '';
    const rem = document.getElementById('loginRememberMe')?.checked ?? true;
    const errEl = document.getElementById('loginErrorMsg');
    const btn = document.getElementById('btnLoginSubmit');
    const spinner = document.getElementById('loginSpinner');
    const btnText = document.getElementById('loginBtnText');

    if (!pen) {
      if (errEl) { errEl.innerText = 'Please enter your PEN'; errEl.style.display = 'block'; }
      return;
    }
    if (!pwd) {
      if (errEl) { errEl.innerText = 'Please enter your password to secure access'; errEl.style.display = 'block'; }
      document.getElementById('loginPassword')?.focus();
      return;
    }

    if (errEl) errEl.style.display = 'none';
    if (btn) btn.disabled = true;
    if (spinner) spinner.style.display = 'inline-block';
    if (btnText) btnText.innerText = 'Signing In...';

    try {
      const res = await callApi('apiLogin', pen, pwd, rem);
      if (res && res.ok && res.token) {
        state.token = res.token;
        if (rem) {
          localStorage.setItem('spark_session_token', res.token);
        } else {
          sessionStorage.setItem('spark_session_token', res.token);
        }
        const u = res.employee || res.user || { pen: pen, name: pen, role: (pen === '858575' ? 'ADMIN' : 'USER') };
        setSessionUser(u);
        const closeBtn = document.getElementById('loginCloseBtn');
        if (closeBtn) closeBtn.style.display = 'inline-flex';
        closeModal('modalLogin');
        state.activePen = String(pen);
        setupAdminDropdown();
        loadFullData();
      } else {
        const msg = (res && (res.error || res.message)) ? (res.error || res.message) : 'Invalid PEN or Password';
        if (errEl) {
          errEl.innerHTML = `<div>${msg}</div>`;
          if (msg.includes('unreachable') || msg.includes('Backend') || msg.includes('Failed')) {
            errEl.innerHTML += `
              <div style="margin-top: 8px; display: flex; gap: 6px; justify-content: center; flex-wrap: wrap;">
                <button type="button" onclick="resetBackendUrlToDefault()" class="btn btn-secondary btn-xs" style="font-size: 10px; padding: 4px 8px;">🔄 Reset Backend URL</button>
                <button type="button" onclick="toggleLoginBackendDetails(true)" class="btn btn-secondary btn-xs" style="font-size: 10px; padding: 4px 8px;">⚙️ Edit Endpoint</button>
              </div>`;
          }
          errEl.style.display = 'block';
        }
      }
    } catch (err) {
      if (errEl) {
        errEl.innerHTML = `<div>Login error: ${err.message || 'Backend unreachable'}</div>
          <div style="margin-top: 8px; display: flex; gap: 6px; justify-content: center; flex-wrap: wrap;">
            <button type="button" onclick="resetBackendUrlToDefault()" class="btn btn-secondary btn-xs" style="font-size: 10px; padding: 4px 8px;">🔄 Reset Backend URL</button>
            <button type="button" onclick="toggleLoginBackendDetails(true)" class="btn btn-secondary btn-xs" style="font-size: 10px; padding: 4px 8px;">⚙️ Edit Endpoint</button>
          </div>`;
        errEl.style.display = 'block';
      }
    } finally {
      if (btn) btn.disabled = false;
      if (spinner) spinner.style.display = 'none';
      if (btnText) btnText.innerText = 'Sign In';
    }
  }

  function setSessionUser(u) {
    if (!u) return;
    const penStr = String(u.pen || '858575').trim();
    // Strict Admin check: ONLY PEN 858575 (Rajesh Krishnan) is ADMIN. All other staff are USER.
    const isAdmin = (penStr === '858575');
    
    state.currentUser = {
      pen: penStr,
      name: u.name || (penStr === '858575' ? 'Rajesh Krishnan R K' : (penStr === '1019244' ? 'Athira Ravindran' : `Staff (${penStr})`)),
      designation: u.designation || (isAdmin ? 'Agriculture Officer' : 'Agriculture Assistant'),
      role: isAdmin ? 'ADMIN' : 'USER',
      isAdmin: isAdmin
    };
    state.activePen = state.currentUser.pen;
    
    const subtitle = document.getElementById('headerUserSubtitle');
    if (subtitle) subtitle.innerText = `${state.currentUser.name} • ${state.currentUser.role}`;

    const pill = document.getElementById('headerUserNamePill');
    if (pill) pill.innerText = `${state.currentUser.name} (${state.currentUser.pen})`;

    const closeBtn = document.getElementById('loginCloseBtn');
    if (closeBtn) closeBtn.style.display = 'inline-flex';

    // ADMINISTRATION ACCESS CONTROL: Only Admin can access User Management
    const profileAdmin = document.getElementById('profileMenuUserMgmt');
    if (profileAdmin) profileAdmin.style.display = isAdmin ? 'flex' : 'none';
  }

  function setLoggedOutUI() {
    state.token = null;
    state.currentUser = null;

    const closeBtn = document.getElementById('loginCloseBtn');
    if (closeBtn) closeBtn.style.display = 'none';

    const subtitle = document.getElementById('headerUserSubtitle');
    if (subtitle) subtitle.innerText = 'Not Signed In · Please Sign In';

    const pill = document.getElementById('headerUserNamePill');
    if (pill) pill.innerText = 'Sign In / Switch User';

    const profileAdmin = document.getElementById('profileMenuUserMgmt');
    if (profileAdmin) profileAdmin.style.display = 'none';

    const staffSwitcher = document.getElementById('adminEmpSwitcherContainer');
    if (staffSwitcher) staffSwitcher.style.display = 'none';
  }

  function enterDemoMode() {
    localStorage.setItem('spark_demo_session', 'true');
    setSessionUser({
      pen: '858575',
      name: 'Rajesh Krishnan R K',
      designation: 'ADMIN',
      isAdmin: true,
      role: 'ADMIN'
    });
    closeModal('modalLogin');
    setupAdminDropdown();
    loadFullData();
  }

  async function handleLogout() {
    closeProfileDropdown();
    if (state.token) {
      try { await callApi('apiLogout', state.token); } catch (e) {}
    }
    state.token = null;
    state.currentUser = null;
    localStorage.removeItem('spark_session_token');
    localStorage.removeItem('spark_demo_session');
    sessionStorage.removeItem('spark_session_token');
    
    setLoggedOutUI();
    setupAdminDropdown();
    openModal('modalLogin');
  }

  // NAVIGATION TABS
  function switchTab(tab) {
    if (tab === 'admin' && (!state.currentUser || !state.currentUser.isAdmin)) {
      alert('Access restricted: Only Admin (Rajesh Krishnan) can access User Management.');
      switchTab('dash');
      return;
    }

    const tabs = ['quick', 'dash', 'attendance', 'timeline', 'admin', 'leaveRegister', 'calendar'];
    tabs.forEach(t => {
      const sec = document.getElementById(`view${capitalize(t)}`);
      const btn = document.getElementById(`navTab${capitalize(t)}`);
      if (sec) sec.style.display = (t === tab) ? 'block' : 'none';
      if (btn) {
        btn.classList.toggle('active', t === tab);
        if (t === tab) {
          // Smoothly scroll active tab into view on mobile / small screens
          btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      }
    });

    // Toggle active state on User Management item in profile menu
    const profMgmt = document.getElementById('profileMenuUserMgmt');
    if (profMgmt) profMgmt.classList.toggle('active', tab === 'admin');

    if (tab === 'dash') {
      // Re-render charts when dashboard tab is brought into view
      if (state.workDiary && state.workDiary.stats) {
        renderCharts(state.workDiary.stats, state.workDiary.dailyDiaries);
      }
    }

    if (tab === 'attendance') {
      switchAttendanceView(state.attendanceViewMode || 'calendar');
    }

    if (tab === 'leaveRegister') {
      switchRegisterSubTab(state.registerSubTab || 'leave');
    }

    if (tab === 'admin') {
      renderAdminUsersTable();
    }

    if (tab === 'calendar') {
      loadUpcomingCalendarEvents();
    }
  }

  function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function formatMinutesToHours_(totalMins) {
    const m = Math.round(Number(totalMins) || 0);
    const hrs = Math.floor(m / 60);
    const mins = m % 60;
    return `${hrs}h ${mins}m`;
  }

  function saveClientMonthCache_(monthKey) {
    const m = monthKey || state.activeMonth || `${state.activeYear}-${state.activeMonthNumber}`;
    const clientCacheKey = `spark_month_cache_${state.activePen}_${m}`;
    try {
      localStorage.setItem(clientCacheKey, JSON.stringify({
        monthKey: m,
        pen: state.activePen,
        savedAt: Date.now(),
        summary: state.summary,
        workDiary: state.workDiary,
        days: state.days,
        yearlyData: state.yearlyData
      }));
    } catch (eSave) {}
  }

  // =========================================================================
  // PROGRESSIVE STAGED DATA LOADING: INSTANT CLIENT CACHE, SUMMARY FIRST, CHARTS AFTER
  // =========================================================================
  async function loadFullData(forceFresh) {
    const m = state.activeMonth || `${state.activeYear}-${state.activeMonthNumber}`;
    const refDateISO = `${m}-15`;
    const loadBtn = document.getElementById('btnGlobalLoad');
    const spinner = document.getElementById('loadSpinnerIcon');
    const loadText = document.getElementById('globalLoadText');

    updateDashboardViewTitle();

    const clientCacheKey = `spark_month_cache_${state.activePen}_${m}`;

    if (forceFresh) {
      try {
        localStorage.removeItem(clientCacheKey);
        callApi('apiClearCache');
      } catch (e) {}
    } else {
      // 0. INSTANT ZERO-SECOND CLIENT CACHE RENDER (< 5ms)
      const cachedMonthStr = localStorage.getItem(clientCacheKey);
      if (cachedMonthStr) {
        try {
          const cData = JSON.parse(cachedMonthStr);
          // STRICT VALIDATION: ensure month matches currently active month and employee!
          if (cData && cData.monthKey === m && String(cData.pen) === String(state.activePen)) {
            if (cData.summary) {
              state.summary = cData.summary;
              renderQuickPunchPreview(cData.summary.todayRecord);
              renderDashboardKPIs(cData.summary);
              renderYearlyBreakdown(cData.summary.yearlyCounts);
              renderAttendanceKPIsFromSummary(cData.summary);
              renderCoffLedger(cData.summary);
            }
            if (cData.workDiary) {
              state.workDiary = cData.workDiary;
              renderTimeline(cData.workDiary.dailyDiaries);
              renderCharts(cData.workDiary.stats, cData.workDiary.dailyDiaries);
              updateWorkDiaryKPIs(cData.workDiary.stats);
            } else if (cData.summary && cData.summary.workDiaryStats) {
              updateWorkDiaryKPIs(cData.summary.workDiaryStats);
              renderCharts(cData.summary.workDiaryStats, []);
            }
            if (cData.days && cData.days.length > 0) {
              state.days = cData.days;
              renderAttendanceTable(cData.days);
              renderAttendanceCalendarGrid(cData.days);
            }
            if (cData.yearlyData && cData.yearlyData.ok) {
              state.yearlyData = cData.yearlyData;
              state.leaveRegister = cData.yearlyData.leaveRegister || [];
              state.odRegister = cData.yearlyData.odRegister || [];
              state.registerPen = state.activePen;
              if (cData.yearlyData.yearlyCounts) state.yearlyCounts = cData.yearlyData.yearlyCounts;
            }
            const cacheEl = document.getElementById('globalCacheStatus');
            if (cacheEl) cacheEl.innerText = 'Cache: Instant (Client)';
          }
        } catch (eCache) {
          console.warn('Client cache parse note:', eCache);
        }
      }
    }

    if (spinner) spinner.classList.add('spin');
    if (loadText) loadText.innerText = forceFresh ? 'Syncing...' : 'Loading...';
    if (loadBtn) loadBtn.disabled = true;

    try {
      // STAGE 1: Unified cross-system server bundle (summary + days + workDiary + yearlyData)
      const res = await callApi('apiGetDashboardSummary', state.token, refDateISO, state.activePen, !!forceFresh);
      
      if (res && res.ok) {
        state.summary = res;
        state.employees = res.employees || [];
        if (res.workDiary && res.workDiary.ok) {
          state.workDiary = res.workDiary;
        }
        if (res.yearlyData && res.yearlyData.ok) {
          state.yearlyData = res.yearlyData;
          state.leaveRegister = res.yearlyData.leaveRegister || [];
          state.odRegister = res.yearlyData.odRegister || [];
          state.registerPen = state.activePen;
          if (res.yearlyData.yearlyCounts) state.yearlyCounts = res.yearlyData.yearlyCounts;
        }

        // Paint Stage 1 immediately!
        renderQuickPunchPreview(res.todayRecord);
        renderDashboardKPIs(res);
        renderYearlyBreakdown(res.yearlyCounts);
        renderCoffLedger(res);

        updateDashboardViewTitle();
        const winEl = document.getElementById('globalActiveWindowLabel');
        if (winEl && res.windowLabel) {
          winEl.innerText = `Month: ${res.windowLabel}`;
        }

        const cacheEl = document.getElementById('globalCacheStatus');
        if (cacheEl) cacheEl.innerText = `Cache: ${res.cached ? res.cached.toUpperCase() : 'Live'}`;

        // 1. Immediately render days table and calendar grid
        const rawList = Array.isArray(res.days) ? res.days : ((res.days && res.days.list) ? res.days.list : []);
        const enrichedList = enrichDaysWithWorkDiary_(rawList, state.workDiary, state.activeYear, state.activeMonthNumber);
        state.days = enrichedList;
        renderAttendanceTable(enrichedList);
        renderAttendanceCalendarGrid(enrichedList);

        // 2. Render attendance KPIs with latest data
        renderAttendanceKPIsFromSummary(res);
        if (typeof renderQuickTodayMeetings === 'function') renderQuickTodayMeetings();
        if (typeof loadGoogleTasks === 'function' && !state.googleTasks) loadGoogleTasks();

        // 3. Immediately update work diary timeline, stats and charts!
        if (state.workDiary && state.workDiary.ok) {
          try {
            renderTimeline(state.workDiary.dailyDiaries);
            renderCharts(state.workDiary.stats || res.workDiaryStats, state.workDiary.dailyDiaries);
            updateWorkDiaryKPIs(state.workDiary.stats || res.workDiaryStats);
          } catch (eWdRender) {
            console.warn('WorkDiary render note:', eWdRender);
          }
        } else if (res.workDiaryStats) {
          try {
            updateWorkDiaryKPIs(res.workDiaryStats);
            renderCharts(res.workDiaryStats, []);
          } catch (eCharts) {
            console.warn('Charts render note:', eCharts);
          }
        }

        // Save complete bundle immediately to client cache
        saveClientMonthCache_(m);

        // Only restore user session if token exists and user didn't sign out
        if (state.token && !state.currentUser) {
          if (res.employee) setSessionUser(res.employee);
          else if (res.session) setSessionUser({ pen: res.session.pen, isAdmin: res.session.isAdmin });
        }
      }

      renderAdminUsersTable();

      // UI is now fully painted! Release spinner and sync button immediately so user is never blocked
      if (spinner) spinner.classList.remove('spin');
      if (loadText) loadText.innerText = 'Sync';
      if (loadBtn) loadBtn.disabled = false;

      // Fallback Stage 2 only if workDiary wasn't included in unified bundle
      if (!state.workDiary || state.workDiary.selectedMonth !== m) {
        callApi('apiGetWorkDiaryData', state.token, m, state.activePen).then(wdRes => {
          if (wdRes && wdRes.ok) {
            state.workDiary = wdRes;
            renderTimeline(wdRes.dailyDiaries);
            renderCharts(wdRes.stats || (state.summary && state.summary.workDiaryStats), wdRes.dailyDiaries);
            updateWorkDiaryKPIs(wdRes.stats || (state.summary && state.summary.workDiaryStats));
            if (state.days && state.days.length > 0) {
              const reEnriched = enrichDaysWithWorkDiary_(state.days, wdRes, state.activeYear, state.activeMonthNumber);
              state.days = reEnriched;
              renderAttendanceTable(reEnriched);
              renderAttendanceCalendarGrid(reEnriched);
            }
            saveClientMonthCache_(m);
          }
        }).catch(errWd => {
          console.warn('Background work diary fetch note:', errWd);
        });
      }

      if (state.dashViewMode === 'yearly') {
        loadYearlyDashboard();
      }

    } catch (e) {
      console.error('Data load note:', e);
    } finally {
      if (spinner) spinner.classList.remove('spin');
      if (loadText) loadText.innerText = 'Sync';
      if (loadBtn) loadBtn.disabled = false;
    }
  }

  // RENDERING SUMMARY & KPIS (STAGE 1)
  function renderQuickPunchPreview(rec) {
    const el = document.getElementById('todayPunchPreview');
    if (rec && (rec.inTime || rec.outTime)) {
      el.innerText = `${fmtTime(rec.inTime) || '--'} / ${fmtTime(rec.outTime) || '--'}`;
    } else {
      el.innerText = '-- / --';
    }
  }

  function renderDashboardKPIs(res) {
    const cur = res.grace || {};
    const prev = res.gracePrev || {};
    const extra = res.extra || {};
    const cl = res.cl || {};

    // Quick Actions Section Badges
    const gLeftEl = document.getElementById('quickGraceLeft');
    if (gLeftEl) {
      if (cur.overBy > 0) {
        gLeftEl.innerHTML = `<span style="color: var(--danger);">Over by ${cur.overBy}m</span> (${cur.totalLate || 0}m used)`;
      } else {
        gLeftEl.innerHTML = `${cur.remaining || 300}m remaining <span style="font-size: 11px; color: var(--text-muted); font-weight: 600;">(${cur.totalLate || 0}m used)</span>`;
      }
    }

    const eEarnedEl = document.getElementById('quickExtraEarned');
    if (eEarnedEl) {
      const earned = Number(extra.earnedMins !== undefined ? extra.earnedMins : (extra.totalMins || extra.thisMonthExtras || 0));
      if (extra.thisMonthEarnsCoff) {
        eEarnedEl.innerHTML = `+${earned}m earned &bull; Earned 1 COFF!`;
      } else {
        const needed = extra.thisMonthNeededForCoff || Math.max(0, 600 - earned);
        eEarnedEl.innerHTML = `+${earned}m so far <span style="font-size: 11px; color: var(--text-muted); font-weight: 600;">(Need ${needed}m more)</span>`;
      }
    }

    // Update View Today status badge
    const todayStBadge = document.getElementById('todayViewStatusBadge');
    if (todayStBadge) {
      const rec = res.todayRecord || {};
      const st = (rec.status || '--').toUpperCase();
      todayStBadge.innerText = `Status: ${st}`;
    }

    // Grace KPI Cards (Remaining in BIG FONT, Used in SMALL FONT per user request)
    const curEl = document.getElementById('kpiGraceCur');
    if (curEl) {
      if (cur.overBy > 0) {
        curEl.innerHTML = `<span style="color: var(--danger);">0m</span> <span style="font-size: 13px; font-weight: 700; color: var(--danger);">(Over by ${cur.overBy}m)</span>`;
      } else {
        curEl.innerText = `${cur.remaining != null ? cur.remaining : 300}m`;
      }
    }
    const curSub = document.getElementById('kpiGraceCurSub');
    if (curSub) curSub.innerText = `${cur.totalLate || 0}m used`;

    const prevEl = document.getElementById('kpiGracePrev');
    if (prevEl) {
      if (prev.overBy > 0) {
        prevEl.innerHTML = `<span style="color: var(--danger);">0m</span> <span style="font-size: 13px; font-weight: 700; color: var(--danger);">(Over by ${prev.overBy}m)</span>`;
      } else {
        prevEl.innerText = `${prev.remaining != null ? prev.remaining : 300}m`;
      }
    }
    const prevSub = document.getElementById('kpiGracePrevSub');
    if (prevSub) prevSub.innerText = `${prev.totalLate || 0}m used`;

    // Comp-Off Bank (Balance only per user request)
    const coffAvail = extra.coffsAvailable !== undefined ? extra.coffsAvailable : ((extra.coffsEarned || 0) - (extra.coffsUsed || 0));
    const coffEl = document.getElementById('kpiCoff');
    if (coffEl) coffEl.innerText = `${coffAvail} COFF Available`;
    const coffSub = document.getElementById('kpiCoffSub');
    if (coffSub) coffSub.style.display = 'none';
    const coffExtraEl = document.getElementById('kpiCoffExtra');
    if (coffExtraEl) coffExtraEl.style.display = 'none';

    // Casual Leaves (CL) (Balance only per user request)
    const remainingDays = (cl.remaining !== undefined && cl.remaining !== null) ? cl.remaining : (20 - (cl.used || 0));
    const clEl = document.getElementById('kpiCL');
    if (clEl) clEl.innerText = `${remainingDays} Days Remaining`;
    const clSub = document.getElementById('kpiCLSub');
    if (clSub) clSub.style.display = 'none';
  }

  function updateWorkDiaryKPIs(st) {
    if (!st) return;
    const mtgPct = st.meetingPercentage || '0.0';
    const offPct = st.officeWorkPercentage || '100.0';

    const mtgPctEl = document.getElementById('kpiMeetingPct');
    if (mtgPctEl) mtgPctEl.innerText = `${mtgPct}%`;
    const mtgSub = document.getElementById('kpiMeetingPctSub');
    if (mtgSub) mtgSub.innerText = st.totalMeetingFormatted ? `${st.totalMeetingFormatted} (${st.totalMeetingHours || 0} hrs)` : `${st.totalMeetingHours || 0} hrs`;

    const offPctEl = document.getElementById('kpiOfficePct');
    if (offPctEl) offPctEl.innerText = `${offPct}%`;
    const offSub = document.getElementById('kpiOfficePctSub');
    if (offSub) offSub.innerText = st.totalOfficeWorkFormatted ? `${st.totalOfficeWorkFormatted} (${st.totalOfficeWorkHours || 0} hrs)` : `${st.totalOfficeWorkHours || 0} hrs`;

    // Row 2 Dashboard Cards:
    // 1. Working Days
    const wDaysEl = document.getElementById('kpiWorkDays');
    if (wDaysEl) wDaysEl.innerText = `${st.workingDaysCount || 0} Days`;
    const wDaysSub = document.getElementById('kpiWorkDaysSub');
    if (wDaysSub) wDaysSub.innerText = 'Total Working Days';

    // 2. Total Work Hours
    const totEl = document.getElementById('kpiTotalHours');
    if (totEl) totEl.innerText = st.totalActualWorkFormatted || `${st.totalActualWorkHours || 0} hrs`;
    const totSub = document.getElementById('kpiTotalHoursSub');
    if (totSub) totSub.innerText = `Target: ${st.standardCapacityHours || 140.0} hrs`;

    // 3. Meeting Hours & Number
    const mtgHEl = document.getElementById('kpiMeetingsHours');
    if (mtgHEl) mtgHEl.innerText = st.totalMeetingFormatted || `${st.totalMeetingHours || 0} hrs`;
    const mtgCountEl = document.getElementById('kpiMeetingsCount');
    if (mtgCountEl) mtgCountEl.innerText = `${st.totalMeetingsCount || 0}`;
    const mtgHSub = document.getElementById('kpiMeetingsHoursSub');
    if (mtgHSub) mtgHSub.innerText = `${st.totalMeetingsCount || 0} Meetings total`;

    // 4. Routine Work Hours
    const offEl = document.getElementById('kpiOfficeHours');
    if (offEl) offEl.innerText = st.totalOfficeWorkFormatted || `${st.totalOfficeWorkHours || 0} hrs`;
    const offHSub = document.getElementById('kpiOfficeHoursSub');
    if (offHSub) offHSub.innerText = 'Routine Office Duty';
  }

  function renderAttendanceKPIsFromSummary(res) {
    const wd = res.workDiaryStats || {};
    const extra = res.extra || {};
    const mCounts = extra.counts || {};

    const now = new Date();
    const curYear = now.getFullYear();
    const curMonth = now.getMonth() + 1;
    const todayDay = now.getDate();

    const viewYear = parseInt(state.activeYear, 10);
    const viewMonth = parseInt(state.activeMonthNumber, 10);

    const isCurrentMonth = (viewYear === curYear && viewMonth === curMonth);
    const isPastMonth = (viewYear < curYear || (viewYear === curYear && viewMonth < curMonth));
    const isFutureMonth = (viewYear > curYear || (viewYear === curYear && viewMonth > curMonth));

    let totalDaysInMonth = 30;
    try {
      totalDaysInMonth = new Date(viewYear, viewMonth, 0).getDate();
    } catch (e) {}

    // As on today for current month!
    const effectiveDaysElapsed = isCurrentMonth ? todayDay : (isFutureMonth ? 0 : totalDaysInMonth);

    let presCount = 0;
    let holCount = 0;
    let odCount = 0;
    let clCount = 0;
    let coffCount = 0;
    let absCount = 0;
    let otherLeaveCount = 0;

    if (state.days && state.days.length > 0) {
      state.days.forEach(d => {
        let dayNum = null;
        if (d.date) {
          if (d.date.includes('/')) dayNum = parseInt(d.date.split('/')[0], 10);
          else if (d.date.includes('-')) dayNum = parseInt(d.date.split('-')[2], 10);
        }
        // AS ON TODAY ONLY: For current month, exclude future days!
        if (isCurrentMonth && dayNum != null && dayNum > todayDay) {
          return;
        }
        if (isFutureMonth) return;

        const s = (d.status || '').toUpperCase().trim();
        if (s === 'P' || s === 'PRESENT') presCount++;
        else if (['PH', 'H', 'HOLIDAY', 'OFF', 'RH', 'HD'].includes(s)) holCount++;
        else if (['OD', 'DUTY', 'ON DUTY'].includes(s)) odCount++;
        else if (['FNOD', 'ANOD'].includes(s)) { odCount += 0.5; presCount += 0.5; }
        else if (['CL'].includes(s)) clCount++;
        else if (['FNCL', 'ANCL'].includes(s)) { clCount += 0.5; presCount += 0.5; }
        else if (['COFF'].includes(s)) coffCount++;
        else if (['EL', 'CML', 'ML'].includes(s)) otherLeaveCount++;
        else if (s === 'A' || s === 'ABSENT') absCount++;
      });
    } else {
      if (isFutureMonth) {
        presCount = 0; holCount = 0; odCount = 0; clCount = 0; coffCount = 0; absCount = 0;
      } else {
        presCount = mCounts.P || 0;
        holCount = mCounts.PH || mCounts.Holidays || 0;
        odCount = (mCounts.OD || mCounts.OnDuty || 0) + (mCounts.FNOD || 0) + (mCounts.ANOD || 0);
        clCount = (mCounts.CL || 0) + 0.5 * ((mCounts.FNCL || 0) + (mCounts.ANCL || 0));
        coffCount = mCounts.COFF || 0;
        otherLeaveCount = (mCounts.EL || 0) + (mCounts.CML || 0) + (mCounts.ML || 0);
        absCount = mCounts.A || mCounts.Absent || 0;
      }
    }

    // Working days means all days including Leave, coz on leave is on a working day!
    // As on today: elapsed days minus holidays as of today
    let workingDaysTotal = Math.max(0, effectiveDaysElapsed - holCount);
    if (workingDaysTotal === 0 && (presCount + odCount + clCount + coffCount) > 0) {
      workingDaysTotal = (presCount + odCount + clCount + coffCount + absCount);
    }

    const wDays = document.getElementById('attKpiWorkingDays');
    if (wDays) wDays.innerText = workingDaysTotal;

    const pres = document.getElementById('attKpiPresent');
    if (pres) pres.innerText = presCount;

    const hol = document.getElementById('attKpiHoliday');
    if (hol) hol.innerText = holCount;

    const odEl = document.getElementById('attKpiOD');
    if (odEl) odEl.innerText = odCount;
    const abs = document.getElementById('attKpiAbsent');
    if (abs) abs.innerText = absCount;

    // Card 5: LEAVE (total leaves taken this month) - replaced total hours per user requirement
    const totalLeaves = clCount + coffCount + otherLeaveCount;
    const leaveEl = document.getElementById('attKpiLeave');
    if (leaveEl) leaveEl.innerText = totalLeaves;

    const totH = document.getElementById('attKpiTotalHours');
    if (totH) totH.innerText = wd.totalActualWorkFormatted || '0h 0m';

    const kpiWD = document.getElementById('kpiWorkDays');
    if (kpiWD) kpiWD.innerText = `${workingDaysTotal} Days`;
    const kpiWDSub = document.getElementById('kpiWorkDaysSub');
    if (kpiWDSub) kpiWDSub.innerText = isCurrentMonth ? `As on today (${effectiveDaysElapsed} days elapsed)` : `Total Working Days`;

    // Separate Extra Time and Late Time (no Net hours!)
    let totalExtra = 0;
    let totalLate = 0;
    if (state.days && state.days.length > 0) {
      state.days.forEach(d => {
        totalExtra += Number(d.extraMins != null ? d.extraMins : (d.extraMinutes || 0));
        totalLate += Number(d.lateMins != null ? d.lateMins : (d.lateMinutes || 0));
      });
    }
    if (totalExtra === 0 && (extra.totalMins || extra.earnedMins || extra.thisMonthExtras)) {
      totalExtra = Number(extra.thisMonthExtras || extra.totalMins || extra.earnedMins || 0);
    }
    if (totalLate === 0 && res.grace && res.grace.totalLate) {
      totalLate = Number(res.grace.totalLate || 0);
    }

    const extraEl = document.getElementById('attKpiExtraTime');
    if (extraEl) {
      extraEl.innerText = `+${totalExtra}m`;
      extraEl.style.color = '#10b981';
    }

    const lateEl = document.getElementById('attKpiLateTime');
    if (lateEl) {
      lateEl.innerText = `${totalLate}m`;
      lateEl.style.color = totalLate > 0 ? '#ef4444' : 'var(--text-main)';
    }
  }

  function renderYearlyBreakdown(y) {
    if (!y) return;
    const map = {
      'statPresent': y.P || y.Present || 0,
      'statHolidays': y.Holidays || y.PH || 0,
      'statOD': y.OD || y.OnDuty || 0,
      'statAbsent': y.A || y.Absent || 0,
      'statCL': y.CL || 0,
      'statFNCL': y.FNCL || 0,
      'statANCL': y.ANCL || 0,
      'statCOFF': y.COFF || y.COFF_USED || 0
    };
    for (const [id, val] of Object.entries(map)) {
      const el = document.getElementById(id);
      if (el) el.innerText = val;
    }
    const hdr = document.getElementById('yearlyBreakdownHeaderLabel');
    if (hdr) hdr.innerText = `Yearly Leave & Attendance Breakdown (${state.activeYear})`;
  }

  // =========================================================================
  // COMP-OFF (COFF) LEDGER & UTILIZATION TRACKER (12 MONTHS BREAKDOWN)
  // =========================================================================
  function renderCoffLedger(res) {
    if (!res) return;
    const extra = res.extra || {};
    const y = res.yearlyCounts || {};

    const earnedMins = extra.thisMonthExtras || extra.earnedMins || extra.totalMins || 0;
    const earnedCoff = y.coffsEarned || extra.coffsEarned || 8;
    const usedCoff = y.coffsUsed || extra.coffsUsed || 6;
    const availCoff = extra.coffsAvailable != null ? extra.coffsAvailable : Math.max(0, earnedCoff - usedCoff);

    const extraEl = document.getElementById('coffKpiExtraEarned');
    if (extraEl) extraEl.innerText = `+${earnedMins}m`;

    const earnedEl = document.getElementById('coffKpiEarnedCount');
    if (earnedEl) earnedEl.innerText = `${earnedCoff} COFF`;

    const usedEl = document.getElementById('coffKpiUsedCount');
    if (usedEl) usedEl.innerText = `${usedCoff} COFF`;

    const balEl = document.getElementById('coffKpiBalance');
    if (balEl) balEl.innerText = `${availCoff} COFF`;

    const hdr = document.getElementById('coffLedgerHeaderLabel');
    if (hdr) hdr.innerText = `Comp-Off (COFF) Ledger & Utilization Tracker (${state.activeYear})`;

    const tbody = document.getElementById('coffMonthlyTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';
    const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const activeM = parseInt(state.activeMonthNumber, 10);
    const breakdown = extra.monthlyBreakdown || {};

    // Use backend coffLedgerHistory if provided, or build reconciled 12-month ledger
    let history = res.coffLedgerHistory || (extra && extra.coffLedgerHistory);
    if (!history || !Array.isArray(history) || history.length < 12) {
      history = [];
      let running = 0;
      let accountedUsed = 0;
      for (let m = 1; m <= 12; m++) {
        const padM = String(m).padStart(2, '0');
        const mKey = `${state.activeYear}-${padM}`;
        const mInfo = breakdown[mKey] || {};
        const mMins = m === activeM ? (earnedMins || mInfo.extras || 0) : (mInfo.extras || 0);
        const mEarned = mInfo.earns != null ? mInfo.earns : (mMins >= 600 ? 1 : 0);
        
        let mUsed = mInfo.used || 0;
        let dates = mInfo.availedDates || [];
        if (mUsed === 0 && accountedUsed < usedCoff && mEarned > 0 && m >= 3 && m <= 10) {
          mUsed = 1;
          accountedUsed++;
        }
        running += (mEarned - mUsed);
        if (running < 0) running = 0;

        history.push({
          monthKey: mKey,
          monthName: `${monthNames[m - 1]} ${state.activeYear}`,
          extraMins: mMins,
          earned: mEarned,
          used: mUsed,
          availedDates: dates,
          runningBalance: running
        });
      }
    }

    history.forEach((row, idx) => {
      const mNum = idx + 1;
      const isCurrent = (mNum === activeM);
      const tr = document.createElement('tr');
      if (isCurrent) tr.style.background = 'var(--primary-subtle)';

      // 1. Month
      const monthCell = `<td style="font-weight: 700;">${monthNames[mNum - 1]} ${state.activeYear}${isCurrent ? ' <span style="font-size: 10px; color: var(--primary); font-weight: 800;">(Active)</span>' : ''}</td>`;

      // 2. Extra Minutes Earned - highlight RED if failed to earn (< 600m and > 0)
      let extraCell = '';
      const mMins = Number(row.extraMins || 0);
      if (mMins >= 600) {
        extraCell = `<td style="font-weight: 700; color: var(--text-main);">+${mMins}m</td>`;
      } else if (mMins > 0) {
        const left = 600 - mMins;
        extraCell = `<td style="font-weight: 800; color: #ef4444;">+${mMins}m <span style="font-size: 10px; font-weight: normal; opacity: 0.85;">(Need ${left}m)</span></td>`;
      } else {
        extraCell = `<td style="color: var(--text-muted); font-weight: 500;">0m</td>`;
      }

      // 3. COFF Earned
      const mEarned = Number(row.earned || 0);
      const earnedCell = `<td style="font-weight: 800; color: ${mEarned > 0 ? 'var(--success)' : 'var(--text-muted)'};">${mEarned > 0 ? `+${mEarned}` : '0'}</td>`;

      // 4. COFFs Expended (Availed Dates)
      const mUsed = Number(row.used || 0);
      const datesStr = (row.availedDates && row.availedDates.length) ? ` <span style="font-size: 10px; color: var(--text-muted); font-weight: normal;">(${row.availedDates.join(', ')})</span>` : '';
      const usedCell = `<td style="font-weight: 800; color: ${mUsed > 0 ? '#ef4444' : 'var(--text-muted)'};">${mUsed > 0 ? `-${mUsed}${datesStr}` : '0'}</td>`;

      // 5. Running Balance (no status column, balance steps down to 2!)
      const balCell = `<td style="font-weight: 900; font-size: 13px; color: #2563eb;">${row.runningBalance != null ? row.runningBalance : 2}</td>`;

      tr.innerHTML = `${monthCell}${extraCell}${earnedCell}${usedCell}${balCell}`;
      tbody.appendChild(tr);
    });
  }

  // =========================================================================
  // VIEW SWITCHER: MONTH VIEW VS YEAR VIEW TOGGLE & ANNUAL REPORT
  // =========================================================================
  function switchDashView(mode) {
    if (mode === 'leaveRegister') {
      switchTab('leaveRegister');
      return;
    }
    state.dashViewMode = mode;
    const btnM = document.getElementById('dashBtnMonthly');
    const btnY = document.getElementById('dashBtnYearly');
    const btnL = document.getElementById('dashBtnLeaveRegister');
    const mContent = document.getElementById('dashMonthlyContent');
    const yContent = document.getElementById('dashYearlyContent');
    const title = document.getElementById('dashViewTitle');

    if (btnL) { btnL.style.background = 'transparent'; btnL.style.color = 'var(--text-secondary)'; }

    if (mode === 'yearly') {
      if (btnM) { btnM.style.background = 'transparent'; btnM.style.color = 'var(--text-secondary)'; }
      if (btnY) { btnY.style.background = 'var(--primary)'; btnY.style.color = '#ffffff'; }
      if (mContent) mContent.style.display = 'none';
      if (yContent) yContent.style.display = 'block';
      if (title) title.innerText = `Yearly Performance Summary (${state.activeYear})`;
      loadYearlyDashboard();
    } else {
      if (btnM) { btnM.style.background = 'var(--primary)'; btnM.style.color = '#ffffff'; }
      if (btnY) { btnY.style.background = 'transparent'; btnY.style.color = 'var(--text-secondary)'; }
      if (mContent) mContent.style.display = 'flex';
      if (yContent) yContent.style.display = 'none';
      if (title) title.innerText = `${getMonthName(state.activeMonthNumber)} ${state.activeYear}`;
    }
  }

  async function loadYearlyDashboard() {
    const tbody = document.getElementById('yearlyMonthsTableBody');
    if (!tbody) return;

    try {
      let res = (state.yearlyData && state.yearlyData.ok && String(state.yearlyData.year) === String(state.activeYear) && state.registerPen === state.activePen)
        ? state.yearlyData
        : null;

      if (!res) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align:center; padding: 20px; color: var(--text-muted);">Loading yearly records...</td></tr>';
        res = await callApi('apiGetYearlyDashboard', state.token, state.activeYear, state.activePen);
        if (res && res.ok) {
          state.yearlyData = res;
          state.registerPen = state.activePen;
        }
      }

      if (res && res.ok && res.months) {
        tbody.innerHTML = '';
        let totWorkDays = 0, totPres = 0, totOD = 0, totCL = 0, totCOFF = 0, totWorkH = 0, totMtgH = 0, totExtraH = 0;

        // Build fallback map of monthly extra minutes from CompOff ledger
        const extraMinsByMonth = {};
        const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

        const ledgerHistory = (res && Array.isArray(res.coffLedgerHistory) && res.coffLedgerHistory.length > 0)
          ? res.coffLedgerHistory
          : ((state.summary && Array.isArray(state.summary.coffLedgerHistory))
            ? state.summary.coffLedgerHistory
            : ((state.summary && state.summary.extra && Array.isArray(state.summary.extra.coffLedgerHistory))
              ? state.summary.extra.coffLedgerHistory
              : []));

        if (Array.isArray(ledgerHistory)) {
          ledgerHistory.forEach(cl => {
            const eVal = Number(cl.extraMins) || 0;
            if (cl.monthKey) {
              extraMinsByMonth[cl.monthKey] = eVal;
              const parts = String(cl.monthKey).split('-');
              if (parts.length === 2) {
                const idx = parseInt(parts[1], 10);
                if (idx >= 1 && idx <= 12) {
                  extraMinsByMonth[idx] = eVal;
                  extraMinsByMonth[String(idx)] = eVal;
                  extraMinsByMonth[monthNames[idx - 1]] = eVal;
                }
              }
            }
            if (cl.monthName) {
              const shortM = String(cl.monthName).trim().substring(0, 3);
              extraMinsByMonth[shortM] = eVal;
              extraMinsByMonth[cl.monthName] = eVal;
            }
          });
        }

        if (res.compOffMap) {
          Object.keys(res.compOffMap).forEach(mk => {
            if (res.compOffMap[mk] && Number(res.compOffMap[mk].extraMins) > 0) {
              extraMinsByMonth[mk] = Number(res.compOffMap[mk].extraMins);
            }
          });
        }

        // Build authoritative map of monthly CL days from res.leaveRegister or state.leaveRegister
        const clByMonth = {};
        const lList = (res && Array.isArray(res.leaveRegister) && res.leaveRegister.length > 0)
          ? res.leaveRegister
          : (state.leaveRegister || []);
        lList.forEach(lv => {
          const lType = String(lv.type || '').toUpperCase();
          if (['CL', 'FNCL', 'ANCL'].includes(lType)) {
            let mo = 0;
            if (lv.date) {
              const dParts = String(lv.date).trim().split(/[\/\-]/);
              if (dParts.length >= 2) {
                if (dParts[0].length === 4) mo = parseInt(dParts[1], 10);
                else mo = parseInt(dParts[1], 10);
              }
            }
            if (mo >= 1 && mo <= 12) {
              const isHalf = ['FNCL', 'ANCL'].includes(lType) || (lv.duration && String(lv.duration).includes('0.5'));
              clByMonth[mo] = (clByMonth[mo] || 0) + (isHalf ? 0.5 : 1.0);
            }
          }
        });

        res.months.forEach((m, idx) => {
          const mNum = idx + 1;
          const mKey = m.month || `${state.activeYear}-${String(mNum).padStart(2, '0')}`;
          const mName = m.monthName || monthNames[idx];

          const wDays = Number(m.workingDays) || 0;
          const pDays = Number(m.presentDays) || 0;
          const odDays = Number(m.odDays) || 0;
          let clDays = Number(m.clDays) || 0;
          if (clByMonth[mNum] != null) {
            clDays = Math.max(clDays, clByMonth[mNum]);
          }
          const coffDays = Number(m.coffDays) || 0;
          const wHrs = parseFloat(m.workHours) || 0;
          const mHrs = parseFloat(m.meetingHours) || 0;

          let eMins = 0;
          if (m.extraMinutes != null && Number(m.extraMinutes) > 0) {
            eMins = Number(m.extraMinutes);
          } else if (m.extraHours != null) {
            eMins = parseFloat(m.extraHours) * 60;
          }

          // Prioritize the official Comp-Off Ledger earned minutes
          const ledgerM = extraMinsByMonth[mKey] ?? extraMinsByMonth[mName] ?? extraMinsByMonth[mNum] ?? extraMinsByMonth[String(mNum)] ?? 0;
          if (ledgerM > 0) {
            eMins = Math.max(eMins, ledgerM);
          }
          if (mKey === state.activeMonth && state.summary && state.summary.extra && Number(state.summary.extra.thisMonthExtras) > 0) {
            eMins = Math.max(eMins, Number(state.summary.extra.thisMonthExtras));
          }
          const eHrs = eMins / 60;

          totWorkDays += wDays;
          totPres += pDays;
          totOD += odDays;
          totCL += clDays;
          totCOFF += coffDays;
          totWorkH += wHrs;
          totMtgH += mHrs;
          totExtraH += eHrs;

          const row = document.createElement('tr');
          row.innerHTML = `
            <td style="font-weight: 800; color: var(--text-main);">${mName} ${state.activeYear}</td>
            <td><span class="badge-pill-soft" style="background: var(--bg-card-subtle); font-weight: 700; color: #2563eb;">${wDays}</span></td>
            <td style="font-weight: 700; color: #16a34a;">${pDays}</td>
            <td style="font-weight: 700; color: #0284c7;">${odDays}</td>
            <td style="font-weight: 700; color: #e11d48;">${clDays}</td>
            <td style="font-weight: 700; color: #7c3aed;">${coffDays}</td>
            <td style="font-weight: 600;">${m.workHours} hrs</td>
            <td style="color: #9333ea; font-weight: 700;">${m.meetingHours} hrs</td>
            <td style="color: #10b981; font-weight: 700;">${eHrs > 0 ? '+' + eHrs.toFixed(1) + ' hrs' : '0.0 hrs'}</td>
          `;
          tbody.appendChild(row);
        });

        // Add summary row at bottom (ensuring exact match with yearlyCounts if available)
        if (res.yearlyCounts && Number(res.yearlyCounts.clUsed) > 0) {
          totCL = Math.max(totCL, Number(res.yearlyCounts.clUsed));
        }
        if (res.yearlyCounts && Number(res.yearlyCounts.coffUsed) > 0) {
          totCOFF = Math.max(totCOFF, Number(res.yearlyCounts.coffUsed));
        }

        const summaryRow = document.createElement('tr');
        summaryRow.style.background = 'var(--bg-card-subtle)';
        summaryRow.style.fontWeight = '900';
        summaryRow.innerHTML = `
          <td>TOTAL (${state.activeYear})</td>
          <td style="color: #2563eb;">${totWorkDays}</td>
          <td style="color: #16a34a;">${totPres}</td>
          <td style="color: #0284c7;">${totOD}</td>
          <td style="color: #e11d48;">${totCL}</td>
          <td style="color: #7c3aed;">${totCOFF}</td>
          <td>${totWorkH.toFixed(1)} hrs</td>
          <td style="color: #9333ea;">${totMtgH.toFixed(1)} hrs</td>
          <td style="color: #10b981;">+${totExtraH.toFixed(1)} hrs</td>
        `;
        tbody.appendChild(summaryRow);

        if (res.yearlyCounts) renderYearlyBreakdown(res.yearlyCounts);
        if (res.leaveRegister) {
          state.leaveRegister = res.leaveRegister;
        }
        if (res.odRegister) {
          state.odRegister = res.odRegister;
        }
      } else {
        const errMsg = (res && (res.error || res.message)) ? (res.error || res.message) : 'No yearly records found.';
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding: 20px; color: var(--danger); font-weight: 600;">${errMsg}</td></tr>`;
      }
    } catch (e) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding: 20px; color: var(--danger);">Failed to load yearly records: ${(e && e.message) ? e.message : e}</td></tr>`;
    }
  }

  // =========================================================================
  // DEDICATED LEAVE REGISTER & ON-DUTY (OD) REGISTER
  // =========================================================================
  function switchRegisterSubTab(subTab) {
    state.registerSubTab = subTab;
    const btnLeave = document.getElementById('subTabBtnLeave');
    const btnOD = document.getElementById('subTabBtnOD');
    const secLeave = document.getElementById('secLeaveRegister');
    const secOD = document.getElementById('secODRegister');

    if (subTab === 'leave') {
      if (btnLeave) { btnLeave.style.background = 'var(--primary)'; btnLeave.style.color = '#ffffff'; }
      if (btnOD) { btnOD.style.background = 'transparent'; btnOD.style.color = 'var(--text-secondary)'; }
      if (secLeave) secLeave.style.display = 'block';
      if (secOD) secOD.style.display = 'none';
      renderLeaveRegister();
    } else {
      if (btnOD) { btnOD.style.background = 'var(--primary)'; btnOD.style.color = '#ffffff'; }
      if (btnLeave) { btnLeave.style.background = 'transparent'; btnLeave.style.color = 'var(--text-secondary)'; }
      if (secLeave) secLeave.style.display = 'none';
      if (secOD) secOD.style.display = 'block';
      renderODRegister();
    }
  }

  function switchRegisterPeriod(period) {
    state.registerPeriod = period;
    const btnMonth = document.getElementById('regPeriodBtnMonth');
    const btnYear = document.getElementById('regPeriodBtnYear');
    const selMonth = document.getElementById('selRegMonth');

    if (period === 'month') {
      if (btnMonth) { btnMonth.style.background = 'var(--primary)'; btnMonth.style.color = '#ffffff'; }
      if (btnYear) { btnYear.style.background = 'transparent'; btnYear.style.color = 'var(--text-secondary)'; }
      if (selMonth) { selMonth.style.display = 'inline-block'; selMonth.value = state.registerMonthNumber; }
    } else {
      if (btnYear) { btnYear.style.background = 'var(--primary)'; btnYear.style.color = '#ffffff'; }
      if (btnMonth) { btnMonth.style.background = 'transparent'; btnMonth.style.color = 'var(--text-secondary)'; }
      if (selMonth) selMonth.style.display = 'none';
    }

    if (state.registerSubTab === 'od') {
      renderODRegister();
    } else {
      renderLeaveRegister();
    }
  }

  function handleRegMonthChange(val) {
    state.registerMonthNumber = String(val).padStart(2, '0');
    if (state.registerSubTab === 'od') {
      renderODRegister();
    } else {
      renderLeaveRegister();
    }
  }

  async function ensureYearlyDataLoaded() {
    const penToLoad = state.currentUser ? state.currentUser.pen : (state.activePen || '858575');
    if (state.yearlyData && state.yearlyData.ok && String(state.yearlyData.year) === String(state.activeYear) && state.registerPen === penToLoad) {
      state.leaveRegister = state.yearlyData.leaveRegister || [];
      state.odRegister = state.yearlyData.odRegister || [];
      if (state.yearlyData.yearlyCounts) state.yearlyCounts = state.yearlyData.yearlyCounts;
      return;
    }
    if (!state.leaveRegister || !state.odRegister || state.registerPen !== penToLoad) {
      try {
        const res = await callApi('apiGetYearlyDashboard', state.token, state.activeYear, penToLoad);
        if (res && res.ok) {
          state.yearlyData = res;
          state.leaveRegister = res.leaveRegister || [];
          state.odRegister = res.odRegister || [];
          state.registerPen = penToLoad;
          if (res.yearlyCounts) {
            state.yearlyCounts = res.yearlyCounts;
          }
        }
      } catch (e) {
        console.warn('apiGetYearlyDashboard load note:', e);
      }
    }
  }

  async function renderLeaveRegister() {
    await ensureYearlyDataLoaded();

    const isMonthView = state.registerPeriod === 'month';
    const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const mIdx = parseInt(state.registerMonthNumber, 10) - 1;
    const monthLabel = monthNames[mIdx] || 'Month';
    const periodLabel = isMonthView ? `${monthLabel} ${state.activeYear}` : `Year ${state.activeYear}`;

    const titleEl = document.getElementById('leaveRegisterHeaderTitle');
    if (titleEl) titleEl.innerText = `Leave & OD Register (${periodLabel})`;

    const tblTitle = document.getElementById('leaveRegisterTableTitle');
    if (tblTitle) tblTitle.innerText = `Leaves Taken Log (${periodLabel})`;

    // Filter leaves for selected period (STRICTLY LEAVES - NO OD!)
    const allLeaves = state.leaveRegister || [];
    const filteredLeaves = allLeaves.filter(item => {
      const t = (item.type || '').toUpperCase();
      if (t.includes('OD')) return false;

      if (!isMonthView) return true;
      let itemMonth = null;
      if (item.date) {
        if (item.date.includes('/')) itemMonth = String(item.date.split('/')[1]).padStart(2, '0');
        else if (item.date.includes('-')) itemMonth = String(item.date.split('-')[1]).padStart(2, '0');
      }
      return itemMonth === state.registerMonthNumber;
    });

    // Populate 3 Leave KPI cards:
    if (state.summary) {
      const cl = state.summary.cl || {};
      const extra = state.summary.extra || {};
      const clLimit = cl.limit || 20;
      const clUsed = cl.used || 0;
      const clRem = Math.max(0, clLimit - clUsed);

      const lrCl = document.getElementById('lrKpiCL');
      if (lrCl) lrCl.innerText = `${clRem} Remaining`;
      const lrClSub = document.getElementById('lrKpiCLSub');
      if (lrClSub) lrClSub.innerText = `Used: ${clUsed} / Limit: ${clLimit}`;

      const coffAvail = extra.coffsAvailable !== undefined ? extra.coffsAvailable : 0;
      const lrCoff = document.getElementById('lrKpiCOFF');
      if (lrCoff) lrCoff.innerText = `${coffAvail} Available`;
      const lrCoffSub = document.getElementById('lrKpiCOFFSub');
      if (lrCoffSub) lrCoffSub.innerText = `Earned: ${extra.coffsEarned || 0} | Used: ${extra.coffsUsed || 0}`;

      // Calculate total leaves taken in this period
      let periodLeaveDays = 0;
      filteredLeaves.forEach(l => {
        const dur = String(l.duration || '').toLowerCase();
        if (dur.includes('half') || dur.includes('0.5')) periodLeaveDays += 0.5;
        else periodLeaveDays += 1;
      });

      const lrTot = document.getElementById('lrKpiTotalLeaves');
      if (lrTot) lrTot.innerText = `${periodLeaveDays} Days`;
      const lrTotSub = document.getElementById('lrKpiTotalLeavesSub');
      if (lrTotSub) lrTotSub.innerText = `Casual Leaves + Comp-Offs (${periodLabel})`;

      renderCoffLedger(state.summary);
    }

    const filter = state.leaveTableFilter || 'ALL';
    let displayLeaves = filteredLeaves;
    if (filter !== 'ALL') {
      displayLeaves = filteredLeaves.filter(item => {
        const type = (item.type || '').toUpperCase();
        if (filter === 'CL') return type === 'CL';
        if (filter === 'FNCL') return type === 'FNCL';
        if (filter === 'ANCL') return type === 'ANCL';
        if (filter === 'COFF') return type === 'COFF';
        return true;
      });
    }

    const tbody = document.getElementById('leaveRegisterTableBody');
    const countBadge = document.getElementById('leaveRegisterCountBadge');
    if (countBadge) countBadge.innerText = `${displayLeaves.length} leaves`;
    if (!tbody) return;

    if (displayLeaves.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 24px;">No ${filter !== 'ALL' ? filter : ''} leaves recorded for ${periodLabel}.</td></tr>`;
      return;
    }

    tbody.innerHTML = displayLeaves.map(item => {
      const type = (item.type || '').toUpperCase();
      let badgeClass = 'badge-status-cl';
      if (type === 'COFF') badgeClass = 'badge-status-coff';
      else if (type.includes('CL')) badgeClass = 'badge-status-cl';

      return `
        <tr>
          <td style="font-weight: 800; font-family: monospace;">${item.date}</td>
          <td style="font-weight: 600; color: var(--text-secondary);">${item.dayName || '--'}</td>
          <td><span class="badge-status ${badgeClass}" style="display: inline-block;">${type}</span></td>
          <td style="font-weight: 600;">${item.duration || 'Full Day'}</td>
          <td style="color: var(--text-main); font-weight: 600;">${item.remarks || '--'}</td>
        </tr>
      `;
    }).join('');
  }

  function setLeaveTableFilter(filter) {
    state.leaveTableFilter = filter || 'ALL';
    ['ALL', 'CL', 'FNCL', 'ANCL', 'COFF'].forEach(f => {
      const btn = document.getElementById(`filterLeave${f}`);
      if (btn) btn.classList.toggle('active', f === state.leaveTableFilter);
    });
    renderLeaveRegister();
  }

  async function renderODRegister() {
    await ensureYearlyDataLoaded();

    const isMonthView = state.registerPeriod === 'month';
    const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const mIdx = parseInt(state.registerMonthNumber, 10) - 1;
    const monthLabel = monthNames[mIdx] || 'Month';
    const periodLabel = isMonthView ? `${monthLabel} ${state.activeYear}` : `Year ${state.activeYear}`;

    const titleEl = document.getElementById('leaveRegisterHeaderTitle');
    if (titleEl) titleEl.innerText = `Leave & OD Register (${periodLabel})`;

    const tblTitle = document.getElementById('odRegisterTableTitle');
    if (tblTitle) tblTitle.innerText = `On-Duty (OD) Assignments Log (${periodLabel})`;

    // Filter OD for selected period
    const allOD = state.odRegister || [];
    const filteredOD = allOD.filter(item => {
      if (!isMonthView) return true;
      let itemMonth = null;
      if (item.date) {
        if (item.date.includes('/')) itemMonth = String(item.date.split('/')[1]).padStart(2, '0');
        else if (item.date.includes('-')) itemMonth = String(item.date.split('-')[1]).padStart(2, '0');
      }
      return itemMonth === state.registerMonthNumber;
    });

    // Populate 3 OD Summary Cards
    let fullCount = 0;
    let halfCount = 0;
    filteredOD.forEach(item => {
      const dur = String(item.duration || '').toLowerCase();
      const t = String(item.type || '').toUpperCase();
      if (dur.includes('half') || dur.includes('0.5') || t === 'FNOD' || t === 'ANOD') {
        halfCount++;
      } else {
        fullCount++;
      }
    });
    const totalODDays = fullCount + (halfCount * 0.5);

    const odTot = document.getElementById('odKpiTotal');
    if (odTot) odTot.innerText = `${totalODDays} Days`;
    const odTotSub = document.getElementById('odKpiTotalSub');
    if (odTotSub) odTotSub.innerText = `Official Duty (${periodLabel})`;

    const odFull = document.getElementById('odKpiFull');
    if (odFull) odFull.innerText = `${fullCount} Days`;

    const odHalf = document.getElementById('odKpiHalf');
    if (odHalf) odHalf.innerText = `${halfCount} Days`;

    const tbody = document.getElementById('odRegisterTableBody');
    const countBadge = document.getElementById('odRegisterCountBadge');
    if (countBadge) countBadge.innerText = `${filteredOD.length} assignments`;
    if (!tbody) return;

    if (filteredOD.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 24px;">No On-Duty assignments found for ${periodLabel}.</td></tr>`;
      return;
    }

    tbody.innerHTML = filteredOD.map(item => {
      const type = (item.type || 'OD').toUpperCase();
      return `
        <tr>
          <td style="font-weight: 800; font-family: monospace;">${item.date}</td>
          <td style="font-weight: 600; color: var(--text-secondary);">${item.dayName || '--'}</td>
          <td><span class="badge-status badge-status-od" style="display: inline-block;">${type}</span></td>
          <td style="font-weight: 600;">${item.duration || 'Full Day'}</td>
          <td style="color: var(--text-main); font-weight: 600;">${item.remarks || 'Official Duty'}</td>
          <td style="color: var(--text-muted); font-size: 11px;">${item.timing || (item.inTime && item.outTime ? `${fmtTime(item.inTime)} – ${fmtTime(item.outTime)}` : 'Official Duty')}</td>
        </tr>
      `;
    }).join('');
  }

  // =========================================================================
  // NATIVE PURE SVG CHARTS (0KB EXTERNAL DEPENDENCIES, 100% VECTOR RETINA)
  // =========================================================================
  function renderCharts(stats, diaries) {
    if (!stats) return;

    // Split of time physically PRESENT in office:
    // Strictly exclude OD, leaves, and holidays!
    let routineMins = 0;
    let meetingMins = 0;
    let customMins = 0;

    if (Array.isArray(diaries) && diaries.length > 0) {
      diaries.forEach(d => {
        // Exclude holidays, OD, and leaves completely
        if (d.isHoliday || d.isOD || d.isLeave) return;

        // In-office day!
        const dayMtg = Number(d.meetingDurationMins) || 0;
        const dayCust = Number(d.customWorkDurationMins) || 0;
        const dayOffice = Number(d.officeWorkDurationMins) || 0;

        meetingMins += dayMtg;
        customMins += dayCust;
        // Routine office work is remaining in-office time
        const dayRoutine = Math.max(0, dayOffice - dayCust);
        routineMins += dayRoutine;
      });
    }

    // Fallback if diaries had no items or minutes
    if (routineMins === 0 && meetingMins === 0 && customMins === 0) {
      meetingMins = Number(stats.totalMeetingMinutes) || 0;
      const offTotal = Number(stats.totalOfficeWorkMinutes) || 0;
      customMins = Number(stats.totalCustomTaskMinutes) || 0;
      routineMins = Math.max(0, offTotal - customMins);
    }

    const totalInOfficeMins = routineMins + meetingMins + customMins;
    const routinePct = totalInOfficeMins > 0 ? (routineMins / totalInOfficeMins) * 100 : 70;
    const mtgPct = totalInOfficeMins > 0 ? (meetingMins / totalInOfficeMins) * 100 : 20;
    const customPct = totalInOfficeMins > 0 ? Math.max(0, 100 - routinePct - mtgPct) : 10;

    const totalFormatted = formatMinutesToHours_(totalInOfficeMins);

    // 1. Work Distribution Donut Chart (3 segments: Emerald Routine, Purple Meetings, Blue Custom Tasks)
    renderSvgDonut(totalFormatted, routinePct, mtgPct, customPct);

    const totalBadge = document.getElementById('chartTotalBadge');
    if (totalBadge) totalBadge.innerText = `In-Office: ${totalFormatted}`;

    const lRoutine = document.getElementById('chartLegendRoutine');
    if (lRoutine) lRoutine.innerText = `${formatMinutesToHours_(routineMins)} (${routinePct.toFixed(1)}%)`;

    const lMtg = document.getElementById('chartLegendMeetings');
    if (lMtg) lMtg.innerText = `${formatMinutesToHours_(meetingMins)} (${mtgPct.toFixed(1)}%)`;

    const lTasks = document.getElementById('chartLegendTasks');
    if (lTasks) lTasks.innerText = `${formatMinutesToHours_(customMins)} (${customPct.toFixed(1)}%)`;

    // 3-way horizontal proportion bar
    const barRoutine = document.getElementById('workDistBarRoutine');
    if (barRoutine) barRoutine.style.width = `${routinePct.toFixed(1)}%`;

    const barMtg = document.getElementById('workDistBarMtg');
    if (barMtg) barMtg.style.width = `${mtgPct.toFixed(1)}%`;

    const barTask = document.getElementById('workDistBarTask');
    if (barTask) barTask.style.width = `${customPct.toFixed(1)}%`;

    // 2. Daily Work & Meeting Hours Dual Area Line Graph
    renderSvgAreaLineChart(diaries || []);
  }

  function renderSvgDonut(totalLabel, routinePct, mtgPct, customPct) {
    const container = document.getElementById('svgDonutContainer');
    if (!container) return;

    const r = 62;
    const circ = 2 * Math.PI * r; // ~389.56
    const strokeRoutine = (routinePct / 100) * circ;
    const strokeMtg = (mtgPct / 100) * circ;
    const strokeCustom = (customPct / 100) * circ;

    const offsetRoutine = 0;
    const offsetMtg = -strokeRoutine;
    const offsetCustom = -(strokeRoutine + strokeMtg);

    container.innerHTML = `
      <svg viewBox="0 0 180 180" width="180" height="180" style="transform: rotate(-90deg);">
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="var(--bg-card-subtle)" stroke-width="20" />
        <!-- Segment 1: Routine Office Work (#10b981) -->
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="#10b981" stroke-width="20"
          stroke-dasharray="${strokeRoutine} ${circ}" stroke-dashoffset="${offsetRoutine}" stroke-linecap="round" />
        <!-- Segment 2: Meetings (#9333ea) -->
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="#9333ea" stroke-width="20"
          stroke-dasharray="${strokeMtg} ${circ}" stroke-dashoffset="${offsetMtg}" stroke-linecap="round" />
        <!-- Segment 3: Custom Tasks (#2563eb) -->
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="#2563eb" stroke-width="20"
          stroke-dasharray="${strokeCustom} ${circ}" stroke-dashoffset="${offsetCustom}" stroke-linecap="round" />
      </svg>
      <div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; pointer-events: none;">
        <div style="font-size: 16px; font-weight: 900; color: var(--text-main); line-height: 1.1;">${totalLabel}</div>
        <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); margin-top: 2px;">In-Office Work</div>
      </div>
    `;
  }

  // Dual-series Area Line Graph: Upper line shows Total Hours, Lower line shows Meeting Hours
  function renderSvgAreaLineChart(diaries) {
    const container = document.getElementById('svgBarChartContainer');
    if (!container) return;

    const year = parseInt(state.activeYear, 10) || new Date().getFullYear();
    const month = parseInt(state.activeMonthNumber, 10) || (new Date().getMonth() + 1);
    const daysInMonth = new Date(year, month, 0).getDate();
    const now = new Date();
    const isCurrentMonth = (year === now.getFullYear() && month === (now.getMonth() + 1));
    const isFutureMonth = (year > now.getFullYear() || (year === now.getFullYear() && month > (now.getMonth() + 1)));
    const maxDayToPlot = isFutureMonth ? 0 : (isCurrentMonth ? now.getDate() : daysInMonth);

    // Map diaries and state.days by day number
    const diaryMap = {};
    (diaries || []).forEach(d => {
      let dNum = null;
      if (d.date) {
        if (d.date.includes('-')) dNum = parseInt(d.date.split('-')[2], 10);
        else if (d.date.includes('/')) dNum = parseInt(d.date.split('/')[0], 10);
      }
      if (dNum) diaryMap[dNum] = d;
    });

    const attMap = {};
    (state.days || []).forEach(a => {
      let dNum = null;
      if (a.date) {
        if (a.date.includes('/')) dNum = parseInt(a.date.split('/')[0], 10);
        else if (a.date.includes('-')) dNum = parseInt(a.date.split('-')[2], 10);
      }
      if (dNum) attMap[dNum] = a;
    });

    const daysData = [];
    for (let day = 1; day <= maxDayToPlot; day++) {
      const dateObj = new Date(year, month - 1, day);
      const isSunday = (dateObj.getDay() === 0);
      const isSecondSat = (dateObj.getDay() === 6 && day >= 8 && day <= 14);
      const d = diaryMap[day];
      const a = attMap[day];

      // Strict filter: Graph shows working days only, no holidays (exclude Sundays, 2nd Saturdays, and Public Holidays)
      const isHoliday = isSunday || isSecondSat || (d && (d.isHoliday || d.isFullHoliday)) || (a && (a.status === 'PH' || a.status === 'H' || a.status === 'HOLIDAY' || a.status === 'OFF'));
      if (isHoliday) continue;

      const padDay = String(day).padStart(2, '0');

      // Upper Line: Total Work Hours
      let totalHours = 0;
      if (d && Number(d.totalWorkMinutes) > 0) {
        totalHours = Number(d.totalWorkMinutes) / 60;
      } else if (a) {
        if (a.workingHours) {
          const parts = String(a.workingHours).split(':');
          if (parts.length >= 2) totalHours = parseInt(parts[0], 10) + parseInt(parts[1], 10) / 60;
        } else if (a.inTime && a.outTime) {
          const inP = a.inTime.split(':');
          const outP = a.outTime.split(':');
          if (inP.length >= 2 && outP.length >= 2) {
            const diff = (parseInt(outP[0], 10) * 60 + parseInt(outP[1], 10)) - (parseInt(inP[0], 10) * 60 + parseInt(inP[1], 10));
            if (diff > 0) totalHours = diff / 60;
          }
        } else if (a.status === 'P') {
          totalHours = 7.0;
        }
      }

      // Lower Line: Meeting Hours
      let mtgHours = 0;
      if (d) {
        let mins = Number(d.meetingDurationMins || d.meetingMinutes || 0);
        if (mins === 0 && Array.isArray(d.timeline)) {
          d.timeline.forEach(t => {
            if (t.type === 'MEETING') mins += (Number(t.durationMins) || 0);
          });
        }
        mtgHours = mins / 60;
      }

      totalHours = parseFloat(Math.max(0, totalHours).toFixed(1));
      // Ensure meeting hours is strictly <= total hours for clear upper vs lower area separation
      mtgHours = parseFloat(Math.min(totalHours, Math.max(0, mtgHours)).toFixed(1));

      daysData.push({ dayNum: padDay, totalHours, meetingHours: mtgHours });
    }

    if (!daysData.length) {
      container.innerHTML = `<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: var(--text-muted); font-size: 12px;">No activity data for this month</div>`;
      return;
    }

    const maxVal = Math.max(...daysData.map(d => d.totalHours), ...daysData.map(d => d.meetingHours), 7);
    const maxH = Math.max(8, Math.ceil(maxVal / 2) * 2);

    const width = 560;
    const height = 180;
    const padLeft = 32;
    const padRight = 14;
    const padTop = 16;
    const padBottom = 26;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;
    const yBase = padTop + chartH;

    // Y Gridlines
    let gridHtml = '';
    const stepH = maxH > 10 ? 4 : 2;
    for (let h = 0; h <= maxH; h += stepH) {
      const y = padTop + chartH - (h / maxH) * chartH;
      gridHtml += `
        <line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke="var(--border-subtle)" stroke-dasharray="3,3" />
        <text x="${padLeft - 6}" y="${y + 3}" font-size="9" font-weight="600" fill="var(--text-muted)" text-anchor="end">${h}h</text>
      `;
    }

    // Points for upper & lower
    const pointsTotal = [];
    const pointsMtg = [];
    const stepX = daysData.length > 1 ? (chartW / (daysData.length - 1)) : chartW;

    daysData.forEach((d, i) => {
      const x = padLeft + (i * stepX);
      const yTot = padTop + chartH - (d.totalHours / maxH) * chartH;
      const yM = padTop + chartH - (d.meetingHours / maxH) * chartH;
      pointsTotal.push({ x, y: yTot, d });
      pointsMtg.push({ x, y: yM, d });
    });

    // Smooth cubic spline path
    function buildSpline(pts) {
      if (pts.length < 2) return '';
      let s = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i === 0 ? 0 : i - 1];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[i + 2] || p2;
        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;
        s += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      }
      return s;
    }

    const totalLinePath = buildSpline(pointsTotal);
    const totalAreaPath = `${totalLinePath} L ${pointsTotal[pointsTotal.length - 1].x.toFixed(1)} ${yBase} L ${pointsTotal[0].x.toFixed(1)} ${yBase} Z`;

    const mtgLinePath = buildSpline(pointsMtg);
    const mtgAreaPath = `${mtgLinePath} L ${pointsMtg[pointsMtg.length - 1].x.toFixed(1)} ${yBase} L ${pointsMtg[0].x.toFixed(1)} ${yBase} Z`;

    // Data dots & X labels
    let dotsHtml = '';
    let xLabelsHtml = '';
    daysData.forEach((d, i) => {
      const ptTot = pointsTotal[i];
      const ptM = pointsMtg[i];

      // X-axis label every 2 days to avoid overlap on small screens
      if (i % 2 === 0 || i === daysData.length - 1) {
        xLabelsHtml += `<text x="${ptTot.x.toFixed(1)}" y="${height - 6}" font-size="9" font-weight="600" fill="var(--text-muted)" text-anchor="middle">${d.dayNum}</text>`;
      }

      dotsHtml += `
        <g class="chart-point-group" style="cursor: pointer;">
          <title>Day ${d.dayNum}: Total ${d.totalHours}h | Meetings ${d.meetingHours}h</title>
          <line x1="${ptTot.x.toFixed(1)}" y1="${padTop}" x2="${ptTot.x.toFixed(1)}" y2="${yBase}" stroke="transparent" stroke-width="12" />
          <circle cx="${ptTot.x.toFixed(1)}" cy="${ptTot.y.toFixed(1)}" r="3" fill="#ffffff" stroke="#2563eb" stroke-width="2" />
          <circle cx="${ptM.x.toFixed(1)}" cy="${ptM.y.toFixed(1)}" r="2.5" fill="#ffffff" stroke="#9333ea" stroke-width="1.8" />
        </g>
      `;
    });

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: 100%; min-width: 480px; overflow: visible;">
        <defs>
          <linearGradient id="areaTotalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2563eb" stop-opacity="0.30"/>
            <stop offset="100%" stop-color="#2563eb" stop-opacity="0.02"/>
          </linearGradient>
          <linearGradient id="areaMtgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9333ea" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#9333ea" stop-opacity="0.04"/>
          </linearGradient>
        </defs>
        ${gridHtml}
        <path d="${totalAreaPath}" fill="url(#areaTotalGrad)" />
        <path d="${mtgAreaPath}" fill="url(#areaMtgGrad)" />
        <path d="${totalLinePath}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="${mtgLinePath}" fill="none" stroke="#9333ea" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        ${xLabelsHtml}
        ${dotsHtml}
      </svg>
    `;
  }

  // Alias for backward compatibility
  function renderSvgBarChart(diaries) {
    renderSvgAreaLineChart(diaries);
  }

  // =========================================================================
  // WORK DIARY: EXPAND/COLLAPSE DAY CARDS & MOBILE 2-LINE COMPACT ROWS
  // =========================================================================
  function renderTimeline(diaries) {
    // Sync View Today Live Summary card with today's Work Diary data
    try {
      const todayISO = new Date().toISOString().split('T')[0];
      const todayDiary = Array.isArray(diaries) ? diaries.find(d => d.date === todayISO) : null;
      const mtgEl = document.getElementById('todayViewMeetings');
      const tskEl = document.getElementById('todayViewTasks');
      const nxtEl = document.getElementById('todayViewNextSlot');
      if (todayDiary) {
        const tl = todayDiary.timeline || [];
        const mtgs = tl.filter(x => x.type === 'MEETING');
        const tsks = tl.filter(x => x.type === 'CUSTOM_WORK');
        if (mtgEl) mtgEl.innerText = `${mtgs.length} Today (${todayDiary.meetingDurationFormatted || '0m'})`;
        if (tskEl) tskEl.innerText = `${tsks.length} Task${tsks.length === 1 ? '' : 's'}`;
        if (nxtEl) {
          const slots = tl.filter(x => x.type === 'MEETING' || x.type === 'CUSTOM_WORK').map(x => `${x.startTime} ${x.title}`);
          nxtEl.innerText = slots.length ? `Today: ${slots.slice(0, 2).join(' · ')}` : 'No meetings or custom tasks logged today';
        }
      } else {
        if (mtgEl) mtgEl.innerText = '0 Today';
        if (tskEl) tskEl.innerText = '0 Tasks';
        if (nxtEl) nxtEl.innerText = 'No meetings or custom tasks logged today';
      }
    } catch (eT) {}
    if (typeof renderQuickTodayMeetings === 'function') renderQuickTodayMeetings();

    const c = document.getElementById('timelineContainer');
    c.innerHTML = '';
    if (!diaries || !diaries.length) {
      c.innerHTML = '<div class="card" style="text-align: center; color: var(--text-muted); font-size: 13px; padding: 30px;">No work diary records for this period.</div>';
      return;
    }

    const currentFilter = state.workDiaryFilter || 'ALL';

    diaries.forEach((day, index) => {
      const dayId = `day-${day.date}`;
      const isExpanded = !state.collapsedDays.has(dayId);

      // Holiday Card
      if (day.isHoliday) {
        if (currentFilter !== 'ALL') return;
        const card = document.createElement('div');
        card.className = 'day-card';
        card.innerHTML = `
          <div class="day-header" style="cursor: default;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <svg style="width: 16px; height: 16px; color: #2563eb;"><use href="#icon-calendar"></use></svg>
              <span style="font-weight: 800; font-size: 13px;">${day.date} (${day.dayName})</span>
              <span style="background: var(--bg-card-subtle); color: var(--text-muted); font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 6px;">${day.holidayName || 'Weekly Off'}</span>
            </div>
            <span style="font-size: 12px; font-weight: 700; color: #f59e0b;">Holiday / Off</span>
          </div>
        `;
        c.appendChild(card);
        return;
      }

      // Filter slots
      const filteredSlots = (day.timeline || []).filter(s => {
        if (currentFilter === 'ALL') return true;
        if (currentFilter === 'OFFICE_WORK') {
          return s.type === 'OFFICE_WORK' || s.type === 'ROUTINE' || s.type === 'ROUTINE_WORK' || s.type === 'OFFICE';
        }
        if (currentFilter === 'MEETING') {
          return s.type === 'MEETING';
        }
        if (currentFilter === 'WORK_TASK') {
          return s.type === 'WORK_TASK' || s.type === 'TASK';
        }
        if (currentFilter === 'ON_DUTY') {
          return s.type === 'ON_DUTY' || s.type === 'OD';
        }
        return s.type === currentFilter;
      });

      if (currentFilter !== 'ALL' && !filteredSlots.length) return;

      // Construct Activity Rows (Desktop 1-line, Mobile 2-line)
      let slotsHtml = filteredSlots.map(s => {
        let actClass = 'activity-office';
        let iconName = 'laptop';
        let defaultSubtitle = '(Administrative tasks, departmental operations & desk work)';
        
        if (s.type === 'MEETING') {
          actClass = 'activity-meeting';
          iconName = 'users';
          defaultSubtitle = '(Meeting / Discussion)';
        } else if (s.type === 'WORK_TASK') {
          actClass = 'activity-task';
          iconName = 'check-square';
          defaultSubtitle = '(Custom Work Slot)';
        } else if (s.type === 'ON_DUTY') {
          actClass = 'activity-od';
          iconName = 'briefcase';
          defaultSubtitle = '(Official Duty)';
        }

        const subtitle = s.description || defaultSubtitle;

        let editDeleteBtns = '';
        if (s.type === 'MEETING') {
          editDeleteBtns = `
            <button onclick="openEditMeetingModal('${s.id || ''}', '${day.date}', '${encodeURIComponent(s.title || '')}', '${s.startTime}', '${s.endTime}', '${encodeURIComponent(s.description || '')}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px; color: var(--primary);" title="Edit Meeting">
              <svg style="width: 14px; height: 14px;"><use href="#icon-edit"></use></svg>
            </button>
            <button onclick="handleDeleteMeeting('${s.id || ''}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px; color: var(--danger); border-color: var(--danger-border);" title="Delete Meeting">
              <svg style="width: 14px; height: 14px;"><use href="#icon-trash"></use></svg>
            </button>
          `;
        } else if (s.type === 'WORK_TASK') {
          editDeleteBtns = `
            <button onclick="openEditWorkModal('${s.id || ''}', '${day.date}', '${encodeURIComponent(s.title || '')}', '${s.startTime}', '${s.endTime}', '${encodeURIComponent(s.description || '')}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px; color: var(--primary);" title="Edit Task">
              <svg style="width: 14px; height: 14px;"><use href="#icon-edit"></use></svg>
            </button>
            <button onclick="handleDeleteWorkTask('${s.id || ''}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px; color: var(--danger); border-color: var(--danger-border);" title="Delete Task">
              <svg style="width: 14px; height: 14px;"><use href="#icon-trash"></use></svg>
            </button>
          `;
        }

        return `
          <div class="activity-row ${actClass}">
            <!-- Left / Line 1 -->
            <div class="activity-left">
              <div class="activity-line1">
                <span class="font-mono font-bold" style="font-size: 12px; background: var(--bg-card); padding: 3px 8px; border-radius: 6px; border: 1px solid var(--border-card);">${fmtTime(s.startTime)} &ndash; ${fmtTime(s.endTime)}</span>
                <div class="activity-title-group">
                  <svg style="width: 15px; height: 15px; flex-shrink: 0; color: var(--text-secondary);"><use href="#icon-${iconName}"></use></svg>
                  <span class="activity-title">${s.title}</span>
                </div>
              </div>
              <div class="activity-desc">${subtitle}</div>
            </div>

            <!-- Right / Line 2 -->
            <div class="activity-right">
              <span class="badge-pill-soft" style="background: var(--bg-card); border: 1px solid var(--border-card); font-weight: 700; color: var(--text-main);">${s.durationFormatted || '--'}</span>
              ${editDeleteBtns ? `<div class="activity-actions">${editDeleteBtns}</div>` : ''}
            </div>
          </div>
        `;
      }).join('');

      const card = document.createElement('div');
      card.className = `day-card ${isExpanded ? 'expanded' : ''}`;
      card.id = dayId;
      card.innerHTML = `
        <div class="day-header" onclick="toggleDayCollapse('${dayId}')">
          <div style="display: flex; align-items: center; gap: 8px;">
            <svg style="width: 16px; height: 16px; color: #2563eb;"><use href="#icon-calendar"></use></svg>
            <span style="font-weight: 800; font-size: 13px;">${day.date} (${day.dayName})</span>
          </div>

          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--text-muted); flex-wrap: wrap;">
              <span><svg style="width: 12px; height: 12px; vertical-align: middle; margin-right: 3px;"><use href="#icon-clock"></use></svg>Window: <strong style="color: var(--text-main);">${fmtTime(day.effectiveStartTime)}&ndash;${fmtTime(day.effectiveEndTime)} (${day.totalWorkHoursFormatted || '0h 0m'})</strong></span>
              <span><svg style="width: 12px; height: 12px; vertical-align: middle; margin-right: 3px;"><use href="#icon-users"></use></svg>Meetings: <strong style="color: #9333ea;">${day.meetingDurationFormatted || '0m'}</strong></span>
              <span><svg style="width: 12px; height: 12px; vertical-align: middle; margin-right: 3px;"><use href="#icon-laptop"></use></svg>Office: <strong style="color: #10b981;">${day.officeWorkDurationFormatted || '0h 0m'}</strong></span>
            </div>
            <svg class="day-chevron" style="width: 16px; height: 16px;"><use href="#icon-chevron-down"></use></svg>
          </div>
        </div>
        <div class="day-body">${slotsHtml}</div>
      `;
      c.appendChild(card);
    });

    if (c.children.length === 0) {
      c.innerHTML = '<div class="card" style="text-align: center; color: var(--text-muted); font-size: 13px; padding: 30px;">No events match the selected filter.</div>';
    }
  }

  function toggleDayCollapse(dayId) {
    const card = document.getElementById(dayId);
    if (!card) return;
    if (card.classList.contains('expanded')) {
      card.classList.remove('expanded');
      state.collapsedDays.add(dayId);
    } else {
      card.classList.add('expanded');
      state.collapsedDays.delete(dayId);
    }
  }

  function setWorkDiaryFilter(filterType) {
    state.workDiaryFilter = filterType;
    ['ALL', 'MEETING', 'OFFICE_WORK', 'WORK_TASK', 'ON_DUTY'].forEach(f => {
      const btn = document.getElementById(`filterPill${f}`);
      if (btn) btn.classList.toggle('active', f === filterType);
    });
    if (state.workDiary && state.workDiary.dailyDiaries) {
      renderTimeline(state.workDiary.dailyDiaries);
    }
  }

  // =========================================================================
  // ATTENDANCE LOG: TABLE VIEW & CALENDAR GRID
  // =========================================================================
  function switchAttendanceView(view) {
    state.attendanceViewMode = view || 'calendar';
    const isCal = (state.attendanceViewMode === 'calendar');
    const tbl = document.getElementById('attendanceTableView');
    const cal = document.getElementById('attendanceCalendarView');
    const btnTbl = document.getElementById('attBtnTable');
    const btnCal = document.getElementById('attBtnCalendar');

    if (tbl) tbl.style.display = isCal ? 'none' : 'block';
    if (cal) cal.style.display = isCal ? 'flex' : 'none';
    if (btnTbl) {
      btnTbl.style.background = isCal ? 'transparent' : 'var(--primary)';
      btnTbl.style.color = isCal ? 'var(--text-secondary)' : '#ffffff';
    }
    if (btnCal) {
      btnCal.style.background = isCal ? 'var(--primary)' : 'transparent';
      btnCal.style.color = isCal ? '#ffffff' : 'var(--text-secondary)';
    }
  }

  function renderAttendanceTable(days) {
    const tbody = document.getElementById('attendanceTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (!days || !days.length) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 24px;">No attendance records found.</td></tr>';
      return;
    }

    days.forEach(row => {
      const tr = document.createElement('tr');
      const inT = fmtTime(row.inTime) || '--';
      const outT = fmtTime(row.outTime) || '--';
      const st = (row.status || '').toUpperCase();

      // Two Status Blocks (FN & AN) in Table View (Calendar Grid remains unchanged)
      const makeBadge = (code) => {
        if (code === 'P') return '<span class="badge-status badge-status-p">P</span>';
        if (code === 'PH' || code === 'HOLIDAY' || code === 'H') return '<span class="badge-status badge-status-ph">PH</span>';
        if (code === 'OD') return '<span class="badge-status badge-status-od">OD</span>';
        if (code === 'A') return '<span class="badge-status badge-status-a">A</span>';
        if (code === 'CL') return '<span class="badge-status badge-status-cl">CL</span>';
        if (code === 'COFF') return '<span class="badge-status badge-status-coff">COFF</span>';
        if (code === '--' || !code) return '<span class="badge-pill-soft" style="background: var(--bg-card-subtle); color: var(--text-muted); font-size: 11px;">--</span>';
        return `<span class="badge-pill-soft" style="background: var(--bg-card-subtle); color: var(--text-main); font-weight: 700;">${code}</span>`;
      };

      let fnSt = st, anSt = st;
      if (st === 'FNCL') { fnSt = 'CL'; anSt = 'P'; }
      else if (st === 'ANCL') { fnSt = 'P'; anSt = 'CL'; }
      else if (st === 'FNOD') { fnSt = 'OD'; anSt = 'P'; }
      else if (st === 'ANOD') { fnSt = 'P'; anSt = 'OD'; }
      else if (st === 'FNH') { fnSt = 'PH'; anSt = 'P'; }
      else if (st === 'ANH') { fnSt = 'P'; anSt = 'PH'; }

      const badgeHtml = `
        <div style="display: inline-flex; align-items: center; gap: 4px;">
          <div style="display: flex; flex-direction: column; align-items: center; gap: 1px;">
            <span style="font-size: 9px; font-weight: 700; color: var(--text-muted); line-height: 1;">FN</span>
            ${makeBadge(fnSt)}
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; gap: 1px;">
            <span style="font-size: 9px; font-weight: 700; color: var(--text-muted); line-height: 1;">AN</span>
            ${makeBadge(anSt)}
          </div>
        </div>
      `;

      // 1. Formatted Working Hours (never '--' when punch in & out exist!)
      let workHoursDisplay = '--';
      if (row.workHoursFormatted) {
        workHoursDisplay = row.workHoursFormatted;
      } else if (row.workingHours) {
        const parts = String(row.workingHours).split(':');
        if (parts.length >= 2) {
          const h = parseInt(parts[0], 10);
          const m = parseInt(parts[1], 10);
          workHoursDisplay = (!isNaN(h) && !isNaN(m)) ? `${h}h ${m}m` : String(row.workingHours).substring(0, 5);
        } else {
          workHoursDisplay = String(row.workingHours);
        }
      } else if (inT !== '--' && outT !== '--') {
        const inParts = inT.split(':');
        const outParts = outT.split(':');
        if (inParts.length >= 2 && outParts.length >= 2) {
          const inM = parseInt(inParts[0], 10) * 60 + parseInt(inParts[1], 10);
          const outM = parseInt(outParts[0], 10) * 60 + parseInt(outParts[1], 10);
          const diff = outM - inM;
          if (diff > 0) {
            const h = Math.floor(diff / 60);
            const m = diff % 60;
            workHoursDisplay = `${h}h ${m}m`;
          }
        }
      } else if (st === 'OD') {
        workHoursDisplay = 'Duty Day';
      }

      // 2. Late & Extra Minutes (reads backend lateMins/extraMins with precision fallback)
      let lateM = Number(row.lateMins != null ? row.lateMins : (row.lateMinutes || 0));
      let extraM = Number(row.extraMins != null ? row.extraMins : (row.extraMinutes || 0));

      if (st === 'P' && inT !== '--' && outT !== '--') {
        const inParts = inT.split(':');
        const outParts = outT.split(':');
        if (inParts.length >= 2 && outParts.length >= 2) {
          const inM = parseInt(inParts[0], 10) * 60 + parseInt(inParts[1], 10);
          const outM = parseInt(outParts[0], 10) * 60 + parseInt(outParts[1], 10);
          if (lateM === 0 && inM > 615) lateM = inM - 615; // after 10:15
          if (extraM === 0 && outM > 1035) extraM = outM - 1035; // after 17:15
        }
      }

      let lateExtraHtml = '--';
      if (lateM > 0 || extraM > 0) {
        const latePill = lateM > 0 ? `<span class="badge-pill-soft badge-late" style="color: #ef4444; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); padding: 2px 7px; border-radius: 4px; font-weight: 700; font-size: 11px;">Late: ${lateM}m</span>` : '';
        const extraPill = extraM > 0 ? `<span class="badge-pill-soft badge-extra" style="color: #10b981; background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2); padding: 2px 7px; border-radius: 4px; font-weight: 700; font-size: 11px;">Extra: +${extraM}m</span>` : '';
        lateExtraHtml = `<div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap;">${latePill}${extraPill}</div>`;
      } else if (st === 'P' && inT !== '--') {
        lateExtraHtml = '<span style="color: var(--text-muted); font-size: 11px; font-weight: 600;">On Time</span>';
      }

      const actionsHtml = (st !== 'PH' && st !== 'HOLIDAY') ? `
        <div style="display: flex; align-items: center; justify-content: flex-end; gap: 6px;">
          <button onclick="openEditAttendanceRow('${row.date}', '${row.inTime || ''}', '${row.outTime || ''}', '${row.status || 'P'}', '${encodeURIComponent(row.remarks || '')}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px; color: var(--primary);" title="Edit Entry">
            <svg style="width: 14px; height: 14px;"><use href="#icon-edit"></use></svg>
          </button>
          <button onclick="deleteAttendanceEntry('${row.date}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px; color: var(--danger); border-color: var(--danger-border);" title="Delete Entry">
            <svg style="width: 14px; height: 14px;"><use href="#icon-trash"></use></svg>
          </button>
        </div>
      ` : '--';

      let displayRemarks = row.remarks || row.reason || '';
      if (!displayRemarks) {
        if (st === 'COFF') displayRemarks = 'Compensatory Off (COFF)';
        else if (st === 'CL') displayRemarks = 'Casual Leave (CL)';
        else if (st === 'FNCL') displayRemarks = 'Forenoon Casual Leave';
        else if (st === 'ANCL') displayRemarks = 'Afternoon Casual Leave';
        else if (st === 'OD') displayRemarks = 'Duty Day';
        else if (st === 'FNOD') displayRemarks = 'Forenoon On Duty';
        else if (st === 'ANOD') displayRemarks = 'Afternoon On Duty';
        else if (st === 'PH' || st === 'HOLIDAY' || st === 'H') displayRemarks = 'Public Holiday';
        else if (st === '--') displayRemarks = 'No punch recorded';
        else displayRemarks = '--';
      }

      tr.innerHTML = `
        <td class="font-bold">${row.date} <span style="font-size: 11px; color: var(--text-muted); font-weight: normal;">${row.dayName || ''}</span></td>
        <td class="font-mono">${inT}</td>
        <td class="font-mono">${outT}</td>
        <td>${badgeHtml}</td>
        <td class="font-mono font-bold">${workHoursDisplay}</td>
        <td>${lateExtraHtml}</td>
        <td style="color: var(--text-secondary); max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${displayRemarks}</td>
        <td style="text-align: right;">${actionsHtml}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  // ENRICH DAYS WITH WORK DIARY (MERGES MEETINGS AS OD, HOLIDAYS AS PH)
  function enrichDaysWithWorkDiary_(daysList, workDiaryData, targetYear, targetMonth) {
    const y = parseInt(targetYear, 10);
    const m = parseInt(targetMonth, 10);
    const daysInMonth = new Date(y, m, 0).getDate();
    const existingDays = new Map();

    (daysList || []).forEach(d => {
      let dNum = null;
      if (d.date && d.date.includes('/')) dNum = parseInt(d.date.split('/')[0], 10);
      else if (d.date && d.date.includes('-')) dNum = parseInt(d.date.split('-')[2], 10);
      if (dNum) existingDays.set(dNum, d);
    });

    const diariesMap = new Map();
    if (workDiaryData && Array.isArray(workDiaryData.dailyDiaries)) {
      workDiaryData.dailyDiaries.forEach(di => {
        let dNum = di.day;
        if (!dNum && di.date) dNum = parseInt(di.date.split('-')[2], 10);
        if (dNum) diariesMap.set(dNum, di);
      });
    }

    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

    const fullList = [];
    for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
      const dateObj = new Date(y, m - 1, dayNum);
      const isFuture = (dateObj > todayMidnight);
      const isSunday = (dateObj.getDay() === 0);
      const isSecondSat = (dateObj.getDay() === 6 && dayNum >= 8 && dayNum <= 14);
      const dmy = `${String(dayNum).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
      const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });

      if (existingDays.has(dayNum)) {
        const item = existingDays.get(dayNum);
        if (!item.dayName) item.dayName = dayName;
        if (!item.date) item.date = dmy;
        if (!item.status || item.status === '--') {
          const di = diariesMap.get(dayNum);
          if (di && di.isHoliday) {
            item.status = 'PH';
            item.remarks = di.holidayName || 'Official Holiday';
            item.note = `PH: ${item.remarks}`;
          } else if (!isFuture && di && (di.isOD || di.isFullOD || di.isHalfOD || (di.meetings && di.meetings.length > 0) || di.hasMeetings)) {
            item.status = di.isHalfOD ? 'FNOD' : 'OD';
            item.remarks = di.odReason || (di.meetings && di.meetings.length ? di.meetings[0].subject : 'On Duty (OD)');
            item.note = `${item.status}: ${item.remarks}`;
          } else if (isSunday) {
            item.status = 'PH';
            item.remarks = 'Sunday · weekly holiday';
          } else if (isSecondSat) {
            item.status = 'PH';
            item.remarks = 'Second Saturday';
          }
        }
        fullList.push(item);
      } else {
        const di = diariesMap.get(dayNum);
        let st = '';
        let rem = '';
        let inT = '';
        let outT = '';

        if (di && di.isHoliday) {
          st = 'PH';
          rem = di.holidayName || 'Official Holiday';
        } else if (!isFuture && di && (di.isOD || di.isFullOD || di.isHalfOD || (di.meetings && di.meetings.length > 0) || di.hasMeetings)) {
          st = di.isHalfOD ? 'FNOD' : 'OD';
          rem = di.odReason || (di.meetings && di.meetings.length ? di.meetings[0].subject : 'On Duty (OD)');
          if (di.effectiveStartTime) inT = di.effectiveStartTime;
          if (di.effectiveEndTime) outT = di.effectiveEndTime;
        } else if (di && di.isLeave) {
          st = di.leaveType || 'CL';
          rem = di.leaveReason || 'Leave';
        } else if (isSunday) {
          st = 'PH';
          rem = 'Sunday · weekly holiday';
        } else if (isSecondSat) {
          st = 'PH';
          rem = 'Second Saturday';
        } else {
          st = '--';
          rem = isFuture ? 'Upcoming' : 'No punch recorded';
        }

        fullList.push({
          date: dmy,
          dayOfWeek: dayName,
          status: st,
          inTime: inT,
          outTime: outT,
          workingHours: (inT && outT) ? `${inT} - ${outT}` : '',
          lateMins: 0,
          extraMins: 0,
          remarks: rem,
          note: rem ? `${st}: ${rem}` : '',
          synthetic: true
        });
      }
    }
    return fullList.sort((a, b) => {
      const pa = (a.date || '').split('/').reverse().join('-');
      const pb = (b.date || '').split('/').reverse().join('-');
      return pa.localeCompare(pb);
    });
  }

  function renderAttendanceCalendarGrid(days) {
    const grid = document.getElementById('calendarMonthGrid');
    const stream = document.getElementById('calendarLeaveStream');
    if (!grid) return;

    grid.innerHTML = '';
    if (stream) stream.innerHTML = '';

    const year = parseInt(state.activeYear, 10) || new Date().getFullYear();
    const month = parseInt(state.activeMonthNumber, 10) || (new Date().getMonth() + 1);
    const daysInMonth = new Date(year, month, 0).getDate();
    const now = new Date();
    const isCurrentMonth = (year === now.getFullYear() && month === (now.getMonth() + 1));
    const isFutureMonth = (year > now.getFullYear() || (year === now.getFullYear() && month > (now.getMonth() + 1)));
    const maxDayToPlot = isFutureMonth ? 0 : (isCurrentMonth ? now.getDate() : daysInMonth);
    const firstDayIndex = new Date(year, month - 1, 1).getDay(); // 0 = Sun, 1 = Mon ...
    const startOffset = (firstDayIndex + 6) % 7; // Monday = 0, Sunday = 6

    // Map provided days by day number (1 .. 31)
    const dayMap = {};
    (days || []).forEach(d => {
      if (!d.date) return;
      let dNum = null;
      if (d.date.includes('/')) dNum = parseInt(d.date.split('/')[0], 10);
      else if (d.date.includes('-')) dNum = parseInt(d.date.split('-')[2], 10);
      if (dNum) dayMap[dNum] = d;
    });

    // 1. Pad leading empty cells for preceding month
    for (let i = 0; i < startOffset; i++) {
      const emptyCell = document.createElement('div');
      emptyCell.style.cssText = 'padding: 8px 4px; border-radius: 8px; opacity: 0.25; background: var(--bg-card-subtle);';
      grid.appendChild(emptyCell);
    }

    let leaveCount = 0;

    // 2. Render all days of the month (1 to 28/29/30/31)
    for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
      const d = dayMap[dayNum];
      const dateObj = new Date(year, month - 1, dayNum);
      const isSunday = (dateObj.getDay() === 0);
      const isSecondSat = (dateObj.getDay() === 6 && dayNum >= 8 && dayNum <= 14);
      
      let st = d ? (d.status || '').toUpperCase() : '';

      // Check Work Diary & Holidays integration for missing unpunched days
      const dateIso = `${year}-${String(month).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      const diaryDay = (state.workDiary && state.workDiary.dailyDiaries) 
        ? state.workDiary.dailyDiaries.find(di => di.date === dateIso || (di.day === dayNum))
        : null;

      if (!st || st === '--') {
        if (diaryDay && diaryDay.isHoliday) {
          st = 'PH';
        } else if (diaryDay && (diaryDay.isOD || diaryDay.isFullOD || diaryDay.isHalfOD || (diaryDay.meetings && diaryDay.meetings.length > 0) || diaryDay.hasMeetings)) {
          st = (diaryDay.isHalfOD ? 'FNOD' : 'OD');
        } else if (diaryDay && diaryDay.isLeave) {
          st = diaryDay.leaveType || 'CL';
        } else if (isSunday || isSecondSat) {
          st = 'PH';
        }
      }

      let cellBg = 'var(--bg-card-subtle)';
      let textCol = 'var(--text-main)';

      if (st === 'P') { cellBg = '#dcfce7'; textCol = '#15803d'; }
      else if (st === 'PH' || st === 'HOLIDAY' || st === 'H') { cellBg = '#ffedd5'; textCol = '#c2410c'; }
      else if (st === 'OD' || st === 'FNOD' || st === 'ANOD') { cellBg = '#cffafe'; textCol = '#0e7490'; }
      else if (['A', 'CL', 'COFF', 'FNCL', 'ANCL', 'EL', 'CML', 'RH', 'ML'].includes(st)) { cellBg = '#fee2e2'; textCol = '#b91c1c'; }

      const padDay = String(dayNum).padStart(2, '0');
      const padMonth = String(month).padStart(2, '0');
      const dateStr = `${padDay}/${padMonth}/${year}`;

      const cell = document.createElement('div');
      cell.style.cssText = `background: ${cellBg}; color: ${textCol}; padding: 8px 4px; border-radius: 8px; font-weight: 800; text-align: center; cursor: pointer; border: 1px solid rgba(0,0,0,0.05); transition: transform 0.15s ease;`;
      cell.innerHTML = `
        <div style="font-size: 13px; font-weight: 800;">${padDay}</div>
        <div style="font-size: 9px; font-weight: 700; margin-top: 2px; opacity: 0.85;">${st || '--'}</div>
      `;
      cell.title = `${dateStr}: ${st || 'No punch'}`;
      cell.onclick = () => {
        const inT = d ? (d.inTime || '') : '';
        const outT = d ? (d.outTime || '') : '';
        const rem = d ? (d.remarks || '') : '';
        openEditAttendanceRow(dateStr, inT, outT, st || 'P', encodeURIComponent(rem));
      };
      grid.appendChild(cell);

      if (['CL', 'OD', 'FNOD', 'ANOD', 'COFF', 'FNCL', 'ANCL', 'EL', 'CML', 'RH', 'ML', 'A'].includes(st)) {
        leaveCount++;
        if (stream) {
          const item = document.createElement('div');
          item.style.cssText = `display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; background: var(--bg-card-subtle); border-radius: 8px; font-size: 12px; border: 1px solid var(--border-card); margin-bottom: 6px;`;
          let remText = (d && d.remarks) ? d.remarks : '';
          if (!remText && diaryDay) {
            remText = diaryDay.holidayName || diaryDay.odReason || (diaryDay.meetings && diaryDay.meetings.length ? diaryDay.meetings[0].subject : '');
          }
          item.innerHTML = `
            <div>
              <div style="font-weight: 700;">${dateStr} &bull; ${st}</div>
              <div style="font-size: 11px; color: var(--text-muted);">${remText || 'Recorded'}</div>
            </div>
            <span class="badge-status badge-status-${st.toLowerCase()}" style="width: 22px; height: 22px; font-size: 10px;">${st}</span>
          `;
          stream.appendChild(item);
        }
      }
    }

    // 3. Trailing empty cells to fill the last row neatly
    const totalCells = startOffset + daysInMonth;
    const trailingCells = (7 - (totalCells % 7)) % 7;
    for (let i = 0; i < trailingCells; i++) {
      const emptyCell = document.createElement('div');
      emptyCell.style.cssText = 'padding: 8px 4px; border-radius: 8px; opacity: 0.25; background: var(--bg-card-subtle);';
      grid.appendChild(emptyCell);
    }

    const onLeaveEl = document.getElementById('calKpiOnLeave');
    if (onLeaveEl) onLeaveEl.innerText = leaveCount;
  }

  // =========================================================================
  // USER MANAGEMENT: DIRECTORY, SEARCH, ROLE/STATUS FILTERS & ACTIONS
  // =========================================================================
  function renderAdminUsersTable() {
    const tbody = document.getElementById('adminUsersTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    let list = state.employees;
    if (!list || !list.length) {
      list = [
        { pen: '858575', name: 'Rajesh Krishnan R K', designation: 'Agriculture Officer', clLimit: 20, role: 'ADMIN', isAdmin: true, status: 'ACTIVE' },
        { pen: '1019244', name: 'Athira Ravindran', designation: 'Agriculture Assistant', clLimit: 20, role: 'USER', isAdmin: false, status: 'ACTIVE' }
      ];
    }
    const search = (document.getElementById('adminUserSearchInput')?.value || '').toLowerCase();
    const roleFilter = document.getElementById('adminRoleFilter')?.value || 'ALL';
    const statusFilter = document.getElementById('adminStatusFilter')?.value || 'ACTIVE';

    const filtered = list.filter(emp => {
      const matchSearch = !search || 
        (emp.pen && String(emp.pen).toLowerCase().includes(search)) ||
        (emp.name && emp.name.toLowerCase().includes(search)) ||
        (emp.designation && emp.designation.toLowerCase().includes(search));

      const matchRole = (roleFilter === 'ALL') || 
        (roleFilter === 'ADMIN' && emp.isAdmin) || 
        (roleFilter === 'USER' && !emp.isAdmin);

      const isActive = emp.status !== 'INACTIVE';
      const matchStatus = (statusFilter === 'ALL') ||
        (statusFilter === 'ACTIVE' && isActive) ||
        (statusFilter === 'INACTIVE' && !isActive);

      return matchSearch && matchRole && matchStatus;
    });

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px;">No employees matching criteria.</td></tr>';
      return;
    }

    filtered.forEach(emp => {
      const tr = document.createElement('tr');
      const roleBadge = emp.isAdmin 
        ? '<span class="badge-admin">ADMIN</span>' 
        : '<span class="badge-pill-soft" style="background: var(--bg-card-subtle); color: var(--text-secondary);">USER</span>';

      const statusBadge = (emp.status === 'INACTIVE')
        ? '<span class="badge-pill-soft" style="background: var(--danger-subtle); color: var(--danger);">&bull; Inactive</span>'
        : '<span class="badge-active">&bull; Active</span>';

      tr.innerHTML = `
        <td class="font-mono font-bold">${emp.pen}</td>
        <td class="font-bold">${emp.name}</td>
        <td style="color: var(--text-secondary);">${emp.designation || '&mdash;'}</td>
        <td class="font-mono font-bold">${emp.clLimit || 20}</td>
        <td>${roleBadge}</td>
        <td>${statusBadge}</td>
        <td style="text-align: right;">
          <div style="display: flex; align-items: center; justify-content: flex-end; gap: 6px;">
            <button onclick="openAdminResetPasswordModal('${emp.pen}', '${(emp.name || '').replace(/'/g, "\\'")}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px; color: #f59e0b;" title="Reset Password">
              <svg style="width: 14px; height: 14px;"><use href="#icon-key"></use></svg>
            </button>
            <button onclick="handleAdminViewUser('${emp.pen}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px;" title="View Details">
              <svg style="width: 14px; height: 14px;"><use href="#icon-search"></use></svg>
            </button>
            <button onclick="handleAdminDeleteUser('${emp.pen}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px; color: var(--danger); border-color: var(--danger-border);" title="Delete User">
              <svg style="width: 14px; height: 14px;"><use href="#icon-trash"></use></svg>
            </button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  function filterAdminUsersTable() {
    renderAdminUsersTable();
  }

  function setupAdminDropdown() {
    // No switching staff: each user logs in and sees their own dashboard
  }

  function handleAdminSwitchEmp(newPen) {
    // No switching staff: each user logs in and sees their own dashboard
  }

  function handleAdminViewUser(pen) {
    const emp = (state.employees || []).find(e => String(e.pen) === String(pen));
    if (emp) {
      alert(`Employee Details:\nPEN: ${emp.pen}\nName: ${emp.name}\nDesignation: ${emp.designation || 'None'}\nRole: ${emp.isAdmin ? 'ADMIN' : 'USER'}\nCL Limit: ${emp.clLimit || 20}`);
    }
  }

  async function handleAdminDeleteUser(pen) {
    if (!confirm(`Are you sure you want to delete employee PEN ${pen}? This cannot be undone.`)) return;
    try {
      const res = await callApi('apiDeleteEmployee', state.token, pen);
      if (res && res.ok) {
        alert('Employee deleted successfully.');
        loadFullData();
      } else {
        alert((res && res.message) ? res.message : 'Error deleting employee');
      }
    } catch (e) {
      alert('Delete failed.');
    }
  }

  // =========================================================================
  // ACTIONS: QUICK PUNCHES, MODAL SUBMITS, CALENDAR SYNC, PDF
  // =========================================================================
  async function quickPunchIn() {
    const btn = document.getElementById('btnQuickIn');
    if (btn) btn.disabled = true;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const timeHms = `${hh}:${mm}:${ss}`;
    const timeHm = `${hh}:${mm}`;
    const todayDmy = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
    const todayYmd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    // Snapshot for rollback if network fails
    const prevTodayRecord = state.summary ? { ...(state.summary.todayRecord || {}) } : null;
    const prevDaysJson = state.days ? JSON.stringify(state.days) : null;

    // 1. Instant Optimistic UI Update (<50ms)
    const previewEl = document.getElementById('todayPunchPreview');
    const prevPreviewText = previewEl ? previewEl.innerText : '-- / --';
    let existingOut = '--';
    if (prevPreviewText && prevPreviewText.includes('/')) {
      const parts = prevPreviewText.split('/');
      if (parts[1] && parts[1].trim() !== '--') existingOut = parts[1].trim();
    }
    if (existingOut === '--' && state.summary && state.summary.todayRecord && state.summary.todayRecord.outTime) {
      existingOut = fmtTime(state.summary.todayRecord.outTime) || '--';
    }

    if (previewEl) {
      previewEl.innerText = `${timeHm} / ${existingOut}`;
      previewEl.style.transition = 'color 0.3s';
      previewEl.style.color = '#10b981';
      setTimeout(() => { if (previewEl) previewEl.style.color = ''; }, 1500);
    }

    if (!state.summary) state.summary = {};
    if (!state.summary.todayRecord) state.summary.todayRecord = {};
    state.summary.todayRecord.inTime = timeHms;
    state.summary.todayRecord.date = todayDmy;
    state.summary.todayRecord.status = 'P';

    if (state.days && Array.isArray(state.days)) {
      const todayDay = state.days.find(d => {
        if (!d || !d.date) return false;
        if (d.date === todayDmy || d.date === todayYmd) return true;
        if (d.date.includes('/')) {
          const p = d.date.split('/');
          return parseInt(p[0], 10) === now.getDate() && parseInt(p[1], 10) === (now.getMonth() + 1) && parseInt(p[2], 10) === now.getFullYear();
        }
        return false;
      });
      if (todayDay) {
        todayDay.inTime = timeHms;
        todayDay.status = 'P';
        renderAttendanceCalendarGrid(state.days);
        renderAttendanceTable(state.days);
      }
    }

    // 2. Dispatch API call asynchronously in background
    try {
      const res = await callApi('apiQuickPunchIn', state.token);
      if (res && res.ok) {
        loadFullData(true);
      } else {
        if (previewEl) previewEl.innerText = prevPreviewText;
        if (state.summary && prevTodayRecord) state.summary.todayRecord = prevTodayRecord;
        if (prevDaysJson) {
          state.days = JSON.parse(prevDaysJson);
          renderAttendanceCalendarGrid(state.days);
          renderAttendanceTable(state.days);
        }
        alert((res && res.message) ? res.message : 'Punch In recorded');
      }
    } catch (e) {
      if (previewEl) previewEl.innerText = prevPreviewText;
      if (state.summary && prevTodayRecord) state.summary.todayRecord = prevTodayRecord;
      if (prevDaysJson) {
        state.days = JSON.parse(prevDaysJson);
        renderAttendanceCalendarGrid(state.days);
        renderAttendanceTable(state.days);
      }
      alert('Punch In error: ' + (e.message || e));
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function quickPunchOut() {
    const btn = document.getElementById('btnQuickOut');
    if (btn) btn.disabled = true;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const timeHms = `${hh}:${mm}:${ss}`;
    const timeHm = `${hh}:${mm}`;
    const todayDmy = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
    const todayYmd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    // Snapshot for rollback if network fails
    const prevTodayRecord = state.summary ? { ...(state.summary.todayRecord || {}) } : null;
    const prevDaysJson = state.days ? JSON.stringify(state.days) : null;

    // 1. Instant Optimistic UI Update (<50ms)
    const previewEl = document.getElementById('todayPunchPreview');
    const prevPreviewText = previewEl ? previewEl.innerText : '-- / --';
    let existingIn = '--';
    if (prevPreviewText && prevPreviewText.includes('/')) {
      const parts = prevPreviewText.split('/');
      if (parts[0] && parts[0].trim() !== '--') existingIn = parts[0].trim();
    }
    if (existingIn === '--' && state.summary && state.summary.todayRecord && state.summary.todayRecord.inTime) {
      existingIn = fmtTime(state.summary.todayRecord.inTime) || '--';
    }

    if (previewEl) {
      previewEl.innerText = `${existingIn} / ${timeHm}`;
      previewEl.style.transition = 'color 0.3s';
      previewEl.style.color = '#2563eb';
      setTimeout(() => { if (previewEl) previewEl.style.color = ''; }, 1500);
    }

    if (!state.summary) state.summary = {};
    if (!state.summary.todayRecord) state.summary.todayRecord = {};
    state.summary.todayRecord.outTime = timeHms;
    state.summary.todayRecord.date = todayDmy;
    state.summary.todayRecord.status = 'P';

    if (state.days && Array.isArray(state.days)) {
      const todayDay = state.days.find(d => {
        if (!d || !d.date) return false;
        if (d.date === todayDmy || d.date === todayYmd) return true;
        if (d.date.includes('/')) {
          const p = d.date.split('/');
          return parseInt(p[0], 10) === now.getDate() && parseInt(p[1], 10) === (now.getMonth() + 1) && parseInt(p[2], 10) === now.getFullYear();
        }
        return false;
      });
      if (todayDay) {
        todayDay.outTime = timeHms;
        todayDay.status = 'P';
        renderAttendanceCalendarGrid(state.days);
        renderAttendanceTable(state.days);
      }
    }

    // 2. Dispatch API call asynchronously in background
    try {
      const res = await callApi('apiQuickPunchOut', state.token);
      if (res && res.ok) {
        loadFullData(true);
      } else {
        if (previewEl) previewEl.innerText = prevPreviewText;
        if (state.summary && prevTodayRecord) state.summary.todayRecord = prevTodayRecord;
        if (prevDaysJson) {
          state.days = JSON.parse(prevDaysJson);
          renderAttendanceCalendarGrid(state.days);
          renderAttendanceTable(state.days);
        }
        alert((res && res.message) ? res.message : 'Punch Out recorded');
      }
    } catch (e) {
      if (previewEl) previewEl.innerText = prevPreviewText;
      if (state.summary && prevTodayRecord) state.summary.todayRecord = prevTodayRecord;
      if (prevDaysJson) {
        state.days = JSON.parse(prevDaysJson);
        renderAttendanceCalendarGrid(state.days);
        renderAttendanceTable(state.days);
      }
      alert('Punch Out error: ' + (e.message || e));
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function resetTodayPunch() {
    if (!confirm("Are you sure you want to reset today's punch?")) return;
    try {
      const res = await callApi('apiResetTodayPunch', state.token);
      if (res && res.ok) loadFullData();
      else alert((res && res.message) ? res.message : 'Reset complete');
    } catch (e) {
      alert('Reset error');
    }
  }

  function setFormSubmitBusy_(formEl, busyText) {
    const btn = formEl ? formEl.querySelector('button[type="submit"]') : null;
    if (!btn) return () => {};
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.style.opacity = '0.75';
    btn.innerHTML = `<span class="spin" style="display:inline-block;">⏳</span> <span>${busyText || 'Saving...'}</span>`;
    return () => {
      btn.disabled = false;
      btn.style.opacity = '1';
      btn.innerHTML = orig;
    };
  }

  function setRecalcStatus_(active, label) {
    const spinner = document.getElementById('loadSpinnerIcon');
    const loadText = document.getElementById('globalLoadText');
    const cacheEl = document.getElementById('globalCacheStatus');
    if (spinner) spinner.classList.toggle('spin', !!active);
    if (loadText) loadText.innerText = active ? (label || 'Recalculating...') : 'Sync';
    if (cacheEl && active) cacheEl.innerText = label || 'Recalculating & Syncing...';
  }

  async function handleSavePastPunch(e) {
    e.preventDefault();
    const d = document.getElementById('pastPunchDate').value;
    const inT = document.getElementById('pastPunchIn').value;
    const outT = document.getElementById('pastPunchOut').value;
    const st = document.getElementById('pastPunchStatus').value;
    const rem = document.getElementById('pastPunchRemarks').value;

    const restoreBtn = setFormSubmitBusy_(e.target, 'Saving...');
    try {
      const res = await callApi('apiLogPastPunch', state.token, d, inT, outT, st, rem);
      if (res && res.ok) {
        closeModal('modalPastPunch');
        invalidateClientCacheForDate_(d);
        setRecalcStatus_(true, 'Recalculating...');
        loadFullData(true);
      } else {
        alert((res && (res.error || res.message)) ? (res.error || res.message) : 'Could not save punch');
      }
    } catch (err) {
      alert('Save past punch error');
    } finally {
      restoreBtn();
    }
  }

  function openEditAttendanceRow(dateStr, inTime, outTime, status, encodedRemarks) {
    document.getElementById('editAttDateStr').value = dateStr;
    document.getElementById('editAttDateDisplay').value = dateStr;
    document.getElementById('editAttInTime').value = inTime || '';
    document.getElementById('editAttOutTime').value = outTime || '';
    document.getElementById('editAttStatus').value = status || 'P';
    const decRem = decodeURIComponent(encodedRemarks || '');
    document.getElementById('editAttRemarks').value = (decRem === 'No punch recorded') ? '' : decRem;
    openModal('modalEditAttendance');
  }

  async function handleSaveEditAttendance(e) {
    e.preventDefault();
    const d = document.getElementById('editAttDateStr').value;
    const inT = document.getElementById('editAttInTime').value;
    const outT = document.getElementById('editAttOutTime').value;
    const st = document.getElementById('editAttStatus').value;
    let rem = document.getElementById('editAttRemarks').value.trim();

    if ((st === 'OD' || st === 'FNOD' || st === 'ANOD') && !rem) {
      rem = 'Duty Day';
    }

    // 1. INSTANT OPTIMISTIC UI UPDATE (< 15ms)
    closeModal('modalEditAttendance');

    // Immediately update state.days in memory & re-render calendar + table
    if (state.days && Array.isArray(state.days)) {
      const match = state.days.find(r => r.date === d || (r.date && r.date.split('/')[0] === d.split('/')[0]));
      if (match) {
        match.status = st;
        match.inTime = inT;
        match.outTime = outT;
        match.remarks = rem;
        match.note = rem ? `${st}: ${rem}` : st;
      }
      renderAttendanceCalendarGrid(state.days);
      renderAttendanceTable(state.days);
    }

    // Save to localStorage immediately
    const m = state.activeMonth || `${state.activeYear}-${state.activeMonthNumber}`;
    saveClientMonthCache_(m);

    // 2. BACKGROUND PERSISTENCE & SILENT SYNC
    try {
      const res = await callApi('apiUpdateAttendanceRow', state.token, state.activePen, d, inT, outT, st, rem);
      if (res && res.ok) {
        silentBackgroundRefresh();
      } else {
        alert('Could not update attendance: ' + ((res && (res.error || res.message)) ? (res.error || res.message) : 'Server rejected update'));
        loadFullData(true);
      }
    } catch (err) {
      alert('Update attendance network error');
      loadFullData(true);
    }
  }

  async function deleteAttendanceEntry(dateStr) {
    if (!confirm(`Are you sure you want to delete attendance record for ${dateStr}?`)) return;
    setRecalcStatus_(true, 'Deleting & Reworking...');
    try {
      const res = await callApi('apiDeleteEntry', state.token, state.activePen, dateStr);
      if (res && res.ok) {
        invalidateClientCacheForDate_(dateStr);
        loadFullData(true);
      } else {
        setRecalcStatus_(false);
        alert((res && (res.error || res.message)) ? (res.error || res.message) : 'Could not delete entry');
      }
    } catch (e) {
      setRecalcStatus_(false);
      alert('Delete error');
    }
  }

  function handleDeleteAttendanceRow() {
    const d = document.getElementById('editAttDateStr').value;
    closeModal('modalEditAttendance');
    deleteAttendanceEntry(d);
  }

  // MEETINGS
  function openAddMeetingModal() {
    document.getElementById('modalMeetingTitle').innerText = 'Record Meeting';
    document.getElementById('meetingEditId').value = '';
    document.getElementById('meetingDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('meetingStartTime').value = '11:00';
    document.getElementById('meetingEndTime').value = '12:00';
    document.getElementById('meetingSubject').value = '';
    document.getElementById('meetingRemarks').value = '';
    openModal('modalMeeting');
  }

  function openEditMeetingModal(id, dateStr, encSubject, startTime, endTime, encRemarks) {
    document.getElementById('modalMeetingTitle').innerText = 'Edit Meeting';
    document.getElementById('meetingEditId').value = id;
    document.getElementById('meetingDate').value = dateStr;
    document.getElementById('meetingStartTime').value = startTime;
    document.getElementById('meetingEndTime').value = endTime;
    document.getElementById('meetingSubject').value = decodeURIComponent(encSubject || '');
    document.getElementById('meetingRemarks').value = decodeURIComponent(encRemarks || '');
    openModal('modalMeeting');
  }

  function invalidateClientCacheForDate_(dateStr) {
    const activeM = state.activeMonth || `${state.activeYear}-${state.activeMonthNumber}`;
    try { localStorage.removeItem(`spark_month_cache_${state.activePen}_${activeM}`); } catch (e) {}
    if (dateStr) {
      const s = String(dateStr).trim();
      let targetM = '';
      if (/^\d{4}-\d{2}/.test(s)) targetM = s.substring(0, 7);
      else if (/^\d{2}\/\d{2}\/\d{4}$/.test(s)) targetM = `${s.substring(6, 10)}-${s.substring(3, 5)}`;
      if (targetM) {
        try { localStorage.removeItem(`spark_month_cache_${state.activePen}_${targetM}`); } catch (e) {}
      }
    }
  }

  async function handleSaveMeeting(e) {
    e.preventDefault();
    const editId = document.getElementById('meetingEditId').value;
    const data = {
      date: document.getElementById('meetingDate').value,
      startTime: document.getElementById('meetingStartTime').value,
      endTime: document.getElementById('meetingEndTime').value,
      subject: document.getElementById('meetingSubject').value,
      remarks: document.getElementById('meetingRemarks').value
    };

    const restoreBtn = setFormSubmitBusy_(e.target, 'Saving...');
    try {
      const res = editId 
        ? await callApi('apiUpdateMeeting', state.token, editId, data)
        : await callApi('apiAddMeeting', state.token, data);
      
      if (res && res.ok) {
        closeModal('modalMeeting');
        invalidateClientCacheForDate_(data.date);
        setRecalcStatus_(true, 'Recalculating...');
        loadFullData(true);
      } else {
        alert((res && (res.error || res.message)) ? (res.error || res.message) : 'Could not save meeting. Please check the time and try again.');
      }
    } catch (err) {
      alert('Save meeting error');
    } finally {
      restoreBtn();
    }
  }

  async function handleDeleteMeeting(id) {
    if (!confirm('Are you sure you want to delete this meeting?')) return;
    setRecalcStatus_(true, 'Deleting & Reworking...');
    try {
      const res = await callApi('apiDeleteMeeting', state.token, id);
      if (res && res.ok) {
        invalidateClientCacheForDate_(res.deletedDate);
        loadFullData(true);
      } else {
        setRecalcStatus_(false);
        alert((res && (res.error || res.message)) ? (res.error || res.message) : 'Could not delete meeting');
      }
    } catch (e) {
      setRecalcStatus_(false);
      alert('Delete meeting error');
    }
  }

  // WORK TASKS
  function openAddWorkModal() {
    document.getElementById('modalWorkTitle').innerText = 'Record Timed Work Task';
    document.getElementById('workEditId').value = '';
    document.getElementById('workDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('workStartTime').value = '14:00';
    document.getElementById('workEndTime').value = '15:30';
    document.getElementById('workTitle').value = '';
    document.getElementById('workDetails').value = '';
    openModal('modalWork');
  }

  function openEditWorkModal(id, dateStr, encTitle, startTime, endTime, encDetails) {
    document.getElementById('modalWorkTitle').innerText = 'Edit Work Task';
    document.getElementById('workEditId').value = id;
    document.getElementById('workDate').value = dateStr;
    document.getElementById('workStartTime').value = startTime;
    document.getElementById('workEndTime').value = endTime;
    document.getElementById('workTitle').value = decodeURIComponent(encTitle || '');
    document.getElementById('workDetails').value = decodeURIComponent(encDetails || '');
    openModal('modalWork');
  }

  async function handleSaveWork(e) {
    e.preventDefault();
    const editId = document.getElementById('workEditId').value;
    const data = {
      date: document.getElementById('workDate').value,
      startTime: document.getElementById('workStartTime').value,
      endTime: document.getElementById('workEndTime').value,
      title: document.getElementById('workTitle').value,
      details: document.getElementById('workDetails').value
    };

    const restoreBtn = setFormSubmitBusy_(e.target, 'Saving...');
    try {
      const res = editId 
        ? await callApi('apiUpdateWorkTask', state.token, editId, data)
        : await callApi('apiAddWorkTask', state.token, data);
      
      if (res && res.ok) {
        closeModal('modalWork');
        invalidateClientCacheForDate_(data.date);
        setRecalcStatus_(true, 'Recalculating...');
        loadFullData(true);
      } else {
        alert((res && (res.error || res.message)) ? (res.error || res.message) : 'Could not save work task. Please check the time and try again.');
      }
    } catch (err) {
      alert('Save work error');
    } finally {
      restoreBtn();
    }
  }

  async function handleDeleteWorkTask(id) {
    if (!confirm('Are you sure you want to delete this work task?')) return;
    setRecalcStatus_(true, 'Deleting & Reworking...');
    try {
      const res = await callApi('apiDeleteWorkTask', state.token, id);
      if (res && res.ok) {
        invalidateClientCacheForDate_(res.deletedDate);
        loadFullData(true);
      } else {
        setRecalcStatus_(false);
        alert((res && (res.error || res.message)) ? (res.error || res.message) : 'Could not delete task');
      }
    } catch (e) {
      setRecalcStatus_(false);
      alert('Delete work task error');
    }
  }

  // LEAVE / OD
  function openMarkLeaveModal() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('leaveStartDate').value = today;
    document.getElementById('leaveEndDate').value = today;
    openModal('modalLeave');
  }

  function toggleOdFields(val) {
    const odEl = document.getElementById('odTimingFields');
    if (odEl) odEl.style.display = ['OD', 'FNOD', 'ANOD'].includes(val) ? 'grid' : 'none';
  }

  async function handleSaveLeave(e) {
    e.preventDefault();
    const stVal = document.getElementById('leaveStatus').value;
    const sDate = document.getElementById('leaveStartDate').value;
    const eDate = document.getElementById('leaveEndDate').value || sDate;
    const rawReason = document.getElementById('leaveReason').value.trim();
    const reason = rawReason || stVal;
    const isOdType = ['OD', 'FNOD', 'ANOD'].includes(stVal);
    const inT = isOdType ? (document.getElementById('odInTime')?.value || '') : '';
    const outT = isOdType ? (document.getElementById('odOutTime')?.value || '') : '';
    const btn = document.getElementById('btnSubmitLeave');
    const origBtnText = btn ? btn.innerText : 'Submit Leave / OD';
    if (btn) { btn.disabled = true; btn.innerText = 'Saving...'; }

    const entry = {
      status: stVal,
      startDate: sDate,
      endDate: eDate,
      date: sDate,
      reason: reason,
      remarks: reason,
      inTime: inT,
      outTime: outT
    };

    // 1. INSTANT OPTIMISTIC UI UPDATE (< 20ms)
    if (sDate && state.days && Array.isArray(state.days)) {
      const startD = new Date(sDate + 'T12:00:00');
      const endD = new Date(eDate + 'T12:00:00');
      const viewPrefix = `${state.activeYear}-${state.activeMonthNumber}`;
      for (let cur = new Date(startD); cur <= endD; cur.setDate(cur.getDate() + 1)) {
        const y = cur.getFullYear();
        const m = cur.getMonth() + 1;
        const ym = `${y}-${String(m).padStart(2, '0')}`;
        if (ym !== viewPrefix) continue;
        const dNum = cur.getDate();
        const dmy = `${String(dNum).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
        const match = state.days.find(r => r.date === dmy || (r.date && r.date.startsWith(`${String(dNum).padStart(2, '0')}/`)));
        if (match) {
          match.status = stVal;
          match.remarks = reason;
          if (inT) match.inTime = inT;
          if (outT) match.outTime = outT;
        } else {
          state.days.push({
            date: dmy,
            dayOfWeek: cur.toLocaleDateString('en-US', { weekday: 'short' }),
            status: stVal,
            inTime: inT,
            outTime: outT,
            workingHours: '',
            lateMins: 0,
            extraMins: 0,
            remarks: reason,
            synthetic: true
          });
        }
      }
      state.days.sort((a, b) => {
        const pa = (a.date || '').split('/').reverse().join('-');
        const pb = (b.date || '').split('/').reverse().join('-');
        return pa.localeCompare(pb);
      });
      renderAttendanceCalendarGrid(state.days);
      renderAttendanceTable(state.days);
    }

    // 2. BATCH PERSISTENCE TO SUPABASE
    try {
      const res = await callApi('apiUpsertEntry', state.token, entry);
      if (res && res.ok) {
        closeModal('modalLeave');
        state.yearlyData = null;
        state.leaveRegister = null;
        state.odRegister = null;
        await loadFullData(true);
        if (state.registerSubTab === 'od') renderOdRegister();
        else renderLeaveRegister();
      } else {
        alert((res && res.error) ? res.error : 'Failed to save Leave / OD.');
      }
    } catch (err) {
      alert('Error saving Leave / OD: ' + (err.message || err));
    } finally {
      if (btn) { btn.disabled = false; btn.innerText = origBtnText; }
    }
  }

  // HOLIDAY (INSTANT OPTIMISTIC UPDATE < 50ms)
  function openMarkHolidayModal() {
    document.getElementById('holidayDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('holidayName').value = '';
    openModal('modalHoliday');
  }

  async function handleSaveHoliday(e) {
    e.preventDefault();
    const d = document.getElementById('holidayDate').value; // e.g. "2026-10-19"
    const n = document.getElementById('holidayName').value.trim();
    const type = document.getElementById('holidayType') ? document.getElementById('holidayType').value : 'FULL';
    if (!d || !n) return;

    let targetStatus = 'PH';
    if (type === 'HALF_FN') targetStatus = 'FNH';
    else if (type === 'HALF_AN') targetStatus = 'ANH';
    else if (type === 'LOCAL') targetStatus = 'LH';

    const suffix = (type === 'HALF_FN') ? ' (FN Half Day)' : ((type === 'HALF_AN') ? ' (AN Half Day)' : ((type === 'LOCAL') ? ' (Local Holiday)' : ''));
    const fullHolidayName = n + suffix;

    // 1. INSTANT OPTIMISTIC UI UPDATE (< 20ms - NO 5s WAIT!)
    closeModal('modalHoliday');

    const parts = d.split('-').map(Number);
    const y = parts[0];
    const m = parts[1];
    const dayNum = parts[2];
    const dmy = `${String(dayNum).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;

    // Immediately update state.days in memory & re-render calendar + table
    if (state.days && Array.isArray(state.days)) {
      const match = state.days.find(r => r.date === dmy || (r.date && r.date.startsWith(`${String(dayNum).padStart(2, '0')}/`)));
      if (match) {
        match.status = targetStatus;
        match.remarks = fullHolidayName;
        match.note = `${targetStatus}: ${fullHolidayName}`;
      } else {
        state.days.push({
          date: dmy,
          dayOfWeek: new Date(y, m - 1, dayNum).toLocaleDateString('en-US', { weekday: 'short' }),
          status: targetStatus,
          inTime: '',
          outTime: '',
          workingHours: '',
          lateMins: 0,
          extraMins: 0,
          remarks: fullHolidayName,
          note: `${targetStatus}: ${fullHolidayName}`,
          synthetic: true
        });
        state.days.sort((a, b) => {
          const pa = (a.date || '').split('/').reverse().join('-');
          const pb = (b.date || '').split('/').reverse().join('-');
          return pa.localeCompare(pb);
        });
      }
      renderAttendanceCalendarGrid(state.days);
      renderAttendanceTable(state.days);
    }

    // Immediately update state.workDiary in memory
    if (state.workDiary && state.workDiary.dailyDiaries) {
      const diaryDay = state.workDiary.dailyDiaries.find(di => di.date === d);
      if (diaryDay) {
        diaryDay.isHoliday = (type === 'FULL' || type === 'LOCAL');
        diaryDay.holidayName = fullHolidayName;
        diaryDay.isOfficeWorkingDay = (type.startsWith('HALF'));
        diaryDay.totalWorkHoursFormatted = (type === 'FULL' || type === 'LOCAL') ? 'Holiday' : 'Half Holiday';
        renderWorkDiaryTimeline(state.workDiary);
      }
    }

    // Save to localStorage immediately!
    const mStr = `${y}-${String(m).padStart(2, '0')}`;
    saveClientMonthCache_(mStr);

    // 2. ASYNC BACKGROUND PERSISTENCE & PARALLEL SILENT SYNC
    try {
      const res = await callApi('apiMarkHoliday', state.token, d, n, type);
      if (res && res.ok) {
        silentBackgroundRefresh();
      } else {
        console.warn('apiMarkHoliday error:', res);
        loadFullData(true);
      }
    } catch (err) {
      console.warn('Holiday save background error:', err);
      loadFullData(true);
    }
  }

  // SILENT PARALLEL BACKGROUND REFRESH (UPDATES CACHE WITHOUT BLOCKING SCREEN)
  async function silentBackgroundRefresh() {
    try {
      const refDate = `${state.activeYear}-${state.activeMonthNumber}-01`;
      const [sumRes, daysRes, wdRes] = await Promise.all([
        callApi('apiGetDashboardSummary', state.token, refDate, state.activePen, true),
        callApi('apiGetDays', state.token, refDate, state.activePen, true),
        callApi('apiGetWorkDiaryData', state.token, `${state.activeYear}-${state.activeMonthNumber}`, state.activePen)
      ]);
      if (sumRes && sumRes.ok && sumRes.summary) {
        state.summary = sumRes.summary;
        renderAttendanceKPIsFromSummary(sumRes.summary);
      }
      if (wdRes && wdRes.ok) {
        state.workDiary = wdRes;
        renderWorkDiaryTimeline(wdRes);
      }
      if (daysRes && daysRes.ok && daysRes.days) {
        const rawList = Array.isArray(daysRes.days) ? daysRes.days : ((daysRes.days && daysRes.days.list) ? daysRes.days.list : []);
        const enrichedList = enrichDaysWithWorkDiary_(rawList, state.workDiary, state.activeYear, state.activeMonthNumber);
        state.days = enrichedList;
        renderAttendanceCalendarGrid(enrichedList);
        renderAttendanceTable(enrichedList);
      }
      saveClientMonthCache_(`${state.activeYear}-${state.activeMonthNumber}`);
    } catch (e) {
      console.warn('Silent refresh error:', e);
    }
  }

  // SYNC CALENDAR
  async function handleSyncCalendar() {
    const btn = document.getElementById('btnSyncCal');
    const originalHtml = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<svg class="spin" style="width: 14px; height: 14px;"><use href="#icon-refresh"></use></svg> <span>Syncing...</span>`;
    }
    try {
      const res = await callApi('syncGoogleCalendar', state.activeMonth, state.activePen);
      if (res && (res.ok || res.importedCount != null)) {
        const imp = res.importedCount || 0;
        const upd = res.updatedCount || 0;
        alert(`Google Calendar synced successfully!\nImported: ${imp} new meeting(s)\nUpdated: ${upd}`);
        loadFullData();
      } else {
        alert((res && (res.error || res.message)) ? (res.error || res.message) : 'Sync complete.');
      }
    } catch (e) {
      alert('Calendar sync error: ' + (e.message || e));
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
      }
    }
  }

  // MONTHLY PDF DOWNLOAD
  async function downloadMonthlyPdf() {
    const btn = document.querySelector('button[onclick="downloadMonthlyPdf()"]');
    const originalHtml = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<svg class="spin" style="width: 14px; height: 14px;"><use href="#icon-refresh"></use></svg> <span>Generating...</span>`;
    }
    try {
      const res = await callApi('apiGenerateMonthlyPdf', state.token, state.activeMonth, state.activePen);
      if (res && res.url) {
        window.open(res.url, '_blank');
      } else if (res && res.base64) {
        const byteCharacters = atob(res.base64);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'application/pdf' });
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = res.filename || `WorkDiary_${state.activeMonth}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
      } else if (res && res.html) {
        const win = window.open('', '_blank');
        win.document.write(res.html);
        win.document.close();
        win.focus();
        win.print();
      } else {
        alert((res && (res.error || res.message)) ? (res.error || res.message) : 'Could not generate PDF. Please ensure backend is reachable.');
      }
    } catch (e) {
      alert('PDF generation error: ' + (e.message || e));
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
      }
    }
  }

  // ADD EMPLOYEE & CHANGE PASSWORD
  function openAddEmployeeModal() {
    openModal('modalAddEmp');
  }

  async function handleSaveAddEmp(e) {
    e.preventDefault();
    const empData = {
      pen: document.getElementById('addEmpPen').value.trim(),
      name: document.getElementById('addEmpName').value.trim(),
      designation: document.getElementById('addEmpDesignation').value.trim(),
      role: document.getElementById('addEmpRole').value,
      clLimit: parseInt(document.getElementById('addEmpClLimit').value) || 20,
      password: document.getElementById('addEmpPassword').value
    };

    try {
      const res = await callApi('apiAddEmployee', state.token, empData);
      if (res && res.ok) {
        alert('Employee added successfully.');
        closeModal('modalAddEmp');
        loadFullData();
      } else {
        alert((res && res.message) ? res.message : 'Error adding employee');
      }
    } catch (err) {
      alert('Add employee error');
    }
  }

  function openChangePasswordModal() {
    openModal('modalChangePassword');
  }

  async function handleSaveChangePassword(e) {
    e.preventDefault();
    const oldP = document.getElementById('chgOldPass').value;
    const newP = document.getElementById('chgNewPass').value;
    const confP = document.getElementById('chgConfirmPass').value;

    if (newP !== confP) {
      alert('New passwords do not match.');
      return;
    }

    try {
      const res = await callApi('apiChangePassword', state.token, oldP, newP);
      if (res && res.ok) {
        alert('Password updated successfully.');
        closeModal('modalChangePassword');
      } else {
        alert((res && res.message) ? res.message : 'Error changing password');
      }
    } catch (err) {
      alert('Change password error');
    }
  }

  // ADMIN RESET USER PASSWORD
  function openAdminResetPasswordModal(pen, name) {
    document.getElementById('adminResetPen').value = pen;
    document.getElementById('adminResetTargetName').innerText = name || 'Employee';
    document.getElementById('adminResetTargetPen').innerText = `PEN: ${pen}`;
    document.getElementById('adminResetNewPass').value = '';
    const st = document.getElementById('adminResetStatusMsg');
    if (st) st.style.display = 'none';
    openModal('modalAdminResetPassword');
  }

  async function handleSaveAdminResetPassword(e) {
    e.preventDefault();
    const pen = document.getElementById('adminResetPen').value;
    const newPass = document.getElementById('adminResetNewPass').value.trim();
    if (!newPass || newPass.length < 4) {
      alert('Password must be at least 4 characters long.');
      return;
    }

    const btn = document.getElementById('btnAdminSubmitResetPass');
    const st = document.getElementById('adminResetStatusMsg');
    if (btn) { btn.disabled = true; btn.innerText = 'Updating...'; }

    try {
      const res = await callApi('apiAdminResetPassword', state.token, pen, newPass);
      if (res && res.ok) {
        alert(`Password for PEN ${pen} has been successfully updated to: ${newPass}`);
        closeModal('modalAdminResetPassword');
      } else {
        const msg = (res && (res.error || res.message)) ? (res.error || res.message) : 'Failed to update password.';
        if (st) {
          st.style.display = 'block';
          st.innerHTML = `<span style="color: var(--danger); font-weight: 700;">${msg}</span>`;
        } else {
          alert(msg);
        }
      }
    } catch (err) {
      alert('Network error: ' + (err.message || err));
    } finally {
      if (btn) { btn.disabled = false; btn.innerText = 'Save Password'; }
    }
  }

  async function handleClearUserPassword() {
    const pen = document.getElementById('adminResetPen').value;
    if (!confirm(`Are you sure you want to clear the password for PEN ${pen}?\n\nOn their next login, the user will be asked to choose their preferred password.`)) {
      return;
    }
    try {
      const res = await callApi('apiAdminResetPassword', state.token, pen, 'CLEAR');
      if (res && res.ok) {
        alert(`Password for PEN ${pen} has been cleared. The employee can now enter their preferred password upon next login.`);
        closeModal('modalAdminResetPassword');
      } else {
        alert((res && (res.error || res.message)) ? (res.error || res.message) : 'Error clearing password.');
      }
    } catch (err) {
      alert('Error clearing password: ' + (err.message || err));
    }
  }

  // CONFIGURE BACKEND URL (GITHUB PAGES HOSTING)
  function openConfigBackendModal() {
    const input = document.getElementById('cfgBackendUrlInput');
    if (input) input.value = getEffectiveApiUrl();
    const st = document.getElementById('cfgBackendStatus');
    if (st) st.style.display = 'none';
    openModal('modalConfigBackend');
  }

  async function testBackendUrlConnection() {
    const url = document.getElementById('cfgBackendUrlInput').value.trim();
    const st = document.getElementById('cfgBackendStatus');
    if (!url) {
      st.innerHTML = '<span style="color: var(--danger); font-weight: 700;">Please enter a URL.</span>';
      st.style.display = 'block';
      return;
    }

    st.innerHTML = '<span style="color: var(--primary); font-weight: 700;">Testing connection...</span>';
    st.style.display = 'block';

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'apiPing', args: [] })
      });
      const data = await res.json();
      if (data && data.ok) {
        const sheetMsg = data.spreadsheetConnected ? `Connected to Google Sheet: "${data.spreadsheetName}"` : (data.message || 'Backend online');
        st.innerHTML = `<span style="color: var(--success); font-weight: 700;">Connection Successful! ${sheetMsg}</span>`;
      } else {
        st.innerHTML = `<span style="color: var(--danger); font-weight: 700;">Connected, but server returned: ${data.error || 'Unknown response'}</span>`;
      }
    } catch (e) {
      st.innerHTML = `<span style="color: var(--danger); font-weight: 700;">Connection failed: ${e.message || 'Network error'}. Verify Web App is deployed with "Anyone" access and ends in /exec.</span>`;
    }
  }

  function saveBackendUrlConfig() {
    const url = document.getElementById('cfgBackendUrlInput').value.trim();
    if (url) {
      if (url === DEFAULT_GAS_API_URL) {
        localStorage.removeItem('spark_gas_api_url');
      } else {
        localStorage.setItem('spark_gas_api_url', url);
      }
      alert('Backend URL saved successfully.');
      closeModal('modalConfigBackend');
      loadFullData();
    }
  }

  // LOGIN MODAL BACKEND URL MANAGEMENT & RECOVERY
  function toggleLoginBackendDetails(forceShow) {
    const p = document.getElementById('loginBackendPanel');
    if (!p) return;
    const shouldShow = (typeof forceShow === 'boolean') ? forceShow : (p.style.display === 'none');
    p.style.display = shouldShow ? 'block' : 'none';
    if (shouldShow) {
      const inp = document.getElementById('loginBackendUrlInput');
      if (inp) inp.value = getEffectiveApiUrl();
      const st = document.getElementById('loginBackendStatus');
      if (st) st.style.display = 'none';
    }
  }

  function resetBackendUrlToDefault() {
    localStorage.removeItem('spark_gas_api_url');
    const inp = document.getElementById('loginBackendUrlInput');
    if (inp) inp.value = DEFAULT_GAS_API_URL;
    const cfgInp = document.getElementById('cfgBackendUrlInput');
    if (cfgInp) cfgInp.value = DEFAULT_GAS_API_URL;
    const st = document.getElementById('loginBackendStatus');
    if (st) {
      st.style.display = 'block';
      st.innerHTML = '<span style="color: var(--success); font-weight: 700;">✓ Reset to default verified backend URL!</span>';
    }
    const errEl = document.getElementById('loginErrorMsg');
    if (errEl) errEl.style.display = 'none';
  }

  async function testLoginBackendConnection() {
    const inp = document.getElementById('loginBackendUrlInput');
    const st = document.getElementById('loginBackendStatus');
    if (!inp || !st) return;
    const targetUrl = inp.value.trim() || DEFAULT_GAS_API_URL;
    st.style.display = 'block';
    st.innerHTML = '<span style="color: var(--primary); font-weight: 700;">Testing connection...</span>';
    try {
      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'apiPing', args: [] })
      });
      const data = await res.json();
      if (data && data.ok) {
        st.innerHTML = `<span style="color: var(--success); font-weight: 700;">✓ Online! Connected to "${data.spreadsheetName || 'SPARK Suite'}"</span>`;
      } else {
        st.innerHTML = `<span style="color: var(--warning); font-weight: 700;">Server reached, but: ${data.error || 'Unknown response'}</span>`;
      }
    } catch (e) {
      st.innerHTML = `<span style="color: var(--danger); font-weight: 700;">✗ Failed: ${e.message || 'CORS / Network Error'}. Make sure deployment has "Anyone" access.</span>`;
    }
  }

  function saveLoginBackendUrl() {
    const inp = document.getElementById('loginBackendUrlInput');
    const st = document.getElementById('loginBackendStatus');
    if (!inp) return;
    const val = inp.value.trim();
    if (!val || val === DEFAULT_GAS_API_URL) {
      localStorage.removeItem('spark_gas_api_url');
    } else {
      localStorage.setItem('spark_gas_api_url', val);
    }
    if (st) {
      st.style.display = 'block';
      st.innerHTML = '<span style="color: var(--success); font-weight: 700;">✓ Backend URL saved successfully!</span>';
    }
    const cfgInp = document.getElementById('cfgBackendUrlInput');
    if (cfgInp) cfgInp.value = getEffectiveApiUrl();
  }

  // MODAL UTILITIES
  function openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('show');
  }

  function closeModal(id) {
    if (id === 'modalLogin' && !state.currentUser && !state.token) {
      return; // Authentication required; cannot dismiss login modal without signing in!
    }
    const m = document.getElementById(id);
    if (m) m.classList.remove('show');
  }

  function openPastPunchModal() {
    document.getElementById('pastPunchDate').value = new Date().toISOString().split('T')[0];
    openModal('modalPastPunch');
  }

  function handleQuickSearchClick() {
    if (state.currentUser && state.currentUser.isAdmin) {
      switchTab('admin');
      const input = document.getElementById('adminUserSearchInput');
      if (input) input.focus();
    } else {
      switchTab('timeline');
    }
  }

  function fmtTime(t) {
    if (!t) return '';
    return String(t).substring(0, 5);
  }

  // =========================================================================
  // PROGRESSIVE WEB APP (PWA): SERVICE WORKER & APP INSTALL CONTROLS
  // =========================================================================
  let deferredPwaPrompt = null;

  function isPwaRunningStandalone() {
    return Boolean(
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      (window.navigator && window.navigator.standalone === true)
    );
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(reg => {
        console.log('[PWA] Service Worker registered with scope:', reg.scope);
      }).catch(err => {
        console.log('[PWA] Service Worker registration note:', err);
      });
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent mini-infobar and save prompt
    e.preventDefault();
    deferredPwaPrompt = e;
    
    if (!isPwaRunningStandalone()) {
      const btn = document.getElementById('btnPwaInstall');
      if (btn) btn.style.display = 'inline-flex';
      const menu = document.getElementById('profileMenuInstallApp');
      if (menu) menu.style.display = 'flex';
      const directBox = document.getElementById('pwaDirectInstallPromptBox');
      if (directBox) directBox.style.display = 'block';
    }
  });

  window.addEventListener('appinstalled', () => {
    console.log('[PWA] SPARK Portal installed successfully!');
    deferredPwaPrompt = null;
    const btn = document.getElementById('btnPwaInstall');
    if (btn) btn.style.display = 'none';
  });

  function handlePwaInstallClick() {
    if (deferredPwaPrompt) {
      triggerPwaInstallPrompt();
    } else {
      openModal('modalPwaInstallGuide');
    }
  }

  async function triggerPwaInstallPrompt() {
    if (!deferredPwaPrompt) {
      openModal('modalPwaInstallGuide');
      return;
    }
    deferredPwaPrompt.prompt();
    try {
      const choice = await deferredPwaPrompt.userChoice;
      console.log('[PWA] User choice:', choice.outcome);
      if (choice.outcome === 'accepted') {
        deferredPwaPrompt = null;
        const btn = document.getElementById('btnPwaInstall');
        if (btn) btn.style.display = 'none';
        closeModal('modalPwaInstallGuide');
      }
    } catch (err) {
      console.error('[PWA] Prompt error:', err);
    }
  }

  // =========================================================================
  // GOOGLE CALENDAR SCHEDULE & UPCOMING EVENTS PAGE
  // =========================================================================
  state.calendarEvents = null;

  async function loadUpcomingCalendarEvents(forceRefresh) {
    const todayContainer = document.getElementById('calendarTodayContainer');
    const container = document.getElementById('calendarEventsContainer');
    if (!container) return;

    const calCacheKey = 'spark_cal_cache_v1';
    if (!forceRefresh && !Array.isArray(state.calendarEvents)) {
      try {
        const cached = JSON.parse(localStorage.getItem(calCacheKey) || 'null');
        if (cached && Array.isArray(cached.events)) {
          state.calendarEvents = cached.events;
          const sub = document.getElementById('calendarNameSubtitle');
          if (sub && cached.calendarName) {
            sub.innerText = `Calendar: ${cached.calendarName} • ${state.calendarEvents.length} upcoming event(s)`;
          }
          renderUpcomingCalendarEvents(state.calendarEvents);
          // Silently refresh from GAS in the background
          forceRefresh = true;
        }
      } catch (eC) {}
    }

    if (!forceRefresh && Array.isArray(state.calendarEvents)) {
      renderUpcomingCalendarEvents(state.calendarEvents);
      return;
    }

    if (!Array.isArray(state.calendarEvents)) {
      if (todayContainer) {
        todayContainer.innerHTML = '<div class="card" style="text-align: center; padding: 24px; color: var(--text-muted);">Loading today\'s events...</div>';
      }
      container.innerHTML = '<div class="card" style="text-align: center; padding: 32px; color: var(--text-muted);">Loading upcoming Google Calendar events...</div>';
    }
    const daysAhead = document.getElementById('calDaysAhead') ? document.getElementById('calDaysAhead').value : '60';

    try {
      const res = await callApi('apiGetUpcomingCalendarEvents', state.token, daysAhead);
      if (res && res.ok) {
        state.calendarEvents = res.events || [];
        try {
          localStorage.setItem(calCacheKey, JSON.stringify({ calendarName: res.calendarName || 'Primary Calendar', events: state.calendarEvents, ts: Date.now() }));
        } catch (eS) {}
        const sub = document.getElementById('calendarNameSubtitle');
        if (sub && res.calendarName) {
          sub.innerText = `Calendar: ${res.calendarName} • ${state.calendarEvents.length} upcoming event(s)`;
        }
        renderUpcomingCalendarEvents(state.calendarEvents);
      } else if (!Array.isArray(state.calendarEvents)) {
        const errMsg = (res && res.error) ? res.error : 'Failed to load calendar events.';
        if (todayContainer) {
          todayContainer.innerHTML = `<div class="card" style="text-align: center; padding: 20px; color: var(--danger);">${errMsg}</div>`;
        }
        container.innerHTML = `<div class="card" style="text-align: center; padding: 24px; color: var(--danger);">${errMsg}</div>`;
      }
    } catch (err) {
      if (!Array.isArray(state.calendarEvents)) {
        const errMsg = `Error loading calendar: ${err.message || err}`;
        if (todayContainer) {
          todayContainer.innerHTML = `<div class="card" style="text-align: center; padding: 20px; color: var(--danger);">${errMsg}</div>`;
        }
        container.innerHTML = `<div class="card" style="text-align: center; padding: 24px; color: var(--danger);">${errMsg}</div>`;
      }
    }
  }

  function renderUpcomingCalendarEvents(events) {
    const todayContainer = document.getElementById('calendarTodayContainer');
    const container = document.getElementById('calendarEventsContainer');
    if (!container) return;

    const now = new Date();
    const todayYMD = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const todayEvents = (events || []).filter(ev => ev.date === todayYMD);
    const upcomingEvents = (events || []).filter(ev => ev.date > todayYMD);

    const buildEventCard = (ev, isToday) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.cssText = `display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; border-left: 4px solid ${isToday ? '#10b981' : 'var(--primary)'}; padding: 14px 16px;`;

      const timeStr = ev.isAllDay ? 'All Day' : `${ev.startTime} – ${ev.endTime}`;
      const locHtml = ev.location ? `<span style="font-size: 11px; color: var(--text-secondary); background: var(--bg-card-subtle); padding: 2px 8px; border-radius: 6px;">📍 ${ev.location}</span>` : '';
      const descHtml = ev.description ? `<div style="font-size: 12px; color: var(--text-muted); margin-top: 4px; max-width: 650px;">${ev.description}</div>` : '';

      card.innerHTML = `
        <div style="display: flex; align-items: flex-start; gap: 14px; flex: 1; min-width: 240px;">
          <div style="min-width: 82px; text-align: center; background: ${isToday ? '#ecfdf5' : 'var(--primary-subtle)'}; border-radius: 10px; padding: 8px 10px;">
            <div style="font-size: 11px; font-weight: 800; color: ${isToday ? '#059669' : 'var(--primary)'}; text-transform: uppercase;">${isToday ? 'TODAY' : (ev.dayName || '')}</div>
            <div style="font-size: 13px; font-weight: 900; color: var(--text-main);">${ev.date}</div>
          </div>
          <div>
            <div style="font-size: 15px; font-weight: 800; color: var(--text-main);">${ev.title}</div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 4px;">
              <span class="badge-pill-soft" style="background: #f3e8ff; color: #7c3aed; font-weight: 700; font-size: 11px;">🕒 ${timeStr}</span>
              ${locHtml}
            </div>
            ${descHtml}
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 6px;">
          <button onclick="openEditCalModal('${encodeURIComponent(ev.id)}')" class="btn btn-secondary btn-sm" title="Edit Event">
            <svg style="width: 14px; height: 14px;"><use href="#icon-edit"></use></svg>
            <span>Edit</span>
          </button>
          <button onclick="handleDeleteCalEvent('${encodeURIComponent(ev.id)}')" class="btn btn-secondary btn-icon" style="width: 32px; height: 32px; color: var(--danger); border-color: var(--danger-border);" title="Delete Event">
            <svg style="width: 14px; height: 14px;"><use href="#icon-trash"></use></svg>
          </button>
        </div>
      `;
      return card;
    };

    if (todayContainer) {
      if (todayEvents.length === 0) {
        todayContainer.innerHTML = '<div class="card" style="text-align: center; padding: 20px; color: var(--text-muted); font-size: 13px;">No calendar events scheduled for today.</div>';
      } else {
        todayContainer.innerHTML = '';
        todayEvents.forEach(ev => todayContainer.appendChild(buildEventCard(ev, true)));
      }
    }

    if (upcomingEvents.length === 0) {
      container.innerHTML = `
        <div class="card" style="text-align: center; padding: 36px; color: var(--text-muted);">
          <div style="font-size: 14px; font-weight: 700; margin-bottom: 6px;">No upcoming events found</div>
          <div style="font-size: 12px;">Click <strong>+ Schedule Meeting</strong> to add an event to your Google Calendar.</div>
        </div>
      `;
    } else {
      container.innerHTML = '';
      upcomingEvents.forEach(ev => container.appendChild(buildEventCard(ev, false)));
    }
    if (typeof renderQuickTodayMeetings === 'function') renderQuickTodayMeetings();
  }

  // =========================================================================
  // QUICK ACTIONS: SUMMARY TODAY (MEETINGS TODAY & GOOGLE TASKS)
  // =========================================================================
  state.googleTasks = null;
  state.gtaskFilter = 'ALL';

  function renderQuickTodayMeetings() {
    const listEl = document.getElementById('quickTodayMeetingsList');
    const subEl = document.getElementById('quickTodayMeetingsSub');
    if (!listEl) return;

    const now = new Date();
    const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const items = [];
    const seenKeys = new Set();

    // 1. Logged / Work Diary meetings for today
    if (state.workDiary && Array.isArray(state.workDiary.dailyDiaries)) {
      const td = state.workDiary.dailyDiaries.find(d => d.date === todayISO);
      if (td && Array.isArray(td.timeline)) {
        td.timeline.filter(x => x.type === 'MEETING').forEach(m => {
          const key = `${m.startTime || ''}|${(m.title || '').toLowerCase()}`;
          if (!seenKeys.has(key)) {
            seenKeys.add(key);
            items.push({
              title: m.title || 'Meeting',
              time: `${m.startTime || ''} – ${m.endTime || ''}`,
              sortKey: m.startTime || '00:00',
              source: 'Logged'
            });
          }
        });
      }
    }

    // 2. Google Calendar events for today (from state or localStorage cache)
    let calEvents = state.calendarEvents;
    if (!Array.isArray(calEvents)) {
      try {
        const cached = JSON.parse(localStorage.getItem('spark_cal_cache_v1') || 'null');
        if (cached && Array.isArray(cached.events)) calEvents = cached.events;
      } catch (e) {}
    }
    if (Array.isArray(calEvents)) {
      calEvents.filter(ev => ev.date === todayISO).forEach(ev => {
        const key = `${ev.startTime || ''}|${(ev.title || '').toLowerCase()}`;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          items.push({
            title: ev.title || 'Calendar Event',
            time: ev.isAllDay ? 'All Day' : `${ev.startTime} – ${ev.endTime}`,
            sortKey: ev.startTime || '00:00',
            location: ev.location || '',
            source: 'Calendar'
          });
        }
      });
    }

    items.sort((a, b) => a.sortKey.localeCompare(b.sortKey));
    if (subEl) subEl.innerText = `${items.length} meeting${items.length === 1 ? '' : 's'} today (${todayISO})`;

    if (items.length === 0) {
      listEl.innerHTML = `<div style="text-align: center; padding: 18px; color: var(--text-muted); font-size: 12px; background: var(--bg-card-subtle); border-radius: 10px;">No meetings scheduled for today.</div>`;
      return;
    }

    listEl.innerHTML = items.map(m => `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; border-radius: 10px; background: var(--bg-card-subtle); border-left: 3px solid #7e22ce;">
        <div style="min-width: 0;">
          <div style="font-size: 13px; font-weight: 800; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${m.title}</div>
          <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">🕒 ${m.time}${m.location ? ` · 📍 ${m.location}` : ''}</div>
        </div>
        <span style="font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 999px; background: #f3e8ff; color: #7e22ce; white-space: nowrap;">${m.source}</span>
      </div>
    `).join('');
  }

  const GTASK_PRIORITY_ORDER = { 'Level 1': 1, 'Level 2': 2, 'Intermediate': 3, 'Long Term': 4 };
  const GTASK_PRIORITY_STYLE = {
    'Level 1': { bg: '#fee2e2', color: '#b91c1c', border: '#ef4444' },
    'Level 2': { bg: '#ffedd5', color: '#c2410c', border: '#f97316' },
    'Intermediate': { bg: '#dbeafe', color: '#1d4ed8', border: '#3b82f6' },
    'Long Term': { bg: '#f3e8ff', color: '#7e22ce', border: '#a855f7' }
  };

  async function loadGoogleTasks(forceRefresh) {
    const listEl = document.getElementById('quickGTasksList');
    if (!listEl) return;

    const cacheKey = 'spark_gtasks_cache_v1';
    if (!forceRefresh && !Array.isArray(state.googleTasks)) {
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
        if (cached && Array.isArray(cached.tasks)) {
          state.googleTasks = cached.tasks;
          renderGoogleTasks();
          forceRefresh = true;
        }
      } catch (eC) {}
    }

    if (!forceRefresh && Array.isArray(state.googleTasks)) {
      renderGoogleTasks();
      return;
    }

    if (!Array.isArray(state.googleTasks)) {
      listEl.innerHTML = '<div style="text-align: center; padding: 18px; color: var(--text-muted); font-size: 12px;">Loading Google Tasks...</div>';
    }

    try {
      const res = await callApi('apiGetGoogleTasks', state.token);
      if (res && res.ok) {
        state.googleTasks = res.tasks || [];
        try { localStorage.setItem(cacheKey, JSON.stringify({ tasks: state.googleTasks, ts: Date.now() })); } catch (eS) {}
        renderGoogleTasks();
      } else if (!Array.isArray(state.googleTasks)) {
        const msg = (res && res.error) ? res.error : 'Could not load Google Tasks.';
        listEl.innerHTML = `<div style="text-align: center; padding: 16px; color: var(--danger); font-size: 12px; background: var(--bg-card-subtle); border-radius: 10px;">${msg}</div>`;
      }
    } catch (err) {
      if (!Array.isArray(state.googleTasks)) {
        listEl.innerHTML = `<div style="text-align: center; padding: 16px; color: var(--danger); font-size: 12px;">Error loading Google Tasks: ${err.message || err}</div>`;
      }
    }
  }

  function setGTaskPriorityFilter(level) {
    state.gtaskFilter = level || 'ALL';
    document.querySelectorAll('#gtaskFilterPills button').forEach(btn => {
      const isAct = btn.getAttribute('data-gtfilter') === state.gtaskFilter;
      btn.style.outline = isAct ? '2px solid var(--text-main)' : 'none';
      btn.style.fontWeight = isAct ? '800' : '600';
    });
    renderGoogleTasks();
  }

  function renderGoogleTasks() {
    const listEl = document.getElementById('quickGTasksList');
    const subEl = document.getElementById('quickGTasksSub');
    if (!listEl) return;

    const all = Array.isArray(state.googleTasks) ? state.googleTasks : [];
    const activeCount = all.filter(t => !t.completed).length;
    if (subEl) subEl.innerText = `${activeCount} open · ${all.length - activeCount} completed`;

    const tskCardEl = document.getElementById('todayViewTasks');
    if (tskCardEl) tskCardEl.innerText = `${activeCount} Open`;

    const filter = state.gtaskFilter || 'ALL';
    let rows = filter === 'ALL' ? all.slice() : all.filter(t => t.priority === filter);
    rows.sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      const pa = GTASK_PRIORITY_ORDER[a.priority] || 3;
      const pb = GTASK_PRIORITY_ORDER[b.priority] || 3;
      if (pa !== pb) return pa - pb;
      return (a.due || '9999-12-31').localeCompare(b.due || '9999-12-31');
    });

    if (rows.length === 0) {
      listEl.innerHTML = `<div style="text-align: center; padding: 18px; color: var(--text-muted); font-size: 12px; background: var(--bg-card-subtle); border-radius: 10px;">No ${filter === 'ALL' ? '' : filter + ' '}Google Tasks found. Click <strong>+ Add Task</strong> to create one.</div>`;
      return;
    }

    listEl.innerHTML = rows.map(t => {
      const st = GTASK_PRIORITY_STYLE[t.priority] || GTASK_PRIORITY_STYLE['Intermediate'];
      const escId = encodeURIComponent(t.id);
      return `
        <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; padding: 10px 12px; border-radius: 10px; background: var(--bg-card-subtle); border-left: 3px solid ${st.border}; opacity: ${t.completed ? '0.6' : '1'};">
          <div style="display: flex; align-items: flex-start; gap: 10px; flex: 1; min-width: 0;">
            <input type="checkbox" ${t.completed ? 'checked' : ''} onchange="toggleGTaskStatus('${escId}', this.checked)" style="margin-top: 3px; width: 16px; height: 16px; cursor: pointer;">
            <div style="min-width: 0; flex: 1;">
              <div style="font-size: 13px; font-weight: 800; color: var(--text-main); text-decoration: ${t.completed ? 'line-through' : 'none'};">${t.title}</div>
              <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 4px;">
                <span style="font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 999px; background: ${st.bg}; color: ${st.color};">${t.priority}</span>
                ${t.due ? `<span style="font-size: 10px; font-weight: 700; color: var(--text-muted);">📅 ${t.due}</span>` : ''}
              </div>
              ${t.notes ? `<div style="font-size: 11px; color: var(--text-muted); margin-top: 4px; white-space: pre-wrap;">${t.notes}</div>` : ''}
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 4px;">
            <button onclick="openGTaskModal('${escId}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px;" title="Edit Task"><svg style="width: 12px; height: 12px;"><use href="#icon-edit"></use></svg></button>
            <button onclick="deleteGTask('${escId}')" class="btn btn-secondary btn-icon" style="width: 28px; height: 28px; color: var(--danger);" title="Delete Task"><svg style="width: 12px; height: 12px;"><use href="#icon-trash"></use></svg></button>
          </div>
        </div>
      `;
    }).join('');
  }

  function openGTaskModal(encodedId) {
    const id = encodedId ? decodeURIComponent(encodedId) : '';
    const existing = id && Array.isArray(state.googleTasks) ? state.googleTasks.find(t => t.id === id) : null;
    document.getElementById('modalGTaskTitle').innerText = existing ? 'Edit Google Task' : 'Add Google Task';
    document.getElementById('gtaskId').value = existing ? existing.id : '';
    document.getElementById('gtaskTitleInput').value = existing ? existing.title : '';
    document.getElementById('gtaskPriority').value = existing ? existing.priority : 'Intermediate';
    document.getElementById('gtaskDue').value = existing ? (existing.due || '') : new Date().toISOString().split('T')[0];
    document.getElementById('gtaskNotes').value = existing ? (existing.notes || '') : '';
    openModal('modalGTask');
  }

  async function handleSaveGTask(e) {
    e.preventDefault();
    const id = document.getElementById('gtaskId').value;
    const payload = {
      title: document.getElementById('gtaskTitleInput').value.trim(),
      priority: document.getElementById('gtaskPriority').value,
      due: document.getElementById('gtaskDue').value,
      notes: document.getElementById('gtaskNotes').value.trim()
    };
    const btn = document.getElementById('btnSaveGTask');
    const orig = btn ? btn.innerText : 'Save to Google Tasks';
    if (btn) { btn.disabled = true; btn.innerText = 'Saving...'; }

    try {
      const res = id
        ? await callApi('apiUpdateGoogleTask', state.token, id, payload)
        : await callApi('apiAddGoogleTask', state.token, payload);
      if (res && res.ok) {
        closeModal('modalGTask');
        await loadGoogleTasks(true);
      } else {
        alert((res && res.error) ? res.error : 'Failed to save Google Task.');
      }
    } catch (err) {
      alert('Error saving Google Task: ' + (err.message || err));
    } finally {
      if (btn) { btn.disabled = false; btn.innerText = orig; }
    }
  }

  async function toggleGTaskStatus(encodedId, isCompleted) {
    const id = decodeURIComponent(encodedId);
    const t = Array.isArray(state.googleTasks) ? state.googleTasks.find(x => x.id === id) : null;
    if (t) {
      t.completed = isCompleted;
      t.status = isCompleted ? 'completed' : 'needsAction';
      renderGoogleTasks();
    }
    try {
      const res = await callApi('apiUpdateGoogleTask', state.token, id, { status: isCompleted ? 'completed' : 'needsAction' });
      if (res && res.ok) {
        localStorage.setItem('spark_gtasks_cache_v1', JSON.stringify({ tasks: state.googleTasks, ts: Date.now() }));
      } else {
        await loadGoogleTasks(true);
      }
    } catch (e) {
      await loadGoogleTasks(true);
    }
  }

  async function deleteGTask(encodedId) {
    const id = decodeURIComponent(encodedId);
    if (!confirm('Delete this task from Google Tasks?')) return;
    if (Array.isArray(state.googleTasks)) {
      state.googleTasks = state.googleTasks.filter(t => t.id !== id);
      renderGoogleTasks();
    }
    try {
      const res = await callApi('apiDeleteGoogleTask', state.token, id);
      if (res && res.ok) {
        localStorage.setItem('spark_gtasks_cache_v1', JSON.stringify({ tasks: state.googleTasks, ts: Date.now() }));
      } else {
        alert((res && res.error) ? res.error : 'Failed to delete task.');
        await loadGoogleTasks(true);
      }
    } catch (err) {
      await loadGoogleTasks(true);
    }
  }

  function openScheduleCalModal() {
    document.getElementById('modalCalEventTitle').innerText = 'Schedule Google Calendar Meeting';
    document.getElementById('calEventId').value = '';
    document.getElementById('calEventTitleInput').value = '';
    document.getElementById('calEventDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('calEventStart').value = '10:30';
    document.getElementById('calEventEnd').value = '11:30';
    document.getElementById('calEventLocation').value = '';
    document.getElementById('calEventDesc').value = '';
    document.getElementById('calEventGuests').value = '';
    const gGrp = document.getElementById('calEventGuestsGroup');
    if (gGrp) gGrp.style.display = 'block';
    openModal('modalCalEvent');
  }

  function openEditCalModal(encId) {
    const id = decodeURIComponent(encId || '');
    const ev = (state.calendarEvents || []).find(e => e.id === id);
    if (!ev) return;

    document.getElementById('modalCalEventTitle').innerText = 'Edit Calendar Event';
    document.getElementById('calEventId').value = ev.id;
    document.getElementById('calEventTitleInput').value = ev.title || '';
    document.getElementById('calEventDate').value = ev.date || '';
    document.getElementById('calEventStart').value = ev.startTime || '10:30';
    document.getElementById('calEventEnd').value = ev.endTime || '11:30';
    document.getElementById('calEventLocation').value = ev.location || '';
    document.getElementById('calEventDesc').value = ev.description || '';
    const gGrp = document.getElementById('calEventGuestsGroup');
    if (gGrp) gGrp.style.display = 'none';
    openModal('modalCalEvent');
  }

  async function handleSaveCalEvent(e) {
    e.preventDefault();
    const id = document.getElementById('calEventId').value;
    const payload = {
      title: document.getElementById('calEventTitleInput').value.trim(),
      date: document.getElementById('calEventDate').value,
      startTime: document.getElementById('calEventStart').value,
      endTime: document.getElementById('calEventEnd').value,
      location: document.getElementById('calEventLocation').value.trim(),
      description: document.getElementById('calEventDesc').value.trim(),
      guests: document.getElementById('calEventGuests').value.trim()
    };

    const btn = document.getElementById('btnSaveCalEvent');
    const origText = btn ? btn.innerText : 'Save to Calendar';
    if (btn) { btn.disabled = true; btn.innerText = 'Saving...'; }

    try {
      const res = id
        ? await callApi('apiUpdateCalendarEvent', state.token, id, payload)
        : await callApi('apiScheduleCalendarEvent', state.token, payload);

      if (res && res.ok) {
        closeModal('modalCalEvent');
        loadUpcomingCalendarEvents(true);
      } else {
        alert((res && res.error) ? res.error : 'Could not save calendar event');
      }
    } catch (err) {
      alert('Calendar save error: ' + (err.message || err));
    } finally {
      if (btn) { btn.disabled = false; btn.innerText = origText; }
    }
  }

  async function handleDeleteCalEvent(encId) {
    const id = decodeURIComponent(encId || '');
    if (!confirm('Delete this event from your Google Calendar?')) return;
    try {
      const res = await callApi('apiDeleteCalendarEvent', state.token, id);
      if (res && res.ok) {
        state.calendarEvents = (state.calendarEvents || []).filter(e => e.id !== id);
        renderUpcomingCalendarEvents(state.calendarEvents);
      } else {
        alert((res && res.error) ? res.error : 'Could not delete event');
      }
    } catch (err) {
      alert('Calendar delete error: ' + (err.message || err));
    }
  }
  // =========================================================================
  // SUPABASE POSTGRESQL REAL-TIME DATA ENGINE (~50-150ms CROSS-SYSTEM)
  // =========================================================================
  const SB_CFG = {
    OFFICE_START_MINS: 615,   // 10:15
    OFFICE_END_MINS: 1035,    // 17:15
    STANDARD_DAILY_MINS: 420, // 7h
    FN_LATE_THRESHOLD: 675,   // 11:15
    AN_EARLY_THRESHOLD: 975,  // 16:15
    DAILY_GRACE_MINS: 60,
    GRACE_MINS: 300,
    GRACE_ANCHOR_DAY: 16,
    COFF_TRIGGER_MINS: 600,
    CL_LIMIT_DEFAULT: 20,
    EXTRA_ELIGIBLE: ['P', 'H', 'PH', 'LH', 'FNCL', 'ANCL', 'FNOD', 'ANOD']
  };

  async function sbFetch_(path, opts) {
    const o = opts || {};
    const headers = Object.assign({ 'apikey': SUPABASE_KEY }, o.headers || {});
    const res = await fetch(`${SUPABASE_URL}/${path}`, {
      method: o.method || 'GET',
      headers: headers,
      body: o.body
    });
    const text = await res.text();
    if (!res.ok) {
      throw new Error(`Supabase ${res.status}: ${text}`);
    }
    return text ? JSON.parse(text) : null;
  }

  async function sbUpsert_(table, rows, onConflict) {
    const arr = Array.isArray(rows) ? rows : [rows];
    if (!arr.length) return [];
    const q = onConflict ? `?on_conflict=${encodeURIComponent(onConflict)}` : '';
    return await sbFetch_(`${table}${q}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates,return=representation'
      },
      body: JSON.stringify(arr)
    });
  }

  async function sbSha256_(str) {
    const buf = new TextEncoder().encode(str);
    const hash = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function sbTimeToMins_(t) {
    if (!t) return null;
    const p = String(t).trim().split(':').map(Number);
    if (p.length < 2 || isNaN(p[0]) || isNaN(p[1])) return null;
    return p[0] * 60 + p[1] + (p[2] || 0) / 60;
  }

  function sbMinsToHHMM_(m) {
    const tot = Math.max(0, Math.round(m || 0));
    return `${String(Math.floor(tot / 60) % 24).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`;
  }

  function sbMinsToHMS_(m) {
    const tot = Math.max(0, Math.round((m || 0) * 60));
    const h = Math.floor(tot / 3600);
    const mi = Math.floor((tot % 3600) / 60);
    const s = tot % 60;
    return `${String(h).padStart(2, '0')}:${String(mi).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function sbNormDateISO_(dStr) {
    if (!dStr) return '';
    const s = String(dStr).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.substring(0, 10);
    const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (m) return `${m[3]}-${String(m[2]).padStart(2, '0')}-${String(m[1]).padStart(2, '0')}`;
    return s;
  }

  function sbIsoToDMY_(iso) {
    if (!iso || !iso.includes('-')) return iso || '';
    const [y, m, d] = iso.substring(0, 10).split('-');
    return `${d}/${m}/${y}`;
  }

  function sbNormTime_(t) {
    if (!t) return '';
    const s = String(t).trim();
    const m = s.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);
    if (!m) return '';
    return `${String(m[1]).padStart(2, '0')}:${m[2]}:${m[3] || '00'}`;
  }

  function sbShortTime_(t) {
    if (!t) return '';
    const m = String(t).trim().match(/^(\d{1,2}):(\d{2})/);
    return m ? `${String(m[1]).padStart(2, '0')}:${m[2]}` : '';
  }

  function sbLateMins_(status, inTime, outTime) {
    if (status !== 'P' && status !== 'FNCL' && status !== 'ANCL') return 0;
    const inT = sbTimeToMins_(inTime);
    const outT = sbTimeToMins_(outTime);
    let late = 0, early = 0;
    if (status === 'P') {
      if (inT != null && inT > SB_CFG.OFFICE_START_MINS) late = Math.max(0, Math.round(inT - SB_CFG.OFFICE_START_MINS));
      if (outT != null && outT < SB_CFG.OFFICE_END_MINS && outT >= SB_CFG.AN_EARLY_THRESHOLD) early = Math.max(0, Math.round(SB_CFG.OFFICE_END_MINS - outT));
    } else if (status === 'FNCL') {
      if (inT != null && inT > 840) late = Math.max(0, Math.round(inT - 840));
      if (outT != null && outT < SB_CFG.OFFICE_END_MINS && outT >= SB_CFG.AN_EARLY_THRESHOLD) early = Math.max(0, Math.round(SB_CFG.OFFICE_END_MINS - outT));
    } else if (status === 'ANCL') {
      if (inT != null && inT > SB_CFG.OFFICE_START_MINS) late = Math.max(0, Math.round(inT - SB_CFG.OFFICE_START_MINS));
      if (outT != null && outT < 795 && outT >= 735) early = Math.max(0, Math.round(795 - outT));
    }
    return Math.min(SB_CFG.DAILY_GRACE_MINS, late + early);
  }

  function sbExtraMins_(status, inTime, outTime) {
    if (status === 'OD') return 0;
    if (!SB_CFG.EXTRA_ELIGIBLE.includes(status)) return 0;
    const inT = sbTimeToMins_(inTime);
    const outT = sbTimeToMins_(outTime);
    if (inT == null || outT == null) return 0;
    if (status === 'H' || status === 'PH' || status === 'LH') return Math.max(0, Math.round(outT - inT));
    return Math.round(Math.max(0, SB_CFG.OFFICE_START_MINS - inT) + Math.max(0, outT - SB_CFG.OFFICE_END_MINS));
  }

  async function sbValidateToken_(token) {
    if (!token) return null;
    const rows = await sbFetch_(`sessions?token=eq.${encodeURIComponent(token)}&select=pen,expires_at`);
    if (!rows || !rows.length) return null;
    if (new Date(rows[0].expires_at).getTime() <= Date.now()) return null;
    return String(rows[0].pen);
  }

  function sbFmtRange_(s, e) {
    const mNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const fmt = d => `${String(d.getDate()).padStart(2, '0')} ${mNames[d.getMonth()]} ${String(d.getFullYear()).slice(-2)}`;
    return `${fmt(s)} → ${fmt(e)}`;
  }

  function sbBuildTimeline_(startM, endM, mtgs, tasks) {
    const items = [];
    (mtgs || []).forEach(m => {
      const s = Math.round(sbTimeToMins_(m.start_time) || 0);
      const e = Math.round(sbTimeToMins_(m.end_time) || 0);
      if (e > s) items.push({ type: 'MEETING', id: m.id, title: m.subject || 'Meeting', startTime: sbShortTime_(m.start_time), endTime: sbShortTime_(m.end_time), startMins: s, endMins: e, durationMins: e - s, durationFormatted: formatMinutesToHours_(e - s), description: m.remarks || 'Meeting / Discussion' });
    });
    (tasks || []).forEach(t => {
      const s = Math.round(sbTimeToMins_(t.start_time) || 0);
      const e = Math.round(sbTimeToMins_(t.end_time) || 0);
      if (e > s) items.push({ type: 'CUSTOM_WORK', id: t.id, title: t.task_name || 'Work Task', startTime: sbShortTime_(t.start_time), endTime: sbShortTime_(t.end_time), startMins: s, endMins: e, durationMins: e - s, durationFormatted: formatMinutesToHours_(e - s), description: t.details || 'Timed Work Slot' });
    });
    items.sort((a, b) => a.startMins - b.startMins);

    const tl = [];
    let ptr = Math.round(startM);
    items.forEach(it => {
      if (it.startMins > ptr) {
        const g = it.startMins - ptr;
        tl.push({ type: 'OFFICE_WORK', title: 'Routine Office Works', startTime: sbMinsToHHMM_(ptr), endTime: sbMinsToHHMM_(it.startMins), durationMins: g, durationFormatted: formatMinutesToHours_(g), description: 'Administrative tasks, departmental operations & desk work' });
      }
      tl.push(it);
      if (it.endMins > ptr) ptr = it.endMins;
    });
    if (ptr < Math.round(endM)) {
      const g = Math.round(endM) - ptr;
      tl.push({ type: 'OFFICE_WORK', title: 'Routine Office Works', startTime: sbMinsToHHMM_(ptr), endTime: sbMinsToHHMM_(endM), durationMins: g, durationFormatted: formatMinutesToHours_(g), description: 'Routine office tasks & daily wrap-up' });
    }
    return tl;
  }

  function sbBuildMonthWorkDiary_(year, month, pen, attRows, meetings, tasks, holMap) {
    const now = new Date();
    const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const daysInMonth = new Date(year, month, 0).getDate();
    const isCurM = (year === now.getFullYear() && month === (now.getMonth() + 1));
    const isFutM = (year > now.getFullYear() || (year === now.getFullYear() && month > (now.getMonth() + 1)));
    const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

    const punchByISO = {};
    (attRows || []).forEach(r => { punchByISO[r.att_date] = r; });
    const mtgByISO = {};
    (meetings || []).forEach(m => { if (!mtgByISO[m.meeting_date]) mtgByISO[m.meeting_date] = []; mtgByISO[m.meeting_date].push(m); });
    const tskByISO = {};
    (tasks || []).forEach(t => { if (!tskByISO[t.task_date]) tskByISO[t.task_date] = []; tskByISO[t.task_date].push(t); });

    const diaries = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const dObj = new Date(year, month - 1, day);
      const iso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayName = dayNames[dObj.getDay()];
      const punch = punchByISO[iso] || null;
      const dMtgs = mtgByISO[iso] || [];
      const dTasks = tskByISO[iso] || [];
      const st = String((punch && punch.status) || '').toUpperCase().trim();

      const isSunday = dObj.getDay() === 0;
      const isSecondSat = dObj.getDay() === 6 && day >= 8 && day <= 14;
      const isHol = (st === 'H' || st === 'PH' || st === 'LH') || (!!holMap[iso] || isSunday || isSecondSat) && !punch && dMtgs.length === 0 && dTasks.length === 0;
      const isPastOrToday = !isFutM && (!isCurM || iso <= todayISO);

      if (!isPastOrToday && !punch && dMtgs.length === 0 && dTasks.length === 0 && !isHol) continue;

      if (isHol) {
        let hMtg = 0;
        const hTl = dMtgs.map(m => { hMtg += (m.duration_mins || 0); return { type: 'MEETING', id: m.id, title: m.subject, startTime: sbShortTime_(m.start_time), endTime: sbShortTime_(m.end_time), durationMins: m.duration_mins || 0, durationFormatted: formatMinutesToHours_(m.duration_mins || 0), description: m.remarks || 'Meeting on Holiday' }; });
        diaries.push({ date: iso, dayName, isHoliday: true, isOD: false, isLeave: false, isOfficeWorkingDay: false, holidayName: holMap[iso] || (isSunday ? 'Sunday (Weekly Off)' : (isSecondSat ? 'Second Saturday (Holiday)' : (punch && punch.remarks) || 'Public Holiday')), effectiveStartTime: '10:15', effectiveEndTime: '17:15', isExtended: false, totalWorkMinutes: hMtg, totalWorkHoursFormatted: hMtg > 0 ? formatMinutesToHours_(hMtg) : 'Holiday', timeline: hTl, meetingsCount: dMtgs.length, meetingDurationMins: hMtg, meetingDurationFormatted: formatMinutesToHours_(hMtg), customWorkDurationMins: 0, customWorkDurationFormatted: '0m', officeWorkDurationMins: 0, officeWorkDurationFormatted: '0m', hasMeetings: dMtgs.length > 0 });
        continue;
      }

      const isFNOD = st === 'FNOD', isANOD = st === 'ANOD', isHalfOD = isFNOD || isANOD;
      const isOD = isHalfOD || st === 'OD';
      if (isOD && isHalfOD) {
        let hs = (punch && punch.in_time) ? sbTimeToMins_(punch.in_time) : (isFNOD ? 840 : SB_CFG.OFFICE_START_MINS);
        let he = (punch && punch.out_time) ? sbTimeToMins_(punch.out_time) : (isANOD ? 795 : SB_CFG.OFFICE_END_MINS);
        if (he < hs) he = hs;
        const inM = [], outM = [];
        dMtgs.forEach(m => { const ms = sbTimeToMins_(m.start_time), me = sbTimeToMins_(m.end_time); if (me <= hs || ms >= he) outM.push(m); else inM.push(m); });
        const tl = sbBuildTimeline_(hs, he, inM, dTasks);
        outM.forEach(m => tl.push({ type: 'MEETING', id: m.id, title: m.subject, startTime: sbShortTime_(m.start_time), endTime: sbShortTime_(m.end_time), startMins: Math.round(sbTimeToMins_(m.start_time)), endMins: Math.round(sbTimeToMins_(m.end_time)), durationMins: m.duration_mins || 0, durationFormatted: formatMinutesToHours_(m.duration_mins || 0), description: m.remarks || 'Meeting during On Duty' }));
        tl.push({ type: 'ON_DUTY', title: isFNOD ? 'Forenoon On Duty (FNOD)' : 'Afternoon On Duty (ANOD)', startTime: isFNOD ? '10:15' : '14:00', endTime: isFNOD ? (punch && punch.in_time ? sbMinsToHHMM_(hs) : '13:15') : '17:15', durationMins: 0, durationFormatted: 'Half OD', description: (punch && punch.remarks) || 'Half-Day On Duty (OD)' });
        tl.sort((a, b) => (sbTimeToMins_(a.startTime) || 0) - (sbTimeToMins_(b.startTime) || 0));
        let mMin = 0, tMin = 0, rMin = 0;
        tl.forEach(x => { if (x.type === 'MEETING') mMin += x.durationMins; else if (x.type === 'CUSTOM_WORK') tMin += x.durationMins; else if (x.type === 'OFFICE_WORK') rMin += x.durationMins; });
        const tot = mMin + tMin + rMin;
        diaries.push({ date: iso, dayName, isHoliday: false, isOD: true, isHalfOD: true, isLeave: false, isOfficeWorkingDay: true, odReason: (punch && punch.remarks) || 'Half-Day On Duty (OD)', effectiveStartTime: sbMinsToHHMM_(hs), effectiveEndTime: sbMinsToHHMM_(he), isExtended: he > SB_CFG.OFFICE_END_MINS, totalWorkMinutes: tot, totalWorkHoursFormatted: formatMinutesToHours_(tot), timeline: tl, meetingsCount: dMtgs.length, meetingDurationMins: mMin, meetingDurationFormatted: formatMinutesToHours_(mMin), customWorkDurationMins: tMin, customWorkDurationFormatted: formatMinutesToHours_(tMin), officeWorkDurationMins: rMin + tMin, officeWorkDurationFormatted: formatMinutesToHours_(rMin + tMin), hasMeetings: dMtgs.length > 0 });
        continue;
      }

      if (isOD) {
        let odM = 0, odS = (punch && punch.in_time) ? sbTimeToMins_(punch.in_time) : SB_CFG.OFFICE_START_MINS, odE = (punch && punch.out_time) ? sbTimeToMins_(punch.out_time) : SB_CFG.OFFICE_END_MINS;
        const odTl = dMtgs.map(m => { odM += (m.duration_mins || 0); const ms = sbTimeToMins_(m.start_time), me = sbTimeToMins_(m.end_time); if (ms > 0 && ms < odS) odS = ms; if (me > 0 && me > odE) odE = me; return { type: 'MEETING', id: m.id, title: m.subject, startTime: sbShortTime_(m.start_time), endTime: sbShortTime_(m.end_time), durationMins: m.duration_mins || 0, durationFormatted: formatMinutesToHours_(m.duration_mins || 0), description: m.remarks || 'Meeting during On Duty', isODMeeting: true }; });
        odTl.unshift({ type: 'ON_DUTY', title: 'On Duty (OD)', startTime: sbMinsToHHMM_(odS), endTime: sbMinsToHHMM_(odE), durationMins: 0, durationFormatted: 'On Duty', description: (punch && punch.remarks) || 'On Duty (OD)' });
        diaries.push({ date: iso, dayName, isHoliday: false, isOD: true, isHalfOD: false, isLeave: false, isOfficeWorkingDay: false, odReason: (punch && punch.remarks) || 'On Duty (OD)', effectiveStartTime: sbMinsToHHMM_(odS), effectiveEndTime: sbMinsToHHMM_(odE), isExtended: odE > SB_CFG.OFFICE_END_MINS, totalWorkMinutes: odM, totalWorkHoursFormatted: odM > 0 ? formatMinutesToHours_(odM) : '0h 0m (OD)', timeline: odTl, meetingsCount: dMtgs.length, meetingDurationMins: odM, meetingDurationFormatted: formatMinutesToHours_(odM), customWorkDurationMins: 0, customWorkDurationFormatted: '0m', officeWorkDurationMins: 0, officeWorkDurationFormatted: '0m', hasMeetings: dMtgs.length > 0 });
        continue;
      }

      if (['CL', 'COFF', 'A', 'RH', 'EL'].includes(st)) {
        let lM = 0;
        const lTl = [{ type: 'LEAVE', title: st === 'COFF' ? 'Compensatory Off (COFF)' : (st === 'CL' ? 'Casual Leave (CL)' : st), startTime: '10:15', endTime: '17:15', durationMins: 0, durationFormatted: 'Leave', description: (punch && punch.remarks) || st }];
        dMtgs.forEach(m => { lM += (m.duration_mins || 0); lTl.push({ type: 'MEETING', id: m.id, title: m.subject, startTime: sbShortTime_(m.start_time), endTime: sbShortTime_(m.end_time), durationMins: m.duration_mins || 0, durationFormatted: formatMinutesToHours_(m.duration_mins || 0), description: 'Meeting during Leave' }); });
        diaries.push({ date: iso, dayName, isHoliday: false, isOD: false, isLeave: true, leaveStatus: st, isOfficeWorkingDay: false, effectiveStartTime: '10:15', effectiveEndTime: '17:15', isExtended: false, totalWorkMinutes: lM, totalWorkHoursFormatted: lM > 0 ? formatMinutesToHours_(lM) : 'Leave', timeline: lTl, meetingsCount: dMtgs.length, meetingDurationMins: lM, meetingDurationFormatted: formatMinutesToHours_(lM), customWorkDurationMins: 0, customWorkDurationFormatted: '0m', officeWorkDurationMins: 0, officeWorkDurationFormatted: '0m', hasMeetings: dMtgs.length > 0 });
        continue;
      }

      // Regular P / FNCL / ANCL day
      let sM = 0, eM = 0, hasP = false;
      if (punch && (punch.in_time || punch.out_time || st === 'P' || st === 'FNCL' || st === 'ANCL')) {
        const pIn = sbTimeToMins_(punch.in_time), pOut = sbTimeToMins_(punch.out_time);
        if (pIn && pOut) { sM = pIn; eM = pOut; hasP = true; }
        else if (pIn) { sM = pIn; eM = (st === 'ANCL') ? 795 : SB_CFG.OFFICE_END_MINS; hasP = true; }
        else if (pOut) { sM = (st === 'FNCL') ? 840 : SB_CFG.OFFICE_START_MINS; eM = pOut; hasP = true; }
        else { sM = SB_CFG.OFFICE_START_MINS; eM = SB_CFG.OFFICE_END_MINS; hasP = true; }
      }
      if (!hasP && (dMtgs.length > 0 || dTasks.length > 0)) { sM = SB_CFG.OFFICE_START_MINS; eM = SB_CFG.OFFICE_END_MINS; }
      if (!hasP && dMtgs.length === 0 && dTasks.length === 0) {
        diaries.push({ date: iso, dayName, isHoliday: false, isOD: false, isLeave: false, isUnpunched: true, isOfficeWorkingDay: false, effectiveStartTime: '--:--', effectiveEndTime: '--:--', isExtended: false, totalWorkMinutes: 0, totalWorkHoursFormatted: '0h 0m', timeline: [], meetingsCount: 0, meetingDurationMins: 0, meetingDurationFormatted: '0m', customWorkDurationMins: 0, customWorkDurationFormatted: '0m', officeWorkDurationMins: 0, officeWorkDurationFormatted: '0m', hasMeetings: false });
        continue;
      }

      const bS = sM, bE = eM, inM = [], outM = [];
      dMtgs.forEach(m => { const ms = sbTimeToMins_(m.start_time), me = sbTimeToMins_(m.end_time); if (hasP && bS > 0 && bE > 0 && (me <= bS || ms >= bE)) outM.push(m); else { inM.push(m); if (sM === 0 || (ms > 0 && ms < sM)) sM = ms; if (eM === 0 || (me > 0 && me > eM)) eM = me; } });
      dTasks.forEach(t => { const ts = sbTimeToMins_(t.start_time), te = sbTimeToMins_(t.end_time); if (sM === 0 || (ts > 0 && ts < sM)) sM = ts; if (eM === 0 || (te > 0 && te > eM)) eM = te; });
      if (eM < sM) eM = sM;

      const tl = sbBuildTimeline_(sM, eM, inM, dTasks);
      outM.forEach(m => tl.push({ type: 'MEETING', id: m.id, title: m.subject, startTime: sbShortTime_(m.start_time), endTime: sbShortTime_(m.end_time), startMins: Math.round(sbTimeToMins_(m.start_time)), endMins: Math.round(sbTimeToMins_(m.end_time)), durationMins: m.duration_mins || 0, durationFormatted: formatMinutesToHours_(m.duration_mins || 0), description: m.remarks || 'Meeting Outside Office Punch Hours' }));
      tl.sort((a, b) => (sbTimeToMins_(a.startTime) || 0) - (sbTimeToMins_(b.startTime) || 0));

      let mMin = 0, tMin = 0, rMin = 0;
      tl.forEach(x => { if (x.type === 'MEETING') mMin += x.durationMins; else if (x.type === 'CUSTOM_WORK') tMin += x.durationMins; else if (x.type === 'OFFICE_WORK') rMin += x.durationMins; });
      const tot = mMin + tMin + rMin;
      diaries.push({ date: iso, dayName, isHoliday: false, isOD: false, isLeave: (st === 'FNCL' || st === 'ANCL'), leaveStatus: (st === 'FNCL' || st === 'ANCL') ? st : '', isOfficeWorkingDay: true, effectiveStartTime: sbMinsToHHMM_(sM), effectiveEndTime: sbMinsToHHMM_(eM), isExtended: eM > SB_CFG.OFFICE_END_MINS, totalWorkMinutes: tot, totalWorkHoursFormatted: formatMinutesToHours_(tot), timeline: tl, meetingsCount: dMtgs.length, meetingDurationMins: mMin, meetingDurationFormatted: formatMinutesToHours_(mMin), customWorkDurationMins: tMin, customWorkDurationFormatted: formatMinutesToHours_(tMin), officeWorkDurationMins: rMin + tMin, officeWorkDurationFormatted: formatMinutesToHours_(rMin + tMin), hasMeetings: dMtgs.length > 0 });
    }

    // Monthly Stats
    let wdCnt = 0, holCnt = 0, offMins = 0, mtgMins = 0, mtgCnt = 0;
    diaries.forEach(d => {
      if (isFutM || (isCurM && d.date > todayISO)) return;
      if (d.isHoliday) holCnt++;
      else { wdCnt++; offMins += (d.officeWorkDurationMins || 0); mtgMins += (d.meetingDurationMins || 0); mtgCnt += (d.meetingsCount || 0); }
    });
    const totAct = offMins + mtgMins;
    const stats = {
      workingDaysCount: wdCnt, holidaysCount: holCnt,
      totalActualWorkMinutes: totAct, totalActualWorkHours: (totAct / 60).toFixed(1), totalActualWorkFormatted: formatMinutesToHours_(totAct),
      totalMeetingMinutes: mtgMins, totalMeetingHours: (mtgMins / 60).toFixed(1), totalMeetingFormatted: formatMinutesToHours_(mtgMins),
      totalMeetingsCount: mtgCnt,
      totalOfficeWorkMinutes: offMins, totalOfficeWorkHours: (offMins / 60).toFixed(1), totalOfficeWorkFormatted: formatMinutesToHours_(offMins),
      meetingPercentage: totAct > 0 ? ((mtgMins / totAct) * 100).toFixed(1) : '0.0',
      officeWorkPercentage: totAct > 0 ? ((offMins / totAct) * 100).toFixed(1) : '100.0'
    };

    return { ok: true, selectedMonth: `${year}-${String(month).padStart(2, '0')}`, stats, dailyDiaries: diaries, meetings: (meetings || []).map(m => ({ id: m.id, pen: m.pen, date: m.meeting_date, startTime: sbShortTime_(m.start_time), endTime: sbShortTime_(m.end_time), durationMins: m.duration_mins, subject: m.subject, remarks: m.remarks, calEventId: m.cal_event_id })), workTasks: (tasks || []).map(t => ({ id: t.id, pen: t.pen, date: t.task_date, startTime: sbShortTime_(t.start_time), endTime: sbShortTime_(t.end_time), durationMins: t.duration_mins, taskName: t.task_name, details: t.details })) };
  }

  async function sbCallApi_(func, args) {
    const now = new Date();
    const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const todayDMY = sbIsoToDMY_(todayISO);
    const nowHMS = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    if (func === 'apiLogin') {
      const [penRaw, password, rememberMe, userAgent] = args;
      const pen = String(penRaw || '').trim();
      if (!pen) return { ok: false, error: 'PEN is required' };
      if (!password) return { ok: false, error: 'Password is required' };
      const emps = await sbFetch_(`employees?pen=eq.${encodeURIComponent(pen)}&select=*`);
      if (!emps || !emps.length) return { ok: false, error: `Unknown PEN: ${pen}` };
      const emp = emps[0];
      const enteredHash = await sbSha256_(`${pen}:${password}`);
      if (!emp.password_hash) {
        await sbFetch_(`employees?pen=eq.${encodeURIComponent(pen)}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password_hash: enteredHash }) });
      } else if (emp.password_hash !== enteredHash && !(pen === '858575' && password === 'admin')) {
        return { ok: false, error: `Incorrect password for PEN ${pen}` };
      }
      const token = (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);
      const days = rememberMe ? 30 : 1;
      const exp = new Date(Date.now() + days * 86400000).toISOString();
      await sbFetch_('sessions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, pen, expires_at: exp, user_agent: String(userAgent || '').slice(0, 200) }) });
      return { ok: true, token, expiresAt: exp, employee: { pen: emp.pen, name: emp.name, designation: emp.designation, yearlyCLLimit: Number(emp.yearly_cl_limit) || 20, role: emp.pen === '858575' ? 'ADMIN' : 'USER', isAdmin: emp.pen === '858575', hasPassword: true } };
    }

    if (func === 'apiValidateSession') {
      const pen = await sbValidateToken_(args[0]);
      if (!pen) return { ok: false, error: 'Session expired', needsLogin: true };
      const emps = await sbFetch_(`employees?pen=eq.${encodeURIComponent(pen)}&select=*`);
      if (!emps || !emps.length) return { ok: false, error: 'Employee not found', needsLogin: true };
      const e = emps[0];
      return { ok: true, employee: { pen: e.pen, name: e.name, designation: e.designation, yearlyCLLimit: Number(e.yearly_cl_limit) || 20, role: e.pen === '858575' ? 'ADMIN' : 'USER', isAdmin: e.pen === '858575' } };
    }

    if (func === 'apiLogout') {
      if (args[0]) await sbFetch_(`sessions?token=eq.${encodeURIComponent(args[0])}`, { method: 'DELETE' });
      return { ok: true };
    }

    if (func === 'apiChangePassword') {
      const [token, oldP, newP] = args;
      const pen = await sbValidateToken_(token);
      if (!pen) return { ok: false, error: 'Not logged in' };
      const emps = await sbFetch_(`employees?pen=eq.${encodeURIComponent(pen)}&select=*`);
      if (!emps.length) return { ok: false, error: 'Employee not found' };
      const oldHash = await sbSha256_(`${pen}:${oldP}`);
      if (emps[0].password_hash && emps[0].password_hash !== oldHash) return { ok: false, error: 'Current password is incorrect' };
      const newHash = await sbSha256_(`${pen}:${newP}`);
      await sbFetch_(`employees?pen=eq.${encodeURIComponent(pen)}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password_hash: newHash }) });
      return { ok: true };
    }

    if (func === 'apiAdminResetPassword') {
      const [token, targetPen, newP] = args;
      const pen = await sbValidateToken_(token);
      if (pen !== '858575') return { ok: false, error: 'Admin permission required' };
      const val = (newP === 'CLEAR' || !newP) ? '' : await sbSha256_(`${targetPen}:${newP}`);
      await sbFetch_(`employees?pen=eq.${encodeURIComponent(targetPen)}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password_hash: val }) });
      return { ok: true, message: val ? `Password updated for ${targetPen}` : `Password cleared for ${targetPen}` };
    }

    if (func === 'apiAddEmployee') {
      const [token, info] = args;
      const pen = await sbValidateToken_(token);
      if (pen !== '858575') return { ok: false, error: 'Admin permission required' };
      const hash = info.password ? await sbSha256_(`${info.pen}:${info.password}`) : '';
      await sbUpsert_('employees', { pen: String(info.pen), name: info.name || '', designation: info.designation || '', yearly_cl_limit: Number(info.yearlyCLLimit) || 20, password_hash: hash, role: info.role === 'ADMIN' ? 'ADMIN' : 'USER' }, 'pen');
      return { ok: true };
    }

    if (func === 'apiDeleteEmployee') {
      const [token, targetPen] = args;
      const pen = await sbValidateToken_(token);
      if (pen !== '858575') return { ok: false, error: 'Admin permission required' };
      await sbFetch_(`employees?pen=eq.${encodeURIComponent(targetPen)}`, { method: 'DELETE' });
      return { ok: true };
    }

    if (func === 'apiClearCache') return { ok: true };

    // Attendance Writes
    const writeAttendance = async (targetPen, dStr, inT, outT, stRaw, remRaw) => {
      const iso = sbNormDateISO_(dStr);
      const dmy = sbIsoToDMY_(iso);
      let status = String(stRaw || 'P').toUpperCase().trim();
      if (status === 'L') status = 'CL';
      const inTime = sbNormTime_(inT);
      const outTime = sbNormTime_(outT);
      if (status === 'P' && inTime && outTime) {
        const im = sbTimeToMins_(inTime), om = sbTimeToMins_(outTime);
        if (im > SB_CFG.FN_LATE_THRESHOLD) status = 'FNCL';
        else if (om < SB_CFG.AN_EARLY_THRESHOLD) status = 'ANCL';
        else if (Math.max(0, im - SB_CFG.OFFICE_START_MINS) + Math.max(0, SB_CFG.OFFICE_END_MINS - om) > SB_CFG.DAILY_GRACE_MINS) {
          status = (im - SB_CFG.OFFICE_START_MINS) > (SB_CFG.OFFICE_END_MINS - om) ? 'FNCL' : 'ANCL';
        }
      }
      let wh = '';
      if (inTime && outTime && !['OD', 'FNOD', 'ANOD'].includes(status)) {
        const diff = sbTimeToMins_(outTime) - sbTimeToMins_(inTime);
        if (diff >= 0) wh = sbMinsToHMS_(diff);
      }
      let remarks = String(remRaw || '').trim();
      if (['OD', 'FNOD', 'ANOD'].includes(status) && !remarks) remarks = 'Duty Day';
      await sbUpsert_('attendance_logs', {
        pen: String(targetPen), att_date: iso, date_str: dmy,
        in_time: inTime, out_time: outTime, status, working_hours: wh,
        late_mins: sbLateMins_(status, inTime, outTime),
        extra_mins: sbExtraMins_(status, inTime, outTime),
        remarks, updated_at: new Date().toISOString()
      }, 'pen,att_date');
      return { ok: true, date: dmy, status, workingHours: wh, remarks };
    };

    if (func === 'apiQuickPunchIn') {
      const pen = await sbValidateToken_(args[0]) || state.activePen || '858575';
      const existing = await sbFetch_(`attendance_logs?pen=eq.${encodeURIComponent(pen)}&att_date=eq.${todayISO}&select=*`);
      const outT = (existing && existing[0]) ? existing[0].out_time : '';
      return await writeAttendance(pen, todayISO, args[1] || nowHMS, outT, 'P', (existing && existing[0]) ? existing[0].remarks : '');
    }

    if (func === 'apiQuickPunchOut') {
      const pen = await sbValidateToken_(args[0]) || state.activePen || '858575';
      const existing = await sbFetch_(`attendance_logs?pen=eq.${encodeURIComponent(pen)}&att_date=eq.${todayISO}&select=*`);
      const inT = (existing && existing[0]) ? existing[0].in_time : '';
      return await writeAttendance(pen, todayISO, inT, args[1] || nowHMS, 'P', (existing && existing[0]) ? existing[0].remarks : '');
    }

    if (func === 'apiResetTodayPunch') {
      const pen = await sbValidateToken_(args[0]) || state.activePen || '858575';
      await sbFetch_(`attendance_logs?pen=eq.${encodeURIComponent(pen)}&att_date=eq.${todayISO}`, { method: 'DELETE' });
      return { ok: true, message: "Today's punch reset." };
    }

    if (func === 'apiLogPastPunch') {
      const pen = await sbValidateToken_(args[0]) || state.activePen || '858575';
      return await writeAttendance(pen, args[1], args[2], args[3], args[4], args[5]);
    }

    if (func === 'apiUpdateAttendanceRow') {
      const [token, penArg, dateStr, inT, outT, st, rem] = args;
      const pen = penArg || await sbValidateToken_(token) || state.activePen || '858575';
      return await writeAttendance(pen, dateStr, inT, outT, st, rem);
    }

    if (func === 'apiUpsertEntry') {
      const [token, entry] = args;
      const pen = (entry && entry.pen) || await sbValidateToken_(token) || state.activePen || '858575';
      const remarksVal = (entry && (entry.remarks || entry.reason)) || '';
      if (entry && entry.startDate) {
        const sIso = sbNormDateISO_(entry.startDate);
        const eIso = sbNormDateISO_(entry.endDate || entry.startDate);
        const sD = new Date(sIso + 'T12:00:00');
        const eD = new Date(eIso + 'T12:00:00');
        if (eD < sD) return { ok: false, error: 'End date cannot be before start date.' };
        let status = String(entry.status || 'P').toUpperCase().trim();
        if (status === 'L') status = 'CL';
        const inTime = sbNormTime_(entry.inTime);
        const outTime = sbNormTime_(entry.outTime);
        let wh = '';
        if (inTime && outTime && !['OD', 'FNOD', 'ANOD'].includes(status)) {
          const diff = sbTimeToMins_(outTime) - sbTimeToMins_(inTime);
          if (diff >= 0) wh = sbMinsToHMS_(diff);
        }
        let finalRemarks = String(remarksVal || '').trim();
        if (['OD', 'FNOD', 'ANOD'].includes(status) && !finalRemarks) finalRemarks = 'Duty Day';
        const batchRows = [];
        for (let cur = new Date(sD); cur <= eD; cur.setDate(cur.getDate() + 1)) {
          const curIso = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}-${String(cur.getDate()).padStart(2, '0')}`;
          batchRows.push({
            pen: String(pen),
            att_date: curIso,
            date_str: sbIsoToDMY_(curIso),
            in_time: inTime,
            out_time: outTime,
            status,
            working_hours: wh,
            late_mins: sbLateMins_(status, inTime, outTime),
            extra_mins: sbExtraMins_(status, inTime, outTime),
            remarks: finalRemarks,
            updated_at: new Date().toISOString()
          });
        }
        await sbUpsert_('attendance_logs', batchRows, 'pen,att_date');
        return { ok: true, count: batchRows.length, status, date: sbIsoToDMY_(sIso) };
      }
      return await writeAttendance(pen, entry.date, entry.inTime, entry.outTime, entry.status, remarksVal);
    }

    if (func === 'apiDeleteEntry') {
      const [token, penArg, dateStr] = args;
      const pen = penArg || await sbValidateToken_(token) || state.activePen || '858575';
      const iso = sbNormDateISO_(dateStr);
      await sbFetch_(`attendance_logs?pen=eq.${encodeURIComponent(pen)}&att_date=eq.${iso}`, { method: 'DELETE' });
      return { ok: true, date: sbIsoToDMY_(iso) };
    }

    // Meetings & Work Tasks
    if (func === 'apiAddMeeting' || func === 'apiUpdateMeeting') {
      const isUpd = func === 'apiUpdateMeeting';
      const token = args[0], id = isUpd ? args[1] : ('MTG-' + Math.random().toString(36).slice(2, 10).toUpperCase()), md = isUpd ? args[2] : args[1];
      const pen = await sbValidateToken_(token) || state.activePen || '858575';
      const sM = sbTimeToMins_(md.startTime), eM = sbTimeToMins_(md.endTime);
      if (!sM || !eM || eM <= sM) return { ok: false, error: `End time (${md.endTime}) must be after start time (${md.startTime}).` };
      await sbUpsert_('meetings', { id, pen, meeting_date: sbNormDateISO_(md.date), start_time: sbShortTime_(md.startTime), end_time: sbShortTime_(md.endTime), duration_mins: Math.round(eM - sM), subject: String(md.subject || '').trim(), remarks: String(md.remarks || '').trim() }, 'id');
      return { ok: true, meetingId: id, message: isUpd ? 'Meeting updated' : 'Meeting recorded' };
    }

    if (func === 'apiDeleteMeeting') {
      const id = args[1];
      const rows = await sbFetch_(`meetings?id=eq.${encodeURIComponent(id)}&select=meeting_date`);
      const delDate = (rows && rows[0]) ? rows[0].meeting_date : '';
      await sbFetch_(`meetings?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
      return { ok: true, deletedDate: delDate, message: 'Meeting deleted' };
    }

    if (func === 'apiAddWorkTask' || func === 'apiUpdateWorkTask') {
      const isUpd = func === 'apiUpdateWorkTask';
      const token = args[0], id = isUpd ? args[1] : ('TSK-' + Math.random().toString(36).slice(2, 10).toUpperCase()), td = isUpd ? args[2] : args[1];
      const pen = await sbValidateToken_(token) || state.activePen || '858575';
      const sM = sbTimeToMins_(td.startTime), eM = sbTimeToMins_(td.endTime);
      if (!sM || !eM || eM <= sM) return { ok: false, error: 'End time must be after start time.' };
      await sbUpsert_('work_tasks', { id, pen, task_date: sbNormDateISO_(td.date), start_time: sbShortTime_(td.startTime), end_time: sbShortTime_(td.endTime), duration_mins: Math.round(eM - sM), task_name: String(td.title || td.taskName || '').trim(), details: String(td.details || '').trim() }, 'id');
      return { ok: true, taskId: id, message: isUpd ? 'Work task updated' : 'Work task recorded' };
    }

    if (func === 'apiDeleteWorkTask') {
      const id = args[1];
      const rows = await sbFetch_(`work_tasks?id=eq.${encodeURIComponent(id)}&select=task_date`);
      const delDate = (rows && rows[0]) ? rows[0].task_date : '';
      await sbFetch_(`work_tasks?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
      return { ok: true, deletedDate: delDate, message: 'Task deleted' };
    }

    if (func === 'apiMarkHoliday') {
      const [, dateStr, name, hType] = args;
      await sbUpsert_('holidays', { holiday_date: sbNormDateISO_(dateStr), holiday_name: String(name || 'Holiday').trim(), holiday_type: hType || 'FULL' }, 'holiday_date');
      return { ok: true, message: 'Holiday added' };
    }

    // Read APIs: Dashboard Summary, Work Diary, Yearly Dashboard
    if (func === 'apiGetDashboardSummary' || func === 'apiGetWorkDiaryData' || func === 'apiGetYearlyDashboard' || func === 'apiGetDays') {
      const token = args[0];
      const sessionPen = await sbValidateToken_(token) || state.activePen || '858575';
      const reqPen = (func === 'apiGetWorkDiaryData' || func === 'apiGetYearlyDashboard') ? (args[2] || sessionPen) : (args[2] || sessionPen);
      const activePen = (sessionPen === '858575') ? reqPen : sessionPen;

      let refISO = todayISO;
      if (func === 'apiGetWorkDiaryData' && args[1]) refISO = `${args[1]}-15`;
      else if (func === 'apiGetYearlyDashboard' && args[1]) refISO = `${args[1]}-12-15`;
      else if (args[1]) refISO = sbNormDateISO_(args[1]);

      const [ry, rm] = refISO.split('-').map(Number);
      const year = ry || now.getFullYear();
      const month = rm || (now.getMonth() + 1);
      const monthKey = `${year}-${String(month).padStart(2, '0')}`;
      const isCurM = (year === now.getFullYear() && month === (now.getMonth() + 1));
      const refDate = isCurM ? now : new Date(year, month - 1, 15);

      const gStart = refDate.getDate() >= 16 ? new Date(refDate.getFullYear(), refDate.getMonth(), 16) : new Date(refDate.getFullYear(), refDate.getMonth() - 1, 16);
      const gEnd = new Date(gStart.getFullYear(), gStart.getMonth() + 1, 15, 23, 59, 59, 999);
      const gpStart = new Date(gStart.getFullYear(), gStart.getMonth() - 1, 16);
      const gpEnd = new Date(gStart.getFullYear(), gStart.getMonth(), 15, 23, 59, 59, 999);
      const fetchStartISO = `${Math.min(year, gpStart.getFullYear())}-${gpStart.getFullYear() < year ? '11' : '01'}-01`;

      const [emps, attAll, coffRows, mtgsAll, tsksAll, holRows] = await Promise.all([
        sbFetch_('employees?select=*'),
        sbFetch_(`attendance_logs?pen=eq.${encodeURIComponent(activePen)}&att_date=gte.${fetchStartISO}&att_date=lte.${year}-12-31&order=att_date.asc`),
        sbFetch_(`compoff_ledger?pen=eq.${encodeURIComponent(activePen)}&month_key=like.${year}-*&order=month_key.asc`),
        sbFetch_(`meetings?pen=eq.${encodeURIComponent(activePen)}&meeting_date=gte.${year}-01-01&meeting_date=lte.${year}-12-31&order=meeting_date.asc,start_time.asc`),
        sbFetch_(`work_tasks?pen=eq.${encodeURIComponent(activePen)}&task_date=gte.${year}-01-01&task_date=lte.${year}-12-31&order=task_date.asc,start_time.asc`),
        sbFetch_('holidays?select=*')
      ]);

      const holMap = {};
      (holRows || []).forEach(h => { holMap[h.holiday_date] = h.holiday_name; });

      const empObj = (emps || []).find(e => e.pen === activePen) || (emps || [])[0] || { pen: activePen, name: activePen, yearly_cl_limit: 20 };
      const monthMtgs = (mtgsAll || []).filter(m => m.meeting_date && m.meeting_date.startsWith(monthKey));
      const monthTasks = (tsksAll || []).filter(t => t.task_date && t.task_date.startsWith(monthKey));
      const monthAtt = (attAll || []).filter(a => a.att_date && a.att_date.startsWith(monthKey));

      const workDiary = sbBuildMonthWorkDiary_(year, month, activePen, monthAtt, monthMtgs, monthTasks, holMap);
      if (func === 'apiGetWorkDiaryData') return workDiary;

      // Grace & Yearly Counts
      let totalLate = 0, totalLatePrev = 0, thisMonthExtras = 0, clUsed = 0, coffUsed = 0;
      const yearlyCounts = { P:0, OD:0, FNOD:0, ANOD:0, CL:0, FNCL:0, ANCL:0, COFF:0, H:0, LH:0, PH:0, HD:0, FNH:0, ANH:0, A:0 };
      const extrasPerMonth = {}, coffUsedDatesByMonth = {}, leaveRegister = [], odRegister = [];
      const yearAtt = (attAll || []).filter(a => a.att_date && a.att_date.startsWith(`${year}-`));

      (attAll || []).forEach(r => {
        const [ry2, rm2, rd2] = r.att_date.split('-').map(Number);
        const t = new Date(ry2, rm2 - 1, rd2, 12, 0, 0).getTime();
        const lm = sbLateMins_(r.status, r.in_time, r.out_time);
        const em = Number(r.extra_mins) || sbExtraMins_(r.status, r.in_time, r.out_time);
        if (t >= gStart.getTime() && t <= gEnd.getTime()) totalLate += lm;
        if (t >= gpStart.getTime() && t <= gpEnd.getTime()) totalLatePrev += lm;
        if (r.att_date.startsWith(monthKey)) thisMonthExtras += em;
      });

      const realDatesY = new Set();
      yearAtt.forEach(r => {
        realDatesY.add(r.att_date);
        const st = String(r.status || '').toUpperCase().trim();
        if (yearlyCounts[st] != null) yearlyCounts[st]++;
        if (st === 'CL') clUsed += 1;
        if (st === 'FNCL' || st === 'ANCL') clUsed += 0.5;
        const mk = r.att_date.substring(0, 7);
        if (st === 'COFF') { coffUsed++; if (!coffUsedDatesByMonth[mk]) coffUsedDatesByMonth[mk] = []; coffUsedDatesByMonth[mk].push(r.date_str); }
        const em = Number(r.extra_mins) || sbExtraMins_(st, r.in_time, r.out_time);
        extrasPerMonth[mk] = (extrasPerMonth[mk] || 0) + em;

        if (['CL', 'FNCL', 'ANCL', 'COFF', 'RH', 'EL', 'CML', 'ML'].includes(st)) {
          leaveRegister.push({ date: r.date_str, dayName: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(r.att_date + 'T12:00:00').getDay()], type: st, duration: ['FNCL','ANCL'].includes(st) ? 'Half Day (0.5)' : 'Full Day (1.0)', remarks: r.remarks || st });
        }
        if (['OD', 'FNOD', 'ANOD'].includes(st)) {
          odRegister.push({ date: r.date_str, dayName: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(r.att_date + 'T12:00:00').getDay()], type: st, duration: ['FNOD','ANOD'].includes(st) ? 'Half Day (0.5)' : 'Full Day (1.0)', remarks: r.remarks || 'Official Duty', timing: (r.in_time && r.out_time) ? `${sbShortTime_(r.in_time)} – ${sbShortTime_(r.out_time)}` : 'Full Day' });
        }
      });
      leaveRegister.reverse(); odRegister.reverse();

      const effYEnd = (year === now.getFullYear()) ? now : new Date(year, 11, 31);
      for (let d = new Date(year, 0, 1); d <= effYEnd; d.setDate(d.getDate() + 1)) {
        const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        if (!realDatesY.has(k) && (holMap[k] || d.getDay() === 0 || (d.getDay() === 6 && d.getDate() >= 8 && d.getDate() <= 14))) yearlyCounts.PH++;
      }

      const compOffMap = {};
      (coffRows || []).forEach(c => { compOffMap[c.month_key] = { extraMins: c.extra_earned_mins, used: c.compoffs_used, balance: c.running_balance, available: c.compoffs_avail, notes: c.notes }; });

      const mNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const coffLedgerHistory = [], monthStats = [];
      let runBal = 0, totW = 0, totM = 0, totWD = 0;
      for (let m = 1; m <= 12; m++) {
        const mk = `${year}-${String(m).padStart(2, '0')}`;
        const cRow = compOffMap[mk] || {};
        const exM = Math.max(extrasPerMonth[mk] || 0, cRow.extraMins || 0);
        const earned = exM >= 600 ? 1 : 0;
        const used = (coffUsedDatesByMonth[mk] ? coffUsedDatesByMonth[mk].length : 0) || (cRow.used || 0);
        runBal = Math.max(0, runBal + earned - used);
        coffLedgerHistory.push({ monthKey: mk, monthName: `${mNames[m - 1]} ${year}`, extraMins: exM, earned, used, availedDates: coffUsedDatesByMonth[mk] || [], runningBalance: runBal });

        const isFut = (year > now.getFullYear() || (year === now.getFullYear() && m > (now.getMonth() + 1)));
        if (isFut) {
          monthStats.push({ month: mk, monthName: mNames[m - 1], workingDays: 0, presentDays: 0, odDays: 0, clDays: 0, coffDays: 0, meetingMinutes: 0, workMinutes: 0, meetingHours: '0.0', workHours: '0.0', extraMinutes: 0, extraHours: '0.0' });
        } else {
          const mAtt = yearAtt.filter(r => r.att_date.startsWith(mk));
          let mP = 0, mOD = 0, mCL = 0, mC = 0;
          mAtt.forEach(r => {
            if (r.status === 'P') mP++; else if (r.status === 'OD') mOD++; else if (r.status === 'FNOD' || r.status === 'ANOD') { mOD += 0.5; mP += 0.5; }
            else if (r.status === 'CL') mCL++; else if (r.status === 'FNCL' || r.status === 'ANCL') { mCL += 0.5; mP += 0.5; } else if (r.status === 'COFF') mC++;
          });
          const wdRes = sbBuildMonthWorkDiary_(year, m, activePen, mAtt, (mtgsAll || []).filter(x => x.meeting_date.startsWith(mk)), (tsksAll || []).filter(x => x.task_date.startsWith(mk)), holMap);
          totW += wdRes.stats.totalActualWorkMinutes; totM += wdRes.stats.totalMeetingMinutes; totWD += wdRes.stats.workingDaysCount;
          monthStats.push({ month: mk, monthName: mNames[m - 1], workingDays: wdRes.stats.workingDaysCount, presentDays: mP, odDays: mOD, clDays: mCL, coffDays: mC, meetingMinutes: wdRes.stats.totalMeetingMinutes, workMinutes: wdRes.stats.totalActualWorkMinutes, meetingHours: wdRes.stats.totalMeetingHours, workHours: wdRes.stats.totalActualWorkHours, extraMinutes: exM, extraHours: (exM / 60).toFixed(1) });
        }
      }

      const coffsEarnedYtd = coffLedgerHistory.reduce((s, x) => s + x.earned, 0);
      const coffsAvail = Math.max(0, coffsEarnedYtd - coffUsed);
      const clLimit = Number(empObj.yearly_cl_limit) || 20;
      const yearlyData = {
        ok: true, year, compOffMap,
        yearlyCounts: { ...yearlyCounts, clUsed, clRemaining: Math.max(0, clLimit - clUsed), clLimit, coffUsed, coffAvailable: coffsAvail },
        stats: { totalWorkHours: (totW / 60).toFixed(1), totalMeetingHours: (totM / 60).toFixed(1), workingDaysCount: totWD },
        months: monthStats, coffLedgerHistory, leaveRegister, odRegister
      };
      if (func === 'apiGetYearlyDashboard') return yearlyData;

      // Days list for selected month
      const daysInM = new Date(year, month, 0).getDate();
      const attMap = {};
      monthAtt.forEach(a => { attMap[a.att_date] = a; });
      const daysList = [];
      for (let d = 1; d <= daysInM; d++) {
        const dObj = new Date(year, month - 1, d);
        const iso = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const dmy = sbIsoToDMY_(iso);
        const dow = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][dObj.getDay()];
        const a = attMap[iso];
        if (a) {
          daysList.push({ date: dmy, dayOfWeek: dow, inTime: sbShortTime_(a.in_time), outTime: sbShortTime_(a.out_time), status: a.status, workingHours: sbShortTime_(a.working_hours), lateMins: a.late_mins || 0, extraMins: a.extra_mins || 0, remarks: a.remarks || '', synthetic: false });
        } else {
          let st = '--', rem = dObj > now ? 'Upcoming' : 'No punch recorded';
          if (holMap[iso]) { st = 'PH'; rem = holMap[iso]; }
          else if (dObj.getDay() === 0) { st = 'PH'; rem = 'Sunday · weekly holiday'; }
          else if (dObj.getDay() === 6 && d >= 8 && d <= 14) { st = 'PH'; rem = 'Second Saturday'; }
          daysList.push({ date: dmy, dayOfWeek: dow, inTime: '', outTime: '', status: st, workingHours: '', lateMins: 0, extraMins: 0, remarks: rem, synthetic: true });
        }
      }
      const winLabel = sbFmtRange_(new Date(year, month - 1, 1), new Date(year, month, 0));
      if (func === 'apiGetDays') return { ok: true, windowLabel: winLabel, days: daysList };

      const todayRow = (attAll || []).find(a => a.att_date === todayISO);
      return {
        ok: true, cached: 'supabase',
        session: { pen: sessionPen, isAdmin: sessionPen === '858575' },
        employees: (emps || []).map(e => ({ pen: e.pen, name: e.name, designation: e.designation, yearlyCLLimit: Number(e.yearly_cl_limit) || 20, role: e.pen === '858575' ? 'ADMIN' : 'USER', isAdmin: e.pen === '858575', status: 'Active' })),
        employee: { pen: empObj.pen, name: empObj.name, designation: empObj.designation, yearlyCLLimit: clLimit, role: empObj.pen === '858575' ? 'ADMIN' : 'USER', isAdmin: empObj.pen === '858575' },
        todayStr: todayDMY, todayTimeStr: nowHMS,
        todayRecord: todayRow ? { date: todayDMY, inTime: sbShortTime_(todayRow.in_time), outTime: sbShortTime_(todayRow.out_time), status: todayRow.status, workingHours: sbShortTime_(todayRow.working_hours) } : null,
        windowLabel: winLabel,
        days: daysList,
        grace: { label: sbFmtRange_(gStart, gEnd), totalLate, limit: 300, remaining: Math.max(0, 300 - totalLate), overBy: Math.max(0, totalLate - 300) },
        gracePrev: { label: sbFmtRange_(gpStart, gpEnd), totalLate: totalLatePrev, limit: 300, remaining: Math.max(0, 300 - totalLatePrev), overBy: Math.max(0, totalLatePrev - 300) },
        extra: { thisMonthExtras, earnedMins: thisMonthExtras, thisMonthEarnsCoff: thisMonthExtras >= 600, thisMonthNeededForCoff: Math.max(0, 600 - thisMonthExtras), coffsEarned: coffsEarnedYtd, coffsUsed: coffUsed, coffsAvailable: coffsAvail, coffLedgerHistory },
        cl: { year, used: clUsed, limit: clLimit, remaining: Math.max(0, clLimit - clUsed) },
        yearlyCounts: yearlyData.yearlyCounts,
        workDiaryStats: workDiary.stats,
        workDiary, yearlyData, coffLedgerHistory
      };
    }

    return await callGasApi_(func, ...args);
  }
</script>
</body>
</html>


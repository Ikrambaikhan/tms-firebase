import React from "react";
import { Link, useLocation } from "react-router-dom";

// Примеры SVG-иконок (можно заменить на любые другие)
const icons = {
  dashboard: (
    <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
    </svg>
  ),
  instructions: (
    <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <line x1="8" y1="8" x2="16" y2="8" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="8" y1="16" x2="16" y2="16" />
    </svg>
  ),
  parts: (
    <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  reminder: (
    <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M21 7v6a9 9 0 0 1-18 0V7" />
      <path d="M3 7V5a9 9 0 0 1 18 0v2" />
      <line x1="12" y1="19" x2="12" y2="23" />
    </svg>
  ),
  error: (
    <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12" y2="16" />
    </svg>
  ),
  shops: (
    <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M16 3v4M8 3v4" />
      <line x1="12" y1="11" x2="12" y2="17" />
    </svg>
  ),
  dispatching: (
    <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 3v4M8 3v4" />
      <line x1="12" y1="11" x2="12" y2="17" />
      <polyline points="2 7 12 13 22 7" />
    </svg>
  ),
};

const Sidebar = () => {
  const location = useLocation();

  return (
    <div style={styles.sidebar}>
      <ul style={styles.list}>
        <li style={styles.listItem}>
          <Link
            to="/"
            style={{
              ...styles.link,
              ...(location.pathname === "/" ? styles.activeLink : {}),
            }}
          >
            <span style={styles.icon}>{icons.dashboard}</span>
            Dashboard
          </Link>
        </li>
        <li style={styles.listItem}>
          <Link
            to="/instructions"
            style={{
              ...styles.link,
              ...(location.pathname === "/instructions" ? styles.activeLink : {}),
            }}
          >
            <span style={styles.icon}>{icons.instructions}</span>
            Instructions
          </Link>
        </li>
        <li style={styles.listItem}>
          <Link
            to="/parts-find"
            style={{
              ...styles.link,
              ...(location.pathname === "/parts-find" ? styles.activeLink : {}),
            }}
          >
            <span style={styles.icon}>{icons.parts}</span>
            Parts Find
          </Link>
        </li>
        <li style={styles.listItem}>
          <Link
            to="/reminder"
            style={{
              ...styles.link,
              ...(location.pathname === "/reminder" ? styles.activeLink : {}),
            }}
          >
            <span style={styles.icon}>{icons.reminder}</span>
            Reminder
          </Link>
        </li>
        <li style={styles.listItem}>
          <Link
            to="/error-check"
            style={{
              ...styles.link,
              ...(location.pathname === "/error-check" ? styles.activeLink : {}),
            }}
          >
            <span style={styles.icon}>{icons.error}</span>
            Проверка ошибок
          </Link>
        </li>
        <li style={styles.listItem}>
          <Link
            to="/shops"
            style={{
              ...styles.link,
              ...(location.pathname === "/shops" ? styles.activeLink : {}),
            }}
          >
            <span style={styles.icon}>{icons.shops}</span>
            Shops
          </Link>
        </li>
        <li style={styles.listItem}>
          <Link
            to="/dispatching"
            style={{
              ...styles.link,
              ...(location.pathname === "/dispatching" ? styles.activeLink : {}),
            }}
          >
            <span style={styles.icon}>{icons.dispatching}</span>
            Dispatching
          </Link>
        </li>
      </ul>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "260px",
    background: "linear-gradient(120deg, #232526 0%, #414345 100%)",
    color: "#f1f2f6",
    padding: "32px 0",
    height: "100vh",
    boxShadow: "2px 0 16px rgba(59,130,246,0.12)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    width: "100%",
  },
  listItem: {
    marginBottom: "18px",
    width: "100%",
  },
  link: {
    textDecoration: "none",
    color: "#f1f2f6",
    fontSize: "18px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "14px 32px",
    borderRadius: "12px",
    transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
    width: "100%",
    boxSizing: "border-box",
    letterSpacing: "0.5px",
  },
  icon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "28px",
    minHeight: "28px",
  },
  activeLink: {
    background: "linear-gradient(90deg, #6366f1 0%, #60a5fa 100%)",
    color: "#fff",
    boxShadow: "0 4px 16px rgba(59,130,246,0.18)",
  },
};

export default Sidebar;
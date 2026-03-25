import React from "react";

function Navbar() {
  const menu = [
    "Home",
    "Products",
    "Solutions",
    "Agriculture",
    "Crops",
    "Irrigation",
    "Weather",
    "Insights",
    "Contact"
  ];

  return (
    <div style={styles.navbar}>
      <h1 style={styles.logo}>🍎 ABHAY DALE</h1>

      <div style={styles.menu}>
        {menu.map((item, i) => (
          <span
            key={i}
            style={styles.navItem}
            onMouseEnter={(e) => (e.target.style.color = "#34d399")}
            onMouseLeave={(e) => (e.target.style.color = "white")}
          >
            {item}
          </span>
        ))}
      </div>

      <button
        style={styles.button}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        Login
      </button>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "linear-gradient(90deg, #022c22, #064e3b)",
    color: "white",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },

  logo: {
    fontWeight: "bold",
    fontSize: "22px",
    letterSpacing: "1px",
  },

  menu: {
    display: "flex",
    gap: "20px",
  },

  navItem: {
    cursor: "pointer",
    transition: "0.3s",
    fontSize: "15px",
  },

  button: {
    background: "linear-gradient(45deg, #10b981, #34d399)",
    border: "none",
    padding: "10px 20px",
    color: "white",
    borderRadius: "25px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    transition: "0.3s",
  },
};

export default Navbar;
import React from "react";

function Hero() {
  return (
    <div style={styles.hero}>
      
      {/* LEFT CONTENT */}
      <div style={styles.left}>
        <h1 style={styles.title}>
          🌾 Smart Agriculture for <span style={styles.highlight}>Future Farming</span>
        </h1>

        <p style={styles.text}>
          Empowering farmers with AI, IoT, and modern technology to increase productivity,
          reduce cost, and achieve sustainable farming.
        </p>

        <div style={styles.buttonGroup}>
          <button style={styles.primaryBtn}>🚀 Explore Now</button>
          <button style={styles.secondaryBtn}>📞 Contact Us</button>
        </div>
      </div>

      {/* RIGHT IMAGES */}
      <div style={styles.right}>
        <img
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854"
          style={styles.imgMain}
        />
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
          style={styles.imgSmall}
        />
      </div>
    </div>
  );
}

const styles = {
  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "60px",
    background: "linear-gradient(135deg, #022c22, #064e3b)",
    color: "white",
    flexWrap: "wrap",
  },

  left: {
    maxWidth: "500px",
  },

  title: {
    fontSize: "42px",
    marginBottom: "20px",
    lineHeight: "1.3",
  },

  highlight: {
    color: "#34d399",
  },

  text: {
    fontSize: "18px",
    marginBottom: "25px",
    color: "#d1fae5",
  },

  buttonGroup: {
    display: "flex",
    gap: "15px",
  },

  primaryBtn: {
    padding: "12px 20px",
    background: "#10b981",
    border: "none",
    borderRadius: "25px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  },

  secondaryBtn: {
    padding: "12px 20px",
    background: "transparent",
    border: "2px solid #34d399",
    borderRadius: "25px",
    color: "#34d399",
    fontWeight: "bold",
    cursor: "pointer",
  },

  right: {
    position: "relative",
    marginTop: "30px",
  },

  imgMain: {
    width: "320px",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
  },

  imgSmall: {
    width: "200px",
    borderRadius: "20px",
    position: "absolute",
    bottom: "-30px",
    right: "-40px",
    border: "4px solid white",
    boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
  },
};

export default Hero;
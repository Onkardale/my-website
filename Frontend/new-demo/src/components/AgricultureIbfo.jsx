import React from "react";

function AgricultureInfo() {
  return (
    <div style={styles.box}>
      <h2>🌾 Modern Agriculture</h2>
      <p>Using AI, IoT in farming</p>

      <h2>🚜 Smart Farming</h2>
      <p>Better yield with technology</p>

      <h2>🌍 Sustainability</h2>
      <p>Eco-friendly farming</p>
    </div>
  );
}

const styles = {
  box: {
    padding: "40px",
    background: "#d1fae5",
  },
};

export default AgricultureInfo;
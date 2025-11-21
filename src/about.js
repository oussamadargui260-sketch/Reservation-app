import React from "react";

export default function About() {
  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "flex-end", // Text on the right
      padding: "0 5%", // Reduced padding to avoid line issues
      boxSizing: "border-box",
    },

    textContainer: {
      width: "50%", // Text takes half the width on the right
      padding: "50px",
      backgroundColor: "rgba(255, 255, 255, 0.9)", // Semi-transparent background for readability
      borderRadius: "15px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
      marginLeft: "auto", // Push to the right
    },

    title: {
      fontSize: "48px",
      fontWeight: "900",
      textAlign: "center",
      marginBottom: "20px",
      color: "#2c3e50",
      textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
    },

    subtitle: {
      fontSize: "20px",
      textAlign: "center",
      maxWidth: "750px",
      margin: "0 auto 40px auto",
      color: "#7f8c8d",
      lineHeight: "1.8",
      fontStyle: "italic",
    },

    text: {
      fontSize: "20px",
      lineHeight: "1.8",
      color: "#34495e",
      textAlign: "center",
      maxWidth: "850px",
      margin: "0 auto 50px auto",
      padding: "20px",
      backgroundColor: "transparent", // Removed background since textContainer has it
      borderRadius: "15px",
      boxShadow: "none", // Removed shadow since textContainer has it
    },

    footerTitle: {
      fontSize: "32px",
      fontWeight: "700",
      marginBottom: "20px",
      textAlign: "center",
      color: "#2c3e50",
    },

    list: {
      fontSize: "20px",
      lineHeight: "2.2",
      color: "#34495e",
      maxWidth: "650px",
      margin: "0 auto",
      padding: "20px",
      backgroundColor: "transparent", // Removed background since textContainer has it
      borderRadius: "15px",
      boxShadow: "none", // Removed shadow since textContainer has it
      listStyleType: "none",
    },
  };

  return (
    <>
      <style>
        {`
          @keyframes bgAnimate {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <div style={styles.container}>
        <div style={styles.textContainer}>
          <h1 style={styles.title}>About CASA FOOD</h1>

          <p style={styles.subtitle}>
            Welcome to <strong>CASA FOOD</strong> — a modern restaurant serving fresh, delicious meals.
          </p>

          <p style={styles.text}>
            Amazing food, cozy environment, and unforgettable experiences.
          </p>

          <h2 style={styles.footerTitle}>Why Choose Us?</h2>

          <ul style={styles.list}>
            <li>✔ Fresh & high-quality ingredients</li>
            <li>✔ Cozy and modern atmosphere</li>
            <li>✔ Creative menu ideas</li>
            <li>✔ Fast & friendly service</li>
          </ul>
        </div>
      </div>
    </>
  );
}

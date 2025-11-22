import React from "react";

export default function About() {
  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage:
        "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px 5%",
      backgroundAttachment: "fixed",
    },

    textContainer: {
      width: "70%",
      maxWidth: "900px",
      padding: "40px",
      background: "rgba(255,255,255,0.1)",
      borderRadius: "20px",
      backdropFilter: "blur(8px)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
      color: "white",
      textAlign: "center",
    },

    title: {
      fontSize: "48px",
      fontWeight: "900",
      marginBottom: "25px",
      color: "#ffffff",
      textShadow: "0 0 10px rgba(255,255,255,0.3)",
    },

    subtitle: {
      fontSize: "22px",
      lineHeight: "1.7",
      marginBottom: "35px",
      color: "#f1f1f1",
      fontStyle: "italic",
    },

    text: {
      fontSize: "20px",
      lineHeight: "1.8",
      marginBottom: "40px",
      color: "#e6e6e6",
      padding: "5px 20px",
    },

    footerTitle: {
      fontSize: "32px",
      fontWeight: "700",
      marginBottom: "20px",
      color: "#ffffff",
      textShadow: "0 0 10px rgba(255,255,255,0.3)",
    },

    list: {
      fontSize: "20px",
      lineHeight: "2.2",
      color: "#f5f5f5",
      listStyleType: "none",
      padding: 0,
    },

    extraBlock: {
      marginTop: "50px",
      padding: "25px",
      background: "rgba(255,255,255,0.08)",
      borderRadius: "15px",
      backdropFilter: "blur(6px)",
      boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
      color: "white",
    },

    extraTitle: {
      fontSize: "30px",
      fontWeight: "700",
      marginBottom: "20px",
    },

    extraText: {
      fontSize: "20px",
      lineHeight: "1.8",
      color: "#e6e6e6",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.textContainer}>
        <h1 style={styles.title}>About CASA FOOD</h1>

        <p style={styles.subtitle}>
          CASA FOOD is a modern Casablanca restaurant offering a mix of Moroccan
          traditional dishes and international favorites — served with passion.
        </p>

        <p style={styles.text}>
          Located in the heart of **Casablanca**, CASA FOOD brings an elevated
          dining experience with fresh ingredients, cozy ambiance, and a flavorful menu inspired
          by Moroccan culture and world cuisine.
        </p>

        <h2 style={styles.footerTitle}>Why Choose Us?</h2>

        <ul style={styles.list}>
          <li>✔ Premium quality ingredients</li>
          <li>✔ Professional Chefs</li>
          <li>✔ Authentic Moroccan dishes</li>
          <li>✔ Fast service & friendly staff</li>
          <li>✔ Modern Casablanca vibes</li>
        </ul>

        {/* Extra info block */}
        <div style={styles.extraBlock}>
          <h2 style={styles.extraTitle}>Our Casablanca Signature</h2>
          <p style={styles.extraText}>
            We bring the flavors of **Casablanca** to your plate — from Harira,
            Rfissa, Pastilla, and Tanjia to international plates like Steak,
            Grilled Chicken, Seafood Mix, Pasta, and Pizza.  
            <br />
            Every dish is carefully crafted to offer taste, style, and Moroccan soul.
          </p>
        </div>
      </div>
    </div>
  );
}

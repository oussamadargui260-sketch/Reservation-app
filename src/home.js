import { useNavigate } from "react-router-dom";
import React from "react";

export default function Home() {
  const navigate = useNavigate();

  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage: "url('https://images.unsplash.com/photo-1552566626-52f8b828add9')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 5%",
      boxSizing: "border-box",
    },

    textContainer: {
      width: "55%",
      padding: "55px",
      backgroundColor: "rgba(255, 255, 255, 0.85)",
      borderRadius: "20px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
      margin: "auto",
      textAlign: "center",
      animation: "fadeIn 1.4s ease forwards",
      opacity: 0,
    },

    title: {
      fontSize: "52px",
      fontWeight: "900",
      textAlign: "center",
      marginBottom: "20px",
      color: "#000",
    },

    subtitle: {
      fontSize: "22px",
      textAlign: "center",
      maxWidth: "600px",
      margin: "0 auto 30px auto",
      color: "#555",
      lineHeight: "1.7",
      fontStyle: "italic",
    },

    btn: {
      padding: "15px 40px",
      background: "#ff8500", // 🔥 NEW BUTTON COLOR
      color: "white",
      fontSize: "20px",
      border: "none",
      borderRadius: "14px",
      cursor: "pointer",
      fontWeight: "700",
      marginTop: "20px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
      transition: "0.3s ease",
    },
  };

  return (
    <>
      <style>
        {`
          body, html {
            padding: 0;
            margin: 0;
          }

          @keyframes bgAnimate {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); opacity: 1; }
          }

          /* 🔥 BUTTON HOVER */
          .homeBtn:hover {
            transform: scale(1.07);
            background: #e67300;
            box-shadow: 0 6px 25px rgba(0,0,0,0.35);
          }
        `}
      </style>

      <div style={styles.container}>
        <div style={styles.textContainer}>
          <h1 style={styles.title}>Welcome to CASA FOOD</h1>

          <p style={styles.subtitle}>
            Taste the best dishes in Morocco — fresh, delicious, and made with love.
          </p>

          <button
            style={styles.btn}
            className="homeBtn"
            onClick={() => navigate("/menu")}
          >
            Explore Menu 🍽️
          </button>
        </div>
      </div>
    </>
  );
}

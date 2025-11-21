import { NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <>
      <style>
        {`
       
        @keyframes pulseLogo {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }

        .logo {
          font-size: 32px;
          font-weight: 800;
          color: #000; /* Changed to black for light background */
          animation: pulseLogo 3s infinite ease-in-out;
          cursor: pointer;
        }

        .nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 45px;
          background: rgba(255, 255, 255, 0.9); /* Changed to light white */
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.2); /* Changed to black for contrast */
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .nav-links {
          display: flex;
          gap: 40px;
          list-style: none;
        }

        .link {
          text-decoration: none;
          color: #000; /* Changed to black */
          font-size: 20px;
          position: relative;
          padding: 5px 0;
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .link:hover {
          color: #ff8a00; /* Changed to orange to match theme */
          transform: translateY(-2px);
        }

        .link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -4px;
          height: 3px;
          width: 0%;
          background: #ff8a00; /* Changed to orange */
          transition: width 0.3s ease;
        }

        .link:hover::after {
          width: 100%;
        }

        .active-link {
          color: #ff8a00 !important; /* Changed to orange */
          transform: scale(1.2);
        }
        `}
      </style>

      <nav className="nav">
        <div className="logo">🍽️ CASA FOOD</div> 

        <ul className="nav-links">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "link active-link" : "link"
              }
              end
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/menu"
              className={({ isActive }) =>
                isActive ? "link active-link" : "link"
              }
            >
              Menu
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "link active-link" : "link"
              }
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "link active-link" : "link"
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}

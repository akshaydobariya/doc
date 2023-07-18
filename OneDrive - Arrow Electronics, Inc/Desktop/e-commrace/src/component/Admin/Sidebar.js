import React, { useState, useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const Sidebar = () => {
  const [showLinks, setShowLinks] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const toggleLinks = () => {
    setShowLinks(!showLinks);
  };

  const closeMenu = () => {
    if (isMobile) {
      setShowLinks(false);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 700);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div>
      <style>
        {`
          body {
            margin: 0;
            font-family: "Lato", sans-serif;
          }

          .sidebar {
            margin: 0;
            padding: 0;
            width: 200px;
            background-color: #f1f1f1;
            position: fixed;
            height: 100%;
            overflow: auto;
          }

          .sidebar a {
            display: block;
            color: black;
            padding: 16px;
            text-decoration: none;
          }

          .sidebar a.active {
            background-color: black;
            color: white;
          }

          .sidebar a:hover:not(.active) {
            background-color: #555;
            color: white;
          }

          div.content {
            margin-left: ${isMobile ? "0" : "200px"};
            padding: 1px 16px;
            height: 1000px;
          }

          .header {
            display: flex;
            align-items: center;
            justify-content: ${isMobile ? "flex-end" : "space-between"};
            padding: 16px;
          }

          .header-text {
            margin-left: 16px;
            font-weight: bold;
          }

          .toggle-button {
            display: ${isMobile ? "flex" : "none"};
            align-items: center;
            background: none;
            border: none;
            cursor: pointer;
          }
          .header-text{
            display:none;
          }
          .toggle-button-icon {
            margin-right: 8px;
          }

          @media screen and (max-width: 700px) {
            .sidebar {
              width: 100%;
              height: auto;
              position: relative;
              overflow: hidden;
            }
            .sidebar a {
              width: 100%;
              text-align: center;
              display: ${showLinks ? "block" : "none"};
            }
            .sidebar a.active {
              background-color: black;
              color: white;
            }
            div.content {
              margin-left: 0;
              margin-top: 16px;
            }
          }
        `}
      </style>
      <div className="sidebar">
        <div className="header">
          {isMobile && (
            <button className="toggle-button" onClick={toggleLinks}>
              <FontAwesomeIcon icon={faBars} className="toggle-button-icon" />
            </button>
          )}
          <span className="header-text">Admin Menu</span>
        </div>
        {(showLinks || !isMobile) && (
          <>
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
            <Link to="addadmin" onClick={closeMenu}>
              Add Admin
            </Link>
            <Link to="addproduct" onClick={closeMenu}>
              Add Product
            </Link>
            <Link to="deleteProduct" onClick={closeMenu}>
              Delete Product
            </Link>
          </>
        )}
      </div>
      <Outlet />
      <div className="content"></div>
    </div>
  );
};

export default Sidebar;

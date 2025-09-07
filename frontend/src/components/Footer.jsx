import React from "react";
import { Box, Typography } from "@mui/material";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerContent">
        <div className="footerColumn">
          <div className="footerTitle">AutoHub</div>
          <div className="socialIcons">
          </div>
        </div>
        <div className="footerColumn">
          <div className="footerTitle">About</div>
          <div>About Us</div>
          <div>Contact Us</div>
          <div>Advertise</div>
        </div>
        <div className="footerColumn">
          <div className="footerTitle">Subscribe</div>
          <input type="email" placeholder="Enter email" className="input" />
          <button className="button">Submit</button>
        </div>
      </div>
      <div className="copyright">
        &copy; {new Date().getFullYear()} AutoHub. All rights reserved.
      </div>
    </footer>
  );
}

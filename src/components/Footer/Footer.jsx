import React from "react";
import "./Footer.css";
import youtube_icon from "../../assets/youtube_icon.png";
import twitter_icon from "../../assets/twitter_icon.png";
import instagram_icon from "../../assets/instagram_icon.png";
import facebook_icon from "../../assets/facebook_icon.png";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-icons">
        <img
          src={youtube_icon}
          alt="youtube_icon" 
          className="youtube"
          onClick={() =>
            window.open(`https://www.youtube.com/`, "_blank") 
          }
        />
        <img src={twitter_icon} alt="twitter_icon" className="twitter" onClick={() =>
            window.open(`https://www.x.com/`, "_blank") 
          } />
        <img src={instagram_icon} alt="instagram_icon" className="instagram" onClick={() =>
            window.open(`https://www.instagram.com/`, "_blank") 
          } />
        <img src={facebook_icon} alt="facebook_icon" className="facebook" onClick={() =>
            window.open(`https://www.facebook.com/`, "_blank") 
          } />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className="copyright-text">© 1997-2026 Netflix, Inc.</p>
    </div>
  );
};

export default Footer;

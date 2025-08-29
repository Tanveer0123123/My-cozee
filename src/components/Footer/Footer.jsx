// import React from "react";
// import "./Footer.css";
// import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
// import { FaAngleRight } from "react-icons/fa6";
// import { IoIosArrowDown } from "react-icons/io";

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <div className="footer-top">

//         <div className="footer-col">
//           <h2 className="footer-logo">
//             <img src="logo_mycozi.png" alt="" />
//           </h2>
//           <p>
//             Xyz Abcd, 2549, New <br />
//             Delhi, Alka Vihar, Noida <br />
//             - 201305 <br />
//             555555 <br />
//             feedback@mycozee.in
//           </p>
//           <button className="contact-btn">Contact us <FaAngleRight /></button>
//           <div className="social-icons">
//             <a href="#"><FaLinkedinIn /></a>
//             <a href="#"><FaFacebookF /></a>
//             <a href="#"><FaInstagram /></a>
//             <a href="#"><FaYoutube /></a>
//           </div>
//         </div>

        
//         <div className="footer-col">
//           <h3>About</h3>
//           <ul>
//             <li>Company</li>
//             <li>Terms & Conditions</li>
//             <li>Privacy Policy</li>
//             <li>Refund & Cancel</li>
//             <li>Careers</li>
//             <li>Blogs</li>
//           </ul>
//         </div>

        
//         <div className="footer-col">
//           <h3>Flatmates</h3>
//           <ul>
//             <li>Flatmates in Delhi</li>
//             <li>Flatmates in Noida</li>
//             <li>Flatmates in Gurugram</li>
//             <li>Flatmates in Bangalore</li>
//             <li>Flatmates in Pune</li>
//             <li>Flatmates in Hyderabad</li>
//           </ul>
//         </div>

        
//         <div className="footer-col">
//           <h3>PGs</h3>
//           <ul>
//             <li>PG in Delhi</li>
//             <li>PG in Noida</li>
//             <li>PG in Gurugram</li>
//             <li>PG in Pune</li>
//             <li>PG in Hyderabad</li>
//             <li>PG in Bangalore</li>
//           </ul>
//         </div>

        
//         <div className="footer-col">
//           <h3>Our Services</h3>
//           <ul>
//             <li>Rental Agreements</li>
//             <li>Tenant verification</li>
//             <li>Buy Furniture</li>
//             <li>Rent Receipt</li>
//             <li>Manage your property</li>
//           </ul>
//         </div>
//       </div>

//       <hr />

//       <div className="footer-bottom">
//         <p>Designed by <b>Tryidol Technologies</b></p>
//         <button className="useful-btn">Useful Links <IoIosArrowDown /></button>
//         <p>© 2024 My Cozee.in All Rights Reserved</p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;






import React, { useState } from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa6";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import CitySection from './../CitySection/CitySection';

const Footer = () => {
  const [open, setOpen] = useState(false);

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <h2 className="footer-logo">
            <img src="logo_mycozi.png" alt="" />
          </h2>
          <p>
            Xyz Abcd, 2549, New <br />
            Delhi, Alka Vihar, Noida <br />
            - 201305 <br />
            555555 <br />
            feedback@mycozee.in
          </p>
          <button className="contact-btn">
            Contact us <FaAngleRight />
          </button>
          <div className="social-icons">
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>

        <div className="footer-col">
          <h3>About</h3>
          <ul>
            <li>Company</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Refund & Cancel</li>
            <li>Careers</li>
            <li>Blogs</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Flatmates</h3>
          <ul>
            <li>Flatmates in Delhi</li>
            <li>Flatmates in Noida</li>
            <li>Flatmates in Gurugram</li>
            <li>Flatmates in Bangalore</li>
            <li>Flatmates in Pune</li>
            <li>Flatmates in Hyderabad</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>PGs</h3>
          <ul>
            <li>PG in Delhi</li>
            <li>PG in Noida</li>
            <li>PG in Gurugram</li>
            <li>PG in Pune</li>
            <li>PG in Hyderabad</li>
            <li>PG in Bangalore</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Our Services</h3>
          <ul>
            <li>Rental Agreements</li>
            <li>Tenant verification</li>
            <li>Buy Furniture</li>
            <li>Rent Receipt</li>
            <li>Manage your property</li>
          </ul>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <p>
          Designed by <b>Tryidol Technologies</b>
        </p>
        <button
          className="useful-btn"
          onClick={() => setOpen((prev) => !prev)}
        >
          Useful Links {open ? <IoIosArrowUp /> : <IoIosArrowDown />}
        </button>
        <p>© 2024 My Cozee.in All Rights Reserved</p>
      </div>
        {open && (
        <div className="useful-links">
          <CitySection/>
        </div>
      )}
    </footer>
  );
};

export default Footer;

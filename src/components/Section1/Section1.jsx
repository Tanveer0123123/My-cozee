
import React, { useState } from "react";
import "./Section1.css";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineMessage } from "react-icons/md";
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";

const Section1 = () => {
  const data = [
    {
      id: 1,
      username: "Tanveer",
      verified: true,
      distance: "1.2km from your search",
      price: "₹ 18,000 ",
      location: "Connaught Place, New Delhi",
      desc: "PG for",
      desc1: " Any",
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
        "https://media.istockphoto.com/id/1061316090/photo/double-bed-in-hotel.jpg?s=612x612&w=0&k=20&c=AAI1ZY7yKh1YQdQgKdhpQTV4Js43Dh8TvqEecNgY74A=",
      ],
    },
    {
      id: 2,
      username: "Kunal Kushwaha",
      verified: true,
      distance: "1.2km from your search",
      price: "₹ 15,000 ",
      location: "Connaught Place, New Delhi",
      desc: "Looking for",
      desc1: "roommate",
      images: [
        "https://media.istockphoto.com/id/1061316090/photo/double-bed-in-hotel.jpg?s=612x612&w=0&k=20&c=AAI1ZY7yKh1YQdQgKdhpQTV4Js43Dh8TvqEecNgY74A=",
        "https://images.unsplash.com/photo-1600585152220-90363fe7e115",
      ],
    },
    {
      id: 3,
      username: "Ramesh",
      verified: true,
      distance: "1.4km from your search",
      price: "₹ 17,000 ",
      location: "Connaught Place, New Delhi",
      desc: "PG for",
      desc1: " Any",
      images: [
        "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?cs=srgb&dl=pexels-pixabay-164595.jpg&fm=jpg",
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWwlMjBiZWRyb29tfGVufDB8fDB8fHww",
      ],
    },
    {
      id: 4,
      username: "Naresh",
      verified: true,
      distance: "1.3km from your search",
      price: "₹ 14,000 ",
      location: "Connaught Place, New Delhi",
      desc: "PG for",
      desc1: " Any",
      images: [
        "https://www.shutterstock.com/image-photo/white-towel-on-bed-luxury-260nw-2498886485.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScfpfzW0-nTTHmq2s0AkytOXw6pzUCmJW-MQ&s",
      ],
    },
    {
      id: 5,
      username: "Rajesh",
      verified: true,
      distance: "1.5km from your search",
      price: "₹ 20,000 ",
      location: "Connaught Place, New Delhi",
      desc: "PG for",
      desc1: " Any",
      images: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScfpfzW0-nTTHmq2s0AkytOXw6pzUCmJW-MQ&s",
        "https://media.cntraveler.com/photos/53dabff3dcd5888e145ca051/16:9/w_1280,c_limit/eccleston-square-hotel-london-england-2-113144.jpg",
      ],
    },
    {
      id: 6,
      username: "Nishant",
      verified: true,
      distance: "1.1km from your search",
      price: "₹ 13,000 ",
      location: "Connaught Place, New Delhi",
      desc: "PG for",
      desc1: " Any",
      images: [
        "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90ZWwlMjBiZWRyb29tfGVufDB8fDB8fHww",
        "https://media.cntraveler.com/photos/53dabff3dcd5888e145ca051/16:9/w_1280,c_limit/eccleston-square-hotel-london-england-2-113144.jpg",
      ],
    },
  ];

  return (
    <div className="section1" id="section1">
      <div className="cards-grid">
        {data.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>

      <div className="hr">
        <hr />
      </div>

      <div className="view-more">
        <button>View More <FaAngleRight /></button>
      </div>
    </div>
  );
};

const Card = ({ item }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? item.images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === item.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="card">
      <div className="card-header">
        <img src="profile_img.png" alt="profile" className="profile-img" />
        <div className="user-info">
          <h4>
            {item.username}
            {item.verified && (
              <img
                src="verified-check.png"
                alt="verified"
                className="verified-img"
              />
            )}
          </h4>
          <p>{item.distance}</p>
        </div>
      </div>

      <div className="card-image">
        <img src={item.images[currentIndex]} alt="room" />
        {/* <img src="left-arrow.png" alt=""   className="nav-icon left" onClick={prevImage} />
        <img src="right-arrow.png" alt=""  className="nav-icon right" onClick={nextImage}/> */}
        <FaAngleLeft className="nav-icon left" onClick={prevImage} />
        <FaAngleRight className="nav-icon right" onClick={nextImage} />
      </div>

      <div className="card-body">
        <h3>
          {item.price} <span>/mo</span>
        </h3>
        <p className="location">{item.location}</p>
        <p className="desc">
          {item.desc} <span>{item.desc1}</span>
        </p>
      </div>

      <div className="card-actions">
        <button className="call-btn">
          <IoCallOutline /> Call
        </button>
        <button className="msg-btn">
          <MdOutlineMessage /> Message
        </button>
      </div>
    </div>
  );
};

export default Section1;

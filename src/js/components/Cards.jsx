import React from "react";

const Card = ({ title, text, buttonText, imageUrl }) => {
  return (
    <div className="col-12 col-md-6 col-lg-3 mb-4">
      <div className="card h-100 text-center">
        <img src={imageUrl} className="card-img-top" alt="Card" />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{text}</p>
        </div>
        <div className="card-footer bg-white">
          <a href="#" className="btn btn-primary">
            {buttonText}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card;
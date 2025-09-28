import React from "react";
import Feature from "./Feature";

const Card = ({ card }) => {
  console.log(card);
  const {title, price, features} = card
  return (
    <div className="md:card bg-base-100 shadow-sm">
      <div className="card-body">
        {
            card.popular? <span className="badge badge-xs badge-warning">Most Popular</span>:""
        }
        <div className="flex justify-between">
          <h2 className="text-3xl font-bold">{title}</h2>
          <span className="text-xl">{price}/mo</span>
        </div>
        <ul className="mt-6 flex flex-col  gap-2 text-xs">
            {
                 features.map(item => <Feature item={item}></Feature>)
            } 
        </ul>
        <div className="mt-6">
          <button className="btn btn-primary btn-block">Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default Card;

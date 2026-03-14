import axios from "axios";
import React, { use, useEffect, useState } from "react";
import { useParams } from "react-router";
import { useCart } from "react-use-cart";
import { toast, ToastContainer } from "react-toastify";
import { products } from "../JS/data";


const Productdetail = () => {
  const notify = () => toast("Wow so easy!");
  const { addItem } = useCart();
  const { id } = useParams();
  const [count, setCount] = useState(0);
  const [price, setPrice] = useState(0);



  const product = products.find((item) => item.id === Number(id));

  const increment = () => {
    setCount((old) => Math.round(old + 1));
    setPrice((old) => old + product.price);
  };

  const decrement = () => {
    if (count > 0) {
      setCount((next) => Math.round(next - 1));
      setPrice((next) => next - product.price);
    }
  };

  return (
    <>
      <div className="container">
        <div className="details-div">
          <div className="image-detail">
            <img src={product.image} alt="" />
          </div>
          <div className="sag-detail">
            <div className="text-detail">
              <h1>{product.title}</h1>
            </div>
           <div className="price-detail">
              <h4>{Math.round(price)}$</h4>
            </div>
            <div className="people-detail">
            
              <p>
                This product has been added to{" "}
                <b>{product.discount} people's </b> carts.
              </p>
            </div>
            <div className="art-azal">
              <div className="button">
                <button id="minus-button" onClick={decrement}>
                  -
                </button>
                <p id="count">{count}</p>
                <button id="plus-button" onClick={increment}>
                  +
                </button>
              </div>
              <div className="addcart">
                <button
                  onClick={() => {
                    (addItem(product), notify());
                  }}
                >
                 <h6>ADD TO CART</h6> 
                </button>
                <ToastContainer
                  position="bottom-right"
                  autoClose={5000}
                  hideProgressBar={false}
                  newestOnTop={false}
                  closeOnClick={false}
                  rtl={false}
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover
                  theme="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Productdetail;

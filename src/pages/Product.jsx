// Product.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "react-use-cart";

// Məhsullar burada daxildir
const products = [
  {
    id: 1,
    title: "Fresh Broccoli",
    category: "vegetables",
    price: 1.99,
    oldPrice: 2.49,
    rating: 4.6,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW3-DfS2ItnjthSFM_pQvq9Y5UBSlblTgVhQ&s",
  },
  {
    id: 2,
    title: "Organic Apples",
    category: "fruits",
    price: 3.49,
    oldPrice: 4.19,
    rating: 4.8,
    image: "https://www.orgpick.com/cdn/shop/articles/Apple_1024x1024.jpg?v=1547124407",
  },
  {
    id: 3,
    title: "Carrots Pack",
    category: "vegetables",
    price: 1.29,
    oldPrice: 1.79,
    rating: 4.4,
    image: "https://www.trustbasket.com/cdn/shop/articles/Carrot.jpg?v=1688378789",
  },
  {
    id: 4,
    title: "White Bread",
    category: "bakery",
    price: 1.49,
    oldPrice: 1.99,
    rating: 4.3,
    image: "https://www.allrecipes.com/thmb/3Bhpg3W6sjCn0VTQ_yXLUyHr-3k=/0x512/filters:no_upscale():max_bytes(150000):strip_icc()/6788-amish-white-bread-DDMFS-4x3-6faa1e552bdb4f6eabdd7791e59b3c84.jpg",
  },
  {
    id: 5,
    title: "Croissant Butter",
    category: "bakery",
    price: 2.29,
    oldPrice: 2.99,
    rating: 4.7,
    image: "https://fazerpro.fazer.com/globalassets/fb_voicroissant_60x90g_720x720_web.png",
  },
  {
    id: 6,
    title: "Chocolate Muffin",
    category: "bakery",
    price: 1.99,
    oldPrice: 2.59,
    rating: 4.5,
    image: "https://pekis.net/sites/default/files/styles/social_share_1200x628/public/2025-04/cokoladni-muffini.jpg?itok=gd_dex9Q",
  },
  {
    id: 7,
    title: "Mandarin",
    category: "fruits",
    price: 2.99,
    oldPrice: 3.49,
    rating: 4.5,
    image: "https://saglamyasha.az/wp-content/uploads/2025/02/Mandarin.jpg",
  },
];

const Product = () => {
  const { addItem } = useCart();
  const [filteredData, setFilteredData] = useState("all");

  const categories = [
    { label: "All", value: "all" },
    { label: "Vegetables", value: "vegetables" },
    { label: "Fruits", value: "fruits" },
    { label: "Bakery", value: "bakery" },
  ];

  const filteredProducts =
    filteredData === "all"
      ? products
      : products.filter((item) => item.category === filteredData);

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="shop">
        {/* Sidebar categories */}
        <div className="sidebar">
          {categories.map((category) => (
            <button
              key={category.value}
              className={`category-button ${
                filteredData === category.value ? "active" : ""
              }`}
              onClick={() => setFilteredData(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Product cards */}
        <div className="container">
          <div className="row">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <div className="col-12 col-md-4" key={item.id}>
                  <div className="card m-3">
                    <img
                      src={item.image}
                      className="card-img-top"
                      alt={item.title}
                    />
                    <div className="card-body">
                      <div className="rating">
                        <i className="fa-solid fa-star"></i>
                        <p>({item.rating})</p>
                      </div>

                      <h5 className="card-title">{item.title}</h5>
                      <div className="price">
                        <h6 className="card-text">{item.price}$</h6>
                        <p>
                          <h6><del>{item.oldPrice}$</del></h6>
                        </p>
                      </div>

                      <NavLink to={`/product/${item.id}`} className="btn">
                        VIEW DETAILS
                      </NavLink>
                      <button
                        className="addtocart"
                        onClick={() => addItem(item)}
                      >
                        <h6>ADD TO CART</h6>
                        
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No products found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
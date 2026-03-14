import React from 'react'
import Product from './Product'
import { products } from '../JS/data'

const Home = () => {
  return (
    <div>
        <div className="background">
            <img src="https://klbtheme.com/supgor/wp-content/uploads/2025/12/slider-01.webp" alt="" />
            <h6>Special discount for a limited number , <br />hurry and don't miss out.</h6>
            <h1>Curated Marketplace <br /> collections built for qualitiy <br /> everyday living.</h1>
            <h5>Carefully curated products from trusted sellers, designed to deliver quality , <br />value, and a seamless shopping experience for everyday needs.</h5>
          <a href="#" className="btn btn-primary">Shop Now</a>
          <h4>$24.99</h4>



        </div>

        <Product data={products} />
    </div>
  )
}

export default Home
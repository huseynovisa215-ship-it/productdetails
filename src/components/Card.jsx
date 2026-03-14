// import React, { useEffect, useState } from 'react'
// import SingleCard from './SingleCard';

// const categories = ["Bakery", "Snacks", "Meat & Seafood", "Fruits & Vegetables"]

// const Card = () => {
//     const [cards, setCards] = useState([]);
//     const [selectedCategory, setselectedCategory] = useState(" ");

//     useEffect(() => {
//         fetch('https://mocki.io/v1/9a23037b-9552-4ef9-88bf-031da4993d72')
//             .then(res => res.json())
//             .then(data => setCards(data))
//     }, [])

//     const filteredCards = selectedCategory ? cards.filter(item => item.category === selectedCategory) : cards;
// console.log(cards);


//     return (
//         <div className="container">
//             <div className="buttons">
//                 {categories.map(item => (
//                     <button className="buton" onClick={() => setselectedCategory(item)}>
//                         {item}
//                     </button>
//                 ))}
//             </div>

//             <div className="row g-5">
//                 {filteredCards.map((item) => (
//                     <SingleCard
//                         key={item.id}
//                         image={item.image}
//                         price={item.price}
//                         title={item.title}
//                         rating={item.rating}
//                         oldPrice={item.oldPrice}

//                     />
//                 ))}
//             </div>
//         </div>
//     )
// }

// export default Card
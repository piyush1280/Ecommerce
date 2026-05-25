import React from "react";
import "./Products.css";

function Products() {
  const products = [
    {
      id: 1,
      name: "Headphones",
      price: "$99",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },

    {
      id: 2,
      name: "Laptop",
      price: "$899",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    },

    {
      id: 3,
      name: "Smart Watch",
      price: "$149",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },

     {
      id: 4,
      name: " Smart Mouse",
      price: "$349",
      image:
        "https://images.unsplash.com/photo-1658070429465-848c0796abf3?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8",
    },

     {
      id: 5,
      name: "Digital Camera",
      price: "$999",
      image:
        "https://www.gsmimpex.in/images/Electronics/Digital%20Cameras%20wholesaler.jpg",
    },

     {
      id: 6,
      name: "Single Door Refrigerator",
      price: "$15999",
      image:
        "https://tiimg.tistatic.com/fp/1/008/346/220-v-single-door-3-star-single-door-refrigerator-with-base-drawer-507.jpg",
    },
     {
      id: 7,
      name: "Single Adapter",
      price: "$5999",
      image:
        "https://pim-resources.coleparmer.com/item/xl/mettler-toledo-30086494-bluetooth-single-adapter-rs232-1114079.jpg",
    },
     {
      id: 8,
      name: "Smart Induction Cooktop",
      price: "$2599",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5N8QZ5zW5pV3FN9TLfoTTpIZG7xwwOir6hg&s",
    },
  ];

  return (
    <div className="products">
      <h1>Our Products</h1>

      <div className="product-grid">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>{item.price}</p>

            <button>Add To Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
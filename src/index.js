import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "starter/pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "starter/pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "starter/pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "starter/pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "starter/pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "starter/pizzas/prosciutto.jpg",
    soldOut: false,
  },
];


function App() {
  return (
    <div className='container'>
      <Header/>
      <Menu/>
      <Footer/>
    </div>
  )
}

function Header() {
  // const style = 
  // { color:"red", fontsize: "48px", textTransform : "uppercase"}
  const style = {}

  return (
    <header className='header'>
      <h1 style={style}>Fast React Pizza Co.</h1>
    </header>
   
  )
}

function Menu() {
  const pizzas = pizzaData;
  // const pizzas = [];     //Renders Nothing In Page Because List is Empty
  const numPizzas = pizzas.length;

  return (
    <main className="menu">
      <h2>Our Menu</h2>

      {numPizzas > 0 ? (
        <>
          <p>
            Authentic Italian cuisine. 6 Creative Dishes to choose from.All from
            our Stone oven, all organic, all delicious.
          </p>

          <ul className='pizzas'>
            {pizzas.map((pizza) => (
              <Pizza pizzaObj = {pizza} key={pizza.name}/>
            ))}
          </ul>
        </>
          ) : <p>We're Still working on our Menu. Please come back later:)</p> }
    </main>
  )
}

function Pizza({pizzaObj}) {      //Destructuringg
  console.log(pizzaObj);

  return (
    <li className="pizza">
      <img src={pizzaObj.photoName} alt= {pizzaObj.name}/>
      <div>
        <h3>{pizzaObj.name}</h3>
        <p>{pizzaObj.ingredients}</p>
        <span>{pizzaObj.soldout ? "SOLD OUT" : pizzaObj.price + 100}</span>
      </div>
    </li>
  )
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 18;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;
  console.log(isOpen);

  // if (hour >= openHour && hour <= closeHour) alert("We're Currently Open!!");
  // else alert("Sorry We're Closed!!");

  return (
    <footer className="footer"> 
      {isOpen ? (
      <div className='order'>
        <p>
          We're Open Until {closeHour}:00. Come Visit us Or Order Online
        </p>
        <button className="btn">Order</button>
      </div>
      ) : (
      <p>We're happy to welcome you Between {openHour}:00 and {closeHour}:00</p>
      )}
    </footer>
  ) 
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


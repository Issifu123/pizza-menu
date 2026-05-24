// scr/App.js
//import "./App.css";
import logo from "./logo.svg";

//ceating the components HEADER for the pizza app
function Header() {
  return;
  <div>
    <h2> Our Header </h2>
  </div>;
}

//Ceating the Pizza components
function Pizza() {
  return (
    <div className="pizza">
      <img src="/pizzas/focaccia.jpg" alt="Focaccia pizza" />
      <dive>
        <h3>Focaccia</h3>
        <p> Bread with italian olive oil and rosemarry </p>
        <span>$6</span>
      </dive>
    </div>
  );
}

//creating the components MENU for the pizza app
function Menu() {
  return (
    <main className="menu">
      <h2>Our Menu</h2>

      <Pizza />
      <Pizza />
      <Pizza />
      <Pizza />
      <Pizza />
      <Pizza />
    </main>
  );
}

//creating the FOOTER for the pizzeria app
function Footer() {
  return (
    <footer className="footer">
      We are currently Open - {new Date().toLocaleDateString()}
    </footer>
  );
}

function App() {
  return (
    <div className="container">
      <h1> Fast React Pizza Company </h1>
      <p>Let's build an awesome Pizza Menu together.</p>
      <p>Proudly Dagban PIZZA😁</p>

      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

export default App;

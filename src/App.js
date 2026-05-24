import logo from "./logo.svg";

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

//ceating the components HEADER for the pizza app
function Header() {
  return;
  <div>
    <h2> Our Header </h2>
  </div>;
}

//creating the components MENU for the pizza app
function Menu() {
  return (
    <div className="menu">
      <h2>Our Menu</h2>
      {/* the pizza components will go in here*/}
    </div>
  );
}

//creating the FOOTER for the pizzeria app
function Footer(){
  return(
    <footer className="footer">
      We are currently Open.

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

      <Pizza />
      <Pizza />
      <Pizza />
      <Pizza />
    </div>
  );
}

export default App;

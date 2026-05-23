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

function App() {
  return (
    <div className="App">
      <h1>Hello React!</h1>
      <p>Let's build an awesome Pizza Menu together.</p>
      <p>Proudly Dagban PIZZA😁</p>

      <Pizza />
      <Pizza />
      <Pizza />
      <Pizza />

    </div>
  );
}

export default App;

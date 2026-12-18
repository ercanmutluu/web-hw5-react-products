import { useState } from "react";
import ProductList from "./components/ProductList.jsx";

function App() {
  const [showProducts, setShowProducts] = useState(false);
  const [name, setName] = useState("");

  return (
    <div>
      <h1>React Product Dashboard</h1>

      <button onClick={() => setShowProducts(!showProducts)}>
        {showProducts ? "Hide Products" : "Show Products"}
      </button>

      <p>
        <input
          type="text"
          placeholder="Type your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </p>
      <p>Hello, {name}</p>

      {showProducts && <ProductList />}
    </div>
  );
}

export default App;

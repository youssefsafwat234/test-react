import { useState } from "react";
import Counter from "./components/Counter";
import LoginForm from "./components/LoginForm";

function App() {
  console.log("App Component Rendered");

  const [counter, setCounter] = useState(0);

  return (
    <div>
      <h2>{counter}</h2>

      <button onClick={() => setCounter(counter + 1)}>
        Increase
      </button>

      <Counter />

      <LoginForm />
    </div>
  );
}

export default App;
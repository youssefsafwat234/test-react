import { useState } from "react";
import Button from "./components/Button";

function App() {
  const [counter, setCounter] = useState(0);

  return (
    <div>
      <h1
        onClick={() => {
          setCounter(counter + 1);
        }}
      >
        {counter}
      </h1>

      <Button>
        Increase
      </Button>
    </div>
  );
}

export default App;
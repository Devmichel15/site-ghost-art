import { useState, useEffect } from "react";
import Home from "./pages/Home.jsx";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div>
      <Home />
    </div>
  );
}

export default App;

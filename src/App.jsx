import { useState, useEffect } from "react";
import Home from "./pages/Home.jsx";
import Preloader from "./Components/Preloader";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div>
      {/* PRELOADER */}
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      {/* MAIN CONTENT (Hidden or behind until loaded, but technically rendered to preload assets) */}
      <div
        className={
          isLoading
            ? "fixed inset-0 overflow-hidden pointer-events-none h-0"
            : ""
        }
      >
        <Home />
      </div>
    </div>
  );
}

export default App;

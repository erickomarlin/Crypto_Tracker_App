import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import CoinDetail from "./pages/CoinDetail";

function App() {
  return (
    <div className="text-white bg-[#101010]">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coin/:id" element={<CoinDetail />} />
      </Routes>
    </div>
  );
}

export default App;

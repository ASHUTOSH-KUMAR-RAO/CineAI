import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetail from "./pages/MovieDetail";
import AiRecommend from "./pages/AiRecommend";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0a0f1e]">
        <Navbar />
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movies/:id" element={<MovieDetail />} />
            <Route path="/ai" element={<AiRecommend />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

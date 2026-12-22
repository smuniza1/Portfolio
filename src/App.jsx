import { Routes, Route } from "react-router-dom";
import RevealOnScroll from "./components/RevealOnScroll";
import Home from "./pages/Home";
import Graphics from "./pages/Graphics/Graphics";
import Video from "./pages/Video";
import WebDesign from "./pages/WebDesign";
import About from "./pages/About";
import Photography from "./pages/Photography";
import LIF from "./pages/Graphics/LIF";
import Mamas from "./pages/Graphics/Mamas";
import Saiyr from "./pages/Graphics/Saiyr";
import MusicPops from "./pages/Graphics/MusicPops";


function App() {
  return (
    <>
      <Routes>
        <Route path="/"            element={<Home       />} />
        <Route path="/graphics"    element={<Graphics   />} />
        <Route path="/video"       element={<Video      />} />
        <Route path="/webdesign"   element={<WebDesign  />} />
        <Route path="/about"       element={<About      />} />
        <Route path="/photography" element={<Photography />} />
        <Route path="/graphics/lost-in-frenchlation" element={<LIF />} />
        <Route path="/graphics/mamas-ny-style-pizza" element={<Mamas />} />
        <Route path="/graphics/saiyr" element={<Saiyr />} />
        <Route path="/graphics/music-pops" element={<MusicPops />} />
        
      </Routes>

      {/* fades page content in on open and on scroll (after Routes, so the page is already there) */}
      <RevealOnScroll />
    </>
  );
}

export default App;
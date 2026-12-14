
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Culture from "./pages/Culture";
import Experiences from "./pages/Experiences";
import About from "./pages/About";
import Footer from "./components/Footer";

function Placeholder({ title }) {
  return (
    <main style={{ padding: "80px 25px", textAlign: "center" }}>
      <h1>{title}</h1>
      <p>This section will be developed in the next step.</p>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/destinations" element={<Destinations />} />
         <Route path="/destinations/:id" element={<DestinationDetails />} />
        <Route path="/culture" element={<Culture />} />
        <Route path="/experiences" element={<Experiences />} /> 
        
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;

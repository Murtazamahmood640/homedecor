import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Header from "./components/common/Header"
import Footer from "./components/common/Footer"
import Home from "./pages/Home"
import Designs from "./pages/Designs"
import Products from "./pages/Products"
import Designers from "./pages/Designers"
import Wishlist from "./pages/Wishlist"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Feedback from "./pages/Feedback"
import "./styles/App.css"

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/designs" element={<Designs />} />
            <Route path="/products" element={<Products />} />
            <Route path="/designers" element={<Designers />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

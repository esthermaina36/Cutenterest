import { Link, Routes, Route } from "react-router-dom"
import "./App.css"
import PinCard from "./components/PinCard"
import pins from "./data/pins"
import Explore from "./pages/Explore"

function Home() {
  const previewPins = pins.slice(0, 4)

  return (
    <>
      <main className="hero">
        <p className="eyebrow">A little corner for cute things</p>

        <h1>
          Come find
          <br />
          <span>your kind of cute.</span>
        </h1>

        <p className="hero-text">
          Discover nails, outfits, hairstyles, beauty, decor and
          everything else that makes you say, "that's so cute."
        </p>

        <Link to="/explore" className="explore-button">
          Explore Cutentrest →
        </Link>
      </main>

      <section className="discover">
        <div className="section-heading">
          <p className="eyebrow">A little preview</p>

          <h2>Some cute things.</h2>
        </div>

        <div className="cute-grid">
          {previewPins.map((pin) => (
            <PinCard key={pin.id} pin={pin} />
          ))}
        </div>
      </section>
    </>
  )
}

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <Link to="/" className="logo">
          cutentrest
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/explore">Categories</Link>
        </nav>

        <button className="upload-button">＋ Upload</button>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
      </Routes>
    </div>
  )
}

export default App
import "./App.css"
import pins from "./data/pins";
import PinCard from "./components/PinCard"

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">cutentrest</div>

        <nav>
          <a href="#">Home</a>
          <a href="#">Explore</a>
          <a href="#">Categories</a>
        </nav>

        <button className="upload-button">＋ Upload</button>
      </header>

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

        <button className="explore-button">
          Explore Cutentrest →
        </button>
      </main>

      <section className="discover">
        <div className="section-heading">
          <p className="eyebrow">Explore the cute side</p>

          <h2>Find something you'll love.</h2>
        </div>

        <div className="category-bar">
          <button className="active">All</button>
          <button>Nails</button>
          <button>Outfits</button>
          <button>Hair</button>
          <button>Beauty</button>
          <button>Decor</button>
          <button>Accessories</button>
        </div>

        <div className="cute-grid">
          {pins.map((pin) => (
            <PinCard key={pin.id} pin={pin} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default App;
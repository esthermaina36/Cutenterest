import { useState } from "react"
import pins from "../data/pins"
import PinCard from "../components/PinCard"
import "./Explore.css"

function Explore() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPins = pins.filter((pin) => {
    const matchesCategory =
      selectedCategory === "All" ||
      pin.category === selectedCategory

    const matchesSearch =
      pin.title.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const categories = [
    "All",
    "Nails",
    "Outfits",
    "Hair",
    "Beauty",
    "Decor",
    "Accessories",
  ]

  return (
    <main className="explore-page">
      <div className="explore-heading">
        <p className="eyebrow">Explore the cute side</p>

        <h1>Find something you'll love.</h1>

        <p>
          Browse nails, outfits, hairstyles, beauty, decor and
          everything cute.
        </p>
      </div>

      <div className="explore-search">
        <span>⌕</span>

        <input
          type="text"
          placeholder="Search something cute..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="category-bar">
        {categories.map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? "active" : ""}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="cute-grid">
        {filteredPins.length > 0 ? (
          filteredPins.map((pin) => (
            <PinCard key={pin.id} pin={pin} />
          ))
        ) : (
          <div className="no-results">
            <h2>Nothing cute found yet. 🎀</h2>
            <p>Try another search or category.</p>
          </div>
        )}
      </div>
    </main>
  )
}

export default Explore

import { useState } from "react"
import { Link, Routes, Route } from "react-router-dom"
import "./App.css"
import PinCard from "./components/PinCard"
import pinsData from "./data/pins"
import Explore from "./pages/Explore"

function Home({ pins }) {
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
          Explore Cutentrest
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
  const [pins, setPins] = useState(pinsData)
  const [showUpload, setShowUpload] = useState(false)

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("Hair")
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState("")

  function handleUpload(event) {
    event.preventDefault()

    if (!imageFile || !title.trim()) {
      alert("Please add a title and choose a photo.")
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      const newPin = {
        id: Date.now(),
        title: title.trim(),
        category: category,
        image: reader.result,
      }

      setPins((currentPins) => [newPin, ...currentPins])

      setTitle("")
      setCategory("Hair")
      setImageFile(null)
      setImagePreview("")
      setShowUpload(false)
      

      alert("Your cute inspiration has been uploaded!")
    }

    reader.readAsDataURL(imageFile)
  }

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

        <button
          className="upload-button"
          onClick={() => setShowUpload(true)}
        >
           Upload
        </button>
      </header>

      {showUpload && (
        <div className="upload-overlay">
          <form className="upload-form" onSubmit={handleUpload}>
            <button
              type="button"
              className="close-upload"
              onClick={() => setShowUpload(false)}
            >
              ×
            </button>

            <p className="eyebrow">Share something cute</p>
            <h2>Upload inspiration </h2>

            <label>Photo title</label>
            <input
              type="text"
              placeholder="e.g. Beautiful knotless braids"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />

            <label>Choose a category</label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option>Hair</option>
              <option>Nails</option>
              <option>Outfits</option>
              <option>Beauty</option>
              <option>Decor</option>
              <option>Accessories</option>
            </select>

            <label>Choose your photo</label>
           <input
  type="file"
  accept="image/*"
  onChange={(event) => {
    const file = event.target.files[0]

    if (file) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }}
  required
/>
{imagePreview && (
  <div className="image-preview">
    <p>Photo preview </p>
    <img src={imagePreview} alt="Selected upload preview" />
  </div>
)}
            <button
  type="submit"
  className="submit-upload"
  disabled={!imageFile || !title.trim()}
>
  Confirm & Upload 
</button>
          </form>
        </div>
      )}

      <Routes>
        <Route path="/" element={<Home pins={pins} />} />
        <Route path="/explore" element={<Explore pins={pins} />} />
      </Routes>
    </div>
  )
}

export default App

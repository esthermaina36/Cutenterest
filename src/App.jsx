
import { useState, useEffect } from "react"
import { supabase } from "./lib/supabase"
import { Link, Routes, Route } from "react-router-dom"
import "./App.css"
import PinCard from "./components/PinCard"
import pinsData from "./data/pins"
import Explore from "./pages/Explore"
import Auth from "./pages/Auth"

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
  const [user, setUser] = useState(null)
const [authLoading, setAuthLoading] = useState(true)

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("Hair")
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState("")


useEffect(() => {
  async function fetchPins() {
    const { data, error } = await supabase
      .from("pins")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching pins:", error.message)
      return
    }

    if (data.length === 0) {
      console.log("Supabase is connected, but no pins have been saved yet.")
      setPins(pinsData)
      return
    }

    const formattedPins = data.map((pin) => ({
      id: pin.id,
      title: pin.title,
      category: pin.category,
      image: pin.image_url,
    }))

    setPins(formattedPins)

    console.log("Pins successfully loaded from Supabase! 🎀")
    console.log(formattedPins)
  }

  fetchPins()
}, [])

useEffect(() => {
  let mounted = true

  async function getUserSession() {
    const { data, error } = await supabase.auth.getSession()

    if (error) {
      console.error("Error retrieving session:", error.message)
    }

    if (mounted) {
      setUser(data.session?.user ?? null)
      setAuthLoading(false)
    }
  }

  getUserSession()

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    setUser(session?.user ?? null)
    setAuthLoading(false)
  })

  return () => {
    mounted = false
    subscription.unsubscribe()
  }
}, [])
async function handleLogout() {
  const { error } = await supabase.auth.signOut()

  if (error) {
    alert(`Logout failed: ${error.message}`)
  } else {
    setShowUpload(false)
  }
}

  async function handleUpload(event) {
    event.preventDefault()
    if (!user) {
  alert("Please log in to upload inspiration.")
  return
}

    if (!imageFile || !title.trim()) {
      alert("Please add a title and choose a photo.")
      return
    }

    try {

      const fileName = `${Date.now()}-${imageFile.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`


      const { error: uploadError } = await supabase.storage
        .from("images")
        .upload(fileName, imageFile)

      if (uploadError) {
        throw uploadError
      }


      const { data: publicUrlData } = supabase.storage
        .from("images")
        .getPublicUrl(fileName)

      const imageUrl = publicUrlData.publicUrl


      const { data, error: insertError } = await supabase
        .from("pins")
        .insert([
          {
            title: title.trim(),
            category: category,
            image_url: imageUrl,
          },
        ])
        .select()
        .single()

      if (insertError) {
        throw insertError
      }

      const newPin = {
        id: data.id,
        title: data.title,
        category: data.category,
        image: data.image_url,
      }

      setPins((currentPins) => [newPin, ...currentPins])


      setTitle("")
      setCategory("Hair")
      setImageFile(null)
      setImagePreview("")
      setShowUpload(false)

      alert("Your cute inspiration has been uploaded!")
    } catch (error) {
      console.error("Upload failed:", error.message)
      alert(`Upload failed: ${error.message}`)
    }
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

  {!authLoading && (
    <div className="nav-actions">
      {user ? (
        <>
          <span className="user-email">{user.email}</span>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Log out
          </button>

          <button
            className="upload-button"
            onClick={() => setShowUpload(true)}
          >
            Upload
          </button>
        </>
      ) : (
        <Link to="/auth" className="auth-nav-button">
          Log in / Sign up
        </Link>
      )}
    </div>
  )}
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
  <Route path="/auth" element={<Auth />} />
</Routes>
    </div>
  )
}

export default App

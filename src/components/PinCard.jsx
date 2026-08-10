function PinCard({ pin }) {
  return (
    <article className="cute-card">
      <img src={pin.image} alt={pin.title} />

      <div className="card-info">
        <h3>{pin.title}</h3>
        <span>{pin.category}</span>
      </div>
    </article>
  )
}

export default PinCard
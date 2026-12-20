import { Link } from "react-router-dom"

function PinCard({ pin }) {
  return (
    <Link to={`/pin/${pin.id}`} className="pin-link">
      <article className="cute-card">
        <img src={pin.image} alt={pin.title} />

        <div className="card-info">
          <h3>{pin.title}</h3>
          <span>{pin.category}</span>
        </div>
      </article>
    </Link>
  )
}

export default PinCard
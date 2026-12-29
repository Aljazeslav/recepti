import { Link } from "react-router";

export default function KarticaRecepta({ id, naziv, opis, kategorija, cas, slika }) {
  return (
    <article className="kartica">
      {slika ? (
        <img src={slika} alt={naziv} />
      ) : (
        <div className="slika-nadomestna" aria-hidden="true">🍽️</div>
      )}
      <div className="kartica-vsebina">
        <span className="znacka">{kategorija}</span>
        <h2>{naziv}</h2>
        <p>{opis}</p>
        <p>{cas} min</p>
        <Link to={`/recepti/${id}`}>Odpri recept</Link>
      </div>
    </article>
  );
}
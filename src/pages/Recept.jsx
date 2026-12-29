import { useParams, Link } from "react-router";
import recepti from "../data/recepti";

export default function Recept() {
  const { id } = useParams();
  const recept = recepti.find((r) => r.id === Number(id));

  if (!recept) {
    return (
      <section>
        <h1>Recepta ni bilo mogoče najti</h1>
        <p>Recept s tem naslovom ne obstaja.</p>
        <Link to="/recepti">Nazaj na recepte</Link>
      </section>
    );
  }

  return (
    <article className="podrobnosti">
      <Link to="/recepti">← Nazaj na recepte</Link>
      <h1>{recept.naziv}</h1>
      <p>
        <span className="znacka">{recept.kategorija}</span> · {recept.cas} min
      </p>

      {recept.slika ? (
        <img src={recept.slika} alt={recept.naziv} />
      ) : (
        <div className="slika-nadomestna" aria-hidden="true">🍽️</div>
      )}

      <p>{recept.opis}</p>

      <h2>Sestavine</h2>
      <ul>
        {recept.sestavine.map((sestavina) => (
          <li key={sestavina}>{sestavina}</li>
        ))}
      </ul>

      <h2>Postopek</h2>
      <p>{recept.postopek}</p>
    </article>
  );
}
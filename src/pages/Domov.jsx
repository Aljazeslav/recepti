import { Link } from "react-router";
import recepti from "../data/recepti";
import KarticaRecepta from "../components/KarticaRecepta";

export default function Domov() {
  const izbrani = recepti.slice(0, 3);

  return (
    <>
      <section className="uvod">
        <h1>Najljubši recepti na enem mestu</h1>
        <p>Preprosti recepti za zajtrk, kosilo in sladico. Poišči nekaj okusnega ali dodaj svoj recept.</p>
        <Link to="/recepti" className="gumb gumb-primarni">
          Poglej vse recepte
        </Link>
      </section>

      <section>
        <h2>Izbrani recepti</h2>
        <div className="mreza">
          {izbrani.map((recept) => (
            <KarticaRecepta key={recept.id} {...recept} />
          ))}
        </div>
      </section>
    </>
  );
}

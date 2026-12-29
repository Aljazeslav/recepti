import { useState } from "react";
import recepti from "../data/recepti";
import KarticaRecepta from "../components/KarticaRecepta";
import Iskalnik from "../components/Iskalnik";

export default function Recepti() {
  const [iskanje, setIskanje] = useState("");
  const [kategorija, setKategorija] = useState("");

  const filtrirani = recepti.filter(
    (recept) =>
      recept.naziv.toLowerCase().includes(iskanje.toLowerCase()) &&
      (kategorija === "" || recept.kategorija === kategorija)
  );

  return (
    <section>
      <h1>Recepti</h1>
      <Iskalnik
        iskanje={iskanje}
        kategorija={kategorija}
        onIskanje={setIskanje}
        onKategorija={setKategorija}
      />

      {filtrirani.length === 0 ? (
        <p>Ni receptov, ki bi ustrezali iskanju.</p>
      ) : (
        <div className="mreza">
          {filtrirani.map((recept) => (
            <KarticaRecepta key={recept.id} {...recept} />
          ))}
        </div>
      )}
    </section>
  );
}
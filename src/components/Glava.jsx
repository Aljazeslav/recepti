import { useState } from "react";
import { Link, NavLink } from "react-router";
import logotip from "../assets/logotip.svg";

const povezave = [
  { pot: "/", besedilo: "Domov" },
  { pot: "/recepti", besedilo: "Recepti" },
  { pot: "/dodaj", besedilo: "Dodaj recept" },
  { pot: "/prijava", besedilo: "Prijava" },
];

export default function Glava() {
  const [odprt, setOdprt] = useState(false);

  return (
    <header className="glava">
      <div className="glava-vsebina">
        <Link to="/" className="logotip" onClick={() => setOdprt(false)}>
          <img src={logotip} alt="" width="32" height="32" />
          Zbirka receptov
        </Link>

        <button
          type="button"
          className="meni-gumb"
          aria-expanded={odprt}
          aria-controls="glavna-navigacija"
          aria-label={odprt ? "Zapri meni" : "Odpri meni"}
          onClick={() => setOdprt(!odprt)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          id="glavna-navigacija"
          className={odprt ? "navigacija odprta" : "navigacija"}
          aria-label="Glavna navigacija"
        >
          <ul>
            {povezave.map((povezava) => (
              <li key={povezava.pot}>
                <NavLink to={povezava.pot} onClick={() => setOdprt(false)}>
                  {povezava.besedilo}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
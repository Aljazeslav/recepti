import { Link } from "react-router";
import Obrazec from "../components/Obrazec";
import VnosnoPolje from "../components/VnosnoPolje";
import Gumb from "../components/Gumb";

export default function Registracija() {
  return (
    <section>
      <Obrazec naslov="Registracija">
        <VnosnoPolje id="ime" oznaka="Ime" autoComplete="name" required />
        <VnosnoPolje id="email" oznaka="E-pošta" tip="email" autoComplete="email" required />
        <VnosnoPolje id="geslo" oznaka="Geslo" tip="password" autoComplete="new-password" required />
        <VnosnoPolje id="geslo2" oznaka="Ponovi geslo" tip="password" autoComplete="new-password" required />
        <Gumb tip="submit">Ustvari račun</Gumb>
        <p>
          Že imaš račun? <Link to="/prijava">Prijavi se</Link>
        </p>
      </Obrazec>
    </section>
  );
}

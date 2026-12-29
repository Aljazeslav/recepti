import { Link } from "react-router";
import Obrazec from "../components/Obrazec";
import VnosnoPolje from "../components/VnosnoPolje";
import Gumb from "../components/Gumb";

export default function Prijava() {
  return (
    <section>
      <Obrazec naslov="Prijava">
        <VnosnoPolje id="email" oznaka="E-pošta" tip="email" autoComplete="email" required />
        <VnosnoPolje id="geslo" oznaka="Geslo" tip="password" autoComplete="current-password" required />
        <Gumb tip="submit">Prijava</Gumb>
        <p>
          Še nimaš računa? <Link to="/registracija">Registriraj se</Link>
        </p>
      </Obrazec>
    </section>
  );
}

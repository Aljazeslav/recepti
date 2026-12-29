import { Link } from "react-router";

export default function NiNajdeno() {
  return (
    <section className="uvod">
      <h1>404 – stran ne obstaja</h1>
      <p>Strani, ki jo iščeš, ni mogoče najti. Morda je bila odstranjena ali pa je naslov napačen.</p>
      <Link to="/" className="gumb gumb-primarni">
        Nazaj na domačo stran
      </Link>
    </section>
  );
}

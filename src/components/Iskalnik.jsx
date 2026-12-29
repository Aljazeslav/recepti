import { kategorije } from "../data/recepti";

export default function Iskalnik({ iskanje, kategorija, onIskanje, onKategorija }) {
  return (
    <div className="iskalnik" role="search">
      <div className="polje">
        <label htmlFor="iskanje">Išči recept</label>
        <input
          id="iskanje"
          type="search"
          placeholder="npr. juha"
          value={iskanje}
          onChange={(e) => onIskanje(e.target.value)}
        />
      </div>
      <div className="polje">
        <label htmlFor="izbira-kategorije">Kategorija</label>
        <select
          id="izbira-kategorije"
          value={kategorija}
          onChange={(e) => onKategorija(e.target.value)}
        >
          <option value="">Vse kategorije</option>
          {kategorije.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
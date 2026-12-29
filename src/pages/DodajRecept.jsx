import Obrazec from "../components/Obrazec";
import VnosnoPolje from "../components/VnosnoPolje";
import SporociloNapake from "../components/SporociloNapake";
import Gumb from "../components/Gumb";
import { kategorije } from "../data/recepti";

export default function DodajRecept() {
  return (
    <section>
      <Obrazec naslov="Dodaj recept">
        <VnosnoPolje id="naziv" oznaka="Naziv recepta" required />
        <VnosnoPolje id="opis" oznaka="Kratek opis" tip="textarea" rows={2} required />

        <div className="polje">
          <label htmlFor="kategorija">Kategorija</label>
          <select id="kategorija" name="kategorija" defaultValue="" required>
            <option value="" disabled>
              Izberi kategorijo
            </option>
            {kategorije.map((kategorija) => (
              <option key={kategorija} value={kategorija}>
                {kategorija}
              </option>
            ))}
          </select>
          <SporociloNapake besedilo="" />
        </div>

        <VnosnoPolje id="cas" oznaka="Čas priprave (min)" tip="number" min={1} required />
        <VnosnoPolje
          id="sestavine"
          oznaka="Sestavine"
          tip="textarea"
          rows={5}
          placeholder="Vsako sestavino napiši v svojo vrstico"
          required
        />
        <VnosnoPolje id="postopek" oznaka="Postopek" tip="textarea" rows={6} required />
        <VnosnoPolje id="slika" oznaka="Slika" tip="file" accept="image/*" />
        <Gumb tip="submit">Shrani recept</Gumb>
      </Obrazec>
    </section>
  );
}

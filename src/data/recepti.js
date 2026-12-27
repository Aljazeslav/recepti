import palacinke from "../assets/palacinke.jpg";
import brownie from "../assets/brownie.jpg";
import spageti from "../assets/spageti.jpg";
import rizota from "../assets/rizota.jpg";
import paradiznikova from "../assets/paradiznikova.jpg";
import bucna from "../assets/bucna.jpg";
import grska from "../assets/grska.jpg";
import testeninska from "../assets/testeninska.jpg";
import omleta from "../assets/omleta.jpg";
import kasa from "../assets/kasa.jpg";

export const kategorije = ["Zajtrk", "Glavne jedi", "Juhe", "Solate", "Sladice"];

const recepti = [
  {
    id: 1,
    naziv: "Palačinke",
    opis: "Tanke palačinke z marmelado, čokolado ali skuto.",
    kategorija: "Sladice",
    cas: 30,
    sestavine: ["2 jajci", "250 g moke", "500 ml mleka", "ščepec soli", "olje za peko"],
    postopek:
      "Jajca, moko, mleko in sol zmešaj v gladko testo. Na vroči, rahlo naoljeni ponvi speci tanke palačinke in jih nadevaj po želji.",
    slika: palacinke,
  },
  {
    id: 2,
    naziv: "Špageti bolognese",
    opis: "Klasični špageti z gosto mesno omako.",
    kategorija: "Glavne jedi",
    cas: 45,
    sestavine: ["400 g špagetov", "300 g mletega mesa", "1 čebula", "1 strok česna", "400 g paradižnikove omake"],
    postopek:
      "Na olju prepraži sesekljano čebulo in česen, dodaj meso in ga popeci. Prilij paradižnikovo omako, začini in kuhaj 20 minut. Postrezi s kuhanimi špageti.",
    slika: spageti,
  },
  {
    id: 3,
    naziv: "Paradižnikova juha",
    opis: "Gosta juha iz paradižnika z bazilikom.",
    kategorija: "Juhe",
    cas: 35,
    sestavine: ["800 g paradižnika iz pločevinke", "1 čebula", "2 stroka česna", "500 ml jušne osnove", "sveža bazilika"],
    postopek:
      "Na olju prepraži čebulo in česen, dodaj paradižnik in jušno osnovo. Kuhaj 20 minut, nato juho zmiksaj, začini in okrasi z baziliko.",
    slika: paradiznikova,
  },
  {
    id: 4,
    naziv: "Bučna juha",
    opis: "Kremasta juha iz buče hokaido.",
    kategorija: "Juhe",
    cas: 40,
    sestavine: ["1 buča hokaido", "1 čebula", "1 krompir", "750 ml jušne osnove", "100 ml sladke smetane"],
    postopek:
      "Bučo in krompir nareži na kocke. Na olju prepraži čebulo, dodaj zelenjavo in jušno osnovo ter kuhaj 25 minut. Juho zmiksaj in vmešaj smetano.",
    slika: bucna,
  },
  {
    id: 5,
    naziv: "Grška solata",
    opis: "Sveža solata s feto in olivami.",
    kategorija: "Solate",
    cas: 15,
    sestavine: ["2 paradižnika", "1 kumara", "1 rdeča čebula", "150 g fete", "pest oliv", "olivno olje"],
    postopek:
      "Zelenjavo nareži na večje kose in jo daj v skledo. Dodaj olive in na kocke narezano feto, pokapaj z olivnim oljem in posoli.",
    slika: grska,
  },
  {
    id: 6,
    naziv: "Testeninska solata",
    opis: "Hladna solata s testeninami in zelenjavo, odlična za malico.",
    kategorija: "Solate",
    cas: 20,
    sestavine: ["250 g testenin", "1 paprika", "150 g koruze", "100 g sira", "2 žlici majoneze"],
    postopek:
      "Testenine skuhaj in ohladi. Dodaj narezano papriko, koruzo in sir na kocke, vmešaj majonezo ter začini.",
    slika: testeninska,
  },
  {
    id: 7,
    naziv: "Gobova rižota",
    opis: "Kremasta rižota z gobami in parmezanom.",
    kategorija: "Glavne jedi",
    cas: 40,
    sestavine: ["300 g riža za rižoto", "300 g gob", "1 čebula", "1 l jušne osnove", "50 g parmezana"],
    postopek:
      "Na olju prepraži čebulo in gobe, dodaj riž in ga na kratko popraži. Postopoma prilivaj vročo jušno osnovo in mešaj, dokler riž ni mehak. Na koncu vmešaj parmezan.",
    slika: rizota,
  },
  {
    id: 8,
    naziv: "Omleta z zelenjavo",
    opis: "Hiter in nasiten zajtrk iz jajc in zelenjave.",
    kategorija: "Zajtrk",
    cas: 15,
    sestavine: ["3 jajca", "½ paprike", "pest špinače", "30 g sira", "sol in poper"],
    postopek:
      "Jajca razžvrkljaj in začini. Na ponvi na hitro popraži zelenjavo, prelij jo z jajci in peci na zmernem ognju. Potresi s sirom in omleto prepogni.",
    slika: omleta,
  },
  {
    id: 9,
    naziv: "Ovsena kaša s sadjem",
    opis: "Topel zajtrk iz ovsenih kosmičev, sadja in medu.",
    kategorija: "Zajtrk",
    cas: 10,
    sestavine: ["60 g ovsenih kosmičev", "250 ml mleka", "1 banana", "pest jagodičevja", "1 žlička medu"],
    postopek:
      "Kosmiče kuhaj v mleku približno 5 minut in pri tem mešaj. Kašo prelij v skledo ter dodaj narezano banano, jagodičevje in med.",
    slika: kasa,
  },
  {
    id: 10,
    naziv: "Čokoladni brownieji",
    opis: "Sočni čokoladni kvadratki za vse ljubitelje čokolade.",
    kategorija: "Sladice",
    cas: 45,
    sestavine: ["200 g temne čokolade", "150 g masla", "200 g sladkorja", "3 jajca", "100 g moke"],
    postopek:
      "Čokolado in maslo stopi. Vmešaj sladkor in jajca, nato še moko. Maso vlij v pekač in peci 25 minut pri 180 °C.",
    slika: brownie,
  },
];

export default recepti;
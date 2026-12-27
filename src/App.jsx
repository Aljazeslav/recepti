import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./layouts/Layout";
import Domov from "./pages/Domov";
import Recepti from "./pages/Recepti";
import Recept from "./pages/Recept";
import DodajRecept from "./pages/DodajRecept";
import Prijava from "./pages/Prijava";
import Registracija from "./pages/Registracija";
import NiNajdeno from "./pages/NiNajdeno";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Domov />} />
          <Route path="/recepti" element={<Recepti />} />
          <Route path="/recepti/:id" element={<Recept />} />
          <Route path="/dodaj" element={<DodajRecept />} />
          <Route path="/prijava" element={<Prijava />} />
          <Route path="/registracija" element={<Registracija />} />
          <Route path="*" element={<NiNajdeno />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
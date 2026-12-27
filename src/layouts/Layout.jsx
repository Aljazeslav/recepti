import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/">Domov</NavLink>
          <NavLink to="/recepti">Recepti</NavLink>
          <NavLink to="/dodaj">Dodaj recept</NavLink>
          <NavLink to="/prijava">Prijava</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>Zbirka receptov</footer>
    </>
  );
}
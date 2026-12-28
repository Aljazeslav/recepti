import { Outlet } from "react-router";
import Glava from "../components/Glava";
import Noga from "../components/Noga";

export default function Layout() {
  return (
    <>
      <Glava />
      <main className="vsebina">
        <Outlet />
      </main>
      <Noga />
    </>
  );
}
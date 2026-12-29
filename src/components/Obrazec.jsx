export default function Obrazec({ naslov, children }) {
  function obOddaji(e) {
    e.preventDefault(); // podatki se zaenkrat ne shranjujejo
  }

  return (
    <form className="obrazec" onSubmit={obOddaji}>
      <h1>{naslov}</h1>
      {children}
    </form>
  );
}

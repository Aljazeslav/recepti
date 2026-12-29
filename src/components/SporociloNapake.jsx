export default function SporociloNapake({ besedilo }) {
  return (
    <p className="napaka" aria-live="polite">
      {besedilo}
    </p>
  );
}

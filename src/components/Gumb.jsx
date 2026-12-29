export default function Gumb({ children, tip = "button", razlicica = "primarni", onClick }) {
  return (
    <button type={tip} className={`gumb gumb-${razlicica}`} onClick={onClick}>
      {children}
    </button>
  );
}

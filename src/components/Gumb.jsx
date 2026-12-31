export default function Gumb({ children, tip = "button" }) {
  return (
    <button type={tip} className="gumb">
      {children}
    </button>
  );
}
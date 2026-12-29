import SporociloNapake from "./SporociloNapake";

export default function VnosnoPolje({ id, oznaka, tip = "text", napaka = "", ...ostalo }) {
  return (
    <div className="polje">
      <label htmlFor={id}>{oznaka}</label>
      {tip === "textarea" ? (
        <textarea id={id} name={id} {...ostalo} />
      ) : (
        <input id={id} name={id} type={tip} {...ostalo} />
      )}
      <SporociloNapake besedilo={napaka} />
    </div>
  );
}

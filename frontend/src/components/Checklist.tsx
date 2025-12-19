
export default function Checklist() {
  const items = ["Equipamento OK", "Local limpo", "Teste realizado"];
  return (
    <div>
      <h3>Checklist</h3>
      {items.map(i => (
        <label key={i}>
          <input type="checkbox" /> {i}
        </label>
      ))}
    </div>
  );
}

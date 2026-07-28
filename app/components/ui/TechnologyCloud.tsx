export default function TechnologyCloud({ items }: { items: string[] }) {
  return (
    <div className="tech-cloud">
      {items.map((name) => (
        <span className="chip tech-chip" key={name}>
          <span className="chip-text"><b>{name}</b></span>
        </span>
      ))}
    </div>
  );
}

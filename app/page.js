const names = ["ALEXANDRE", "LUANA", "GILBERTO", "LIZ", "LEVI"];

export default function Home() {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

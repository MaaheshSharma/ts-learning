import { memo, useCallback, useMemo, useState } from "react";

type CardProps = {
  title: string;
  onSelect: (title: string) => void;
};

// 1. React.memo: Props same hone par Card re-render nahi hoga
const Card = memo(function Card({ title, onSelect }: CardProps) {
  return <button onClick={() => onSelect(title)}>{title}</button>;
});

export function DemoShop({ items }: { items: string[] }) {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState("");

  // 2. useMemo: Sirf items ya query badalne par filter chalega
  const filtered = useMemo(() => {
    return items.filter((item) =>
      item.toLowerCase().includes(query.toLowerCase()),
    );
  }, [items, query]);

  // 3. useCallback: Function reference har render par same rahega
  const handleSelect = useCallback((title: string) => {
    setPicked(title);
  }, []);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      {filtered.map((title) => (
        <Card key={title} title={title} onSelect={handleSelect} />
      ))}
      <p>Picked: {picked}</p>
    </div>
  );
}

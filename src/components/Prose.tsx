export default function Prose({ text }: { text: string }) {
  return (
    <div className="prose">
      {text.split("\n").reduce<{ type: string; lines: string[] }[]>((blocks, line) => {
        const type = line.startsWith("## ") ? "h" : line.startsWith("- ") ? "ul" : line.trim() ? "p" : "";
        const last = blocks[blocks.length - 1];
        if (type === "ul" && last?.type === "ul") last.lines.push(line.slice(2));
        else blocks.push({ type, lines: [type === "h" ? line.slice(3) : type === "ul" ? line.slice(2) : line] });
        return blocks;
      }, []).map((b, i) =>
        b.type === "h" ? <h2 key={i}>{b.lines[0]}</h2> :
        b.type === "ul" ? <ul key={i}>{b.lines.map((l) => <li key={l}>{l}</li>)}</ul> :
        b.type === "p" ? <p key={i}>{b.lines[0]}</p> : null)}
    </div>
  );
}

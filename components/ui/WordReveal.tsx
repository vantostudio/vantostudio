export function WordReveal({
  children,
  className = "",
  as: Tag = "p",
}: {
  children: string;
  className?: string;
  as?: "p" | "h2";
}) {
  return (
    <Tag data-word-reveal className={className}>
      {children.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-top">
          <span data-word className="inline-block">{word}&nbsp;</span>
        </span>
      ))}
    </Tag>
  );
}

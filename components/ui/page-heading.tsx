type PageHeadingProps = { eyebrow: string; title: string; description: string };
export function PageHeading({ eyebrow, title, description }: PageHeadingProps) {
  return (
    <header className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>
        {title}
        <span className="accent">.</span>
      </h1>
      <p>{description}</p>
    </header>
  );
}

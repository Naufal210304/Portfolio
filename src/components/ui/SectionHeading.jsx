export default function SectionHeading({ index, title, description, id }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span>{index}</span> / {title}
      </p>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

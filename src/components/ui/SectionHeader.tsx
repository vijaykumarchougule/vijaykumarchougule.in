type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
};

function SectionHeader({ eyebrow, title, description, center = false }: SectionHeaderProps) {
  return (
    <div className={center ? "section-header center" : "section-header"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default SectionHeader;

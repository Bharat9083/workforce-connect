const SectionHeading = ({
  title,
  subtitle,
  center = true,
}: {
  title: string;
  subtitle?: string;
  center?: boolean;
}) => (
  <div className={`mb-12 ${center ? "text-center" : ""}`}>
    <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">{title}</h2>
    {subtitle && (
      <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{subtitle}</p>
    )}
    <div className={`mt-4 h-1 w-16 rounded-full hero-gradient ${center ? "mx-auto" : ""}`} />
  </div>
);

export default SectionHeading;

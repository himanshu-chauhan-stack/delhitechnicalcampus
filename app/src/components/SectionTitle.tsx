interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
  light?: boolean;
}

export default function SectionTitle({ title, subtitle, className = '', light = false }: SectionTitleProps) {
  return (
    <div className={`text-center mb-10 ${className}`}>
      <h2 className={`font-serif text-3xl md:text-4xl ${light ? 'text-white' : 'text-dtc-navy'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-2 text-sm md:text-base ${light ? 'text-white/80' : 'text-dtc-muted'}`}>
          {subtitle}
        </p>
      )}
      <div className="mt-3 mx-auto w-16 h-0.5 bg-dtc-orange" />
    </div>
  );
}

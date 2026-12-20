// Small shared presentational pieces used across pages.

export function PageSection({ children, className = "bg-white", id }) {
  return (
    <section id={id} className={`py-16 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">{children}</div>
    </section>
  );
}

export function PageTitle({ children }) {
  return (
    <h1 className="text-3xl font-bold text-center font-montserrat mb-12 text-brand-gold">
      {children}
    </h1>
  );
}

export function SectionTitle({ children, className = "" }) {
  return (
    <h2
      className={`text-2xl font-bold text-center font-montserrat mb-8 text-brand-gold ${className}`}
    >
      {children}
    </h2>
  );
}

export function Icon({ name, className = "", style = "fas" }) {
  return <i className={`${style} ${name} ${className}`} aria-hidden="true"></i>;
}

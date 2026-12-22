import FadeIn from "./FadeIn";

// Same heading style for every home page section:
// a small green label, a big title and a short line of text.
export default function SectionTitle({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <FadeIn className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">{label}</p>
      <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base-content/70">{text}</p>}
    </FadeIn>
  );
}

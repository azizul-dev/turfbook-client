// Home page. Sections (Hero, Featured turfs ...) are added one by one.
export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-4xl font-bold">
        Turf<span className="text-primary">Book</span>
      </h1>
      <p className="text-base-content/70">Project setup is ready.</p>
      <button className="btn btn-primary">daisyUI works</button>
    </main>
  );
}

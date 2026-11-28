import { projects } from "./projects";

const skills = ["HTML", "CSS", "JavaScript", "Node.js", "Git", "Shopify"];

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <header>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Manav Verma</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Web developer building Shopify storefronts, responsive websites and business web tools.
        </p>
        <a
          href="mailto:manavverma197@gmail.com"
          className="mt-8 inline-block rounded-full bg-slate-900 px-6 py-3 text-white hover:bg-slate-700"
        >
          Email me
        </a>
      </header>

      <section aria-labelledby="work" className="mt-20">
        <h2 id="work" className="text-2xl font-semibold">Selected work</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.name} className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm text-slate-500">{p.type}</p>
              <h3 className="mt-1 text-lg font-semibold">{p.name}</h3>
              <p className="mt-3 text-slate-600">{p.summary}</p>
              <p className="mt-4 flex gap-4 text-sm font-medium underline">
                {p.live && <a href={p.live}>Live site</a>}
                {p.code && <a href={p.code}>Code</a>}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills" className="mt-20">
        <h2 id="skills" className="text-2xl font-semibold">Skills</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {skills.map((s) => (
            <li key={s} className="rounded-full border border-slate-300 px-4 py-1 text-sm">{s}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

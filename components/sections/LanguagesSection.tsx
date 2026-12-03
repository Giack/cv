import { cvData } from "@/data/cv"

export function LanguagesSection() {
  const { languages } = cvData

  return (
    <section id="languages" className="bg-slate-950 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-4xl font-bold text-slate-50">Languages</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {languages.map((item, index) => (
            <div key={index} className="rounded-lg border border-slate-800 bg-slate-900 p-6">
              <h3 className="mb-2 text-xl font-semibold text-slate-50">{item.language}</h3>
              <p className="text-base text-slate-300">{item.proficiency}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

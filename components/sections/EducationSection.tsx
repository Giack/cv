import { cvData } from "@/data/cv"

export function EducationSection() {
  const { education } = cvData

  return (
    <section id="education" className="bg-slate-900 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-4xl font-bold text-slate-50">Education</h2>
        <div className="space-y-6">
          {education.map((item, index) => (
            <div key={index} className="border-l-2 border-violet-500 pl-6">
              <h3 className="mb-1 text-xl font-semibold text-slate-50">{item.degree}</h3>
              <p className="mb-2 text-base text-violet-400">{item.institution}</p>
              <p className="mb-2 text-sm text-slate-400">{item.period}</p>
              <p className="text-base leading-relaxed text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

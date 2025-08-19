import { profile } from '../data/profile'

export default function Experience() {
  return (
    <section className="py-16 px-4">
      <h2 className="text-2xl font-bold mb-6">Experience</h2>
      <ul className="space-y-4">
        {profile.experience.map((e,i)=>(
          <li key={i} className="border p-4 rounded bg-white/10">
            <div className="font-semibold">{e.role}</div>
            <div>{e.company}</div>
            <div className="text-sm text-gray-300">{e.dates}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}

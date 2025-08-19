import { profile } from '../data/profile'

export default function Projects() {
  return (
    <section className="py-16 px-4 bg-gray-900">
      <h2 className="text-2xl font-bold mb-6">Projects</h2>
      <ul className="space-y-4">
        {profile.projects.map((p,i)=>(
          <li key={i} className="border p-4 rounded bg-white/5">
            <div className="font-semibold">{p.name}</div>
            <p className="text-sm text-gray-300">{p.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

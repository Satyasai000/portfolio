import { profile } from '../data/profile'

export default function About() {
  return (
    <section className="py-16 px-4 bg-white text-black">
      <h2 className="text-2xl font-bold mb-6">About</h2>
      <h3 className="font-semibold mb-2">Skills</h3>
      <ul className="flex flex-wrap gap-2">
        {profile.skills.map((s, i) => (
          <li key={i} className="bg-gray-200 px-3 py-1 rounded">{s}</li>
        ))}
      </ul>
    </section>
  )
}

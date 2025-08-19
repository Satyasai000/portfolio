import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <h1 className="text-4xl md:text-6xl font-bold">{profile.name}</h1>
      <p className="mt-4 text-lg">{profile.title} • {profile.location}</p>
      <p className="mt-6 max-w-2xl">{profile.summary}</p>
    </section>
  )
}

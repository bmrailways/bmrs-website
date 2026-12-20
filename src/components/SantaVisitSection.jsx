import { santaVisit } from '../data/site'

export default function SantaVisitSection({ id }) {
  const [featured, ...rest] = santaVisit.photos

  return (
    <section id={id} className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 lg:px-6 lg:py-24">
      <p className="section-kicker">Looking back · {santaVisit.date}</p>
      <h2 className="mt-3 font-display text-4xl uppercase tracking-[0.08em] text-navy sm:text-5xl">{santaVisit.title}</h2>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <img src={featured.src} alt={featured.alt} className="h-full max-h-[480px] w-full object-cover" />
        <div className="ticket-card flex flex-col justify-center p-8">
          <p className="text-lg leading-8 text-navy/80">{santaVisit.text}</p>
          <p className="mt-6 font-display text-3xl uppercase tracking-wide text-barn">See you in 2027!</p>
        </div>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {rest.map((photo) => (
          <img key={photo.src} src={photo.src} alt={photo.alt} className="h-96 w-full object-cover object-[center_65%]" />
        ))}
      </div>
    </section>
  )
}

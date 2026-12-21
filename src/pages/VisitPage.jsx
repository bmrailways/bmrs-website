import { Link } from 'react-router-dom'
import NewsletterForm from '../components/NewsletterForm'
import PageHero from '../components/PageHero'
import ReviewsSection from '../components/ReviewsSection'
import SantaVisitSection from '../components/SantaVisitSection'
import { calendar } from '../data/site'

export default function VisitPage() {
  return (
    <>
      <PageHero
        image="/images/outreach-holiday.jpg"
        kicker="Thank you for a great 2026"
        title="See you in 2027!"
        text="Our 2026 season has wrapped up. Admission is always free, and donations are appreciated."
      >
        <p className="text-cream/80">{calendar.hours}</p>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 pt-16 lg:px-6">
        <div className="ticket-card p-8">
          <p className="section-kicker">Open houses</p>
          <h2 className="mt-3 font-display text-3xl uppercase tracking-[0.08em]">2027 dates coming soon</h2>
          <p className="mt-4 max-w-3xl leading-7 text-navy/80">{calendar.note}</p>
          <p className="mt-4 text-sm text-navy/70">
            Admission is always free. If you’d like to support the museum,{' '}
            <Link to="/caboose/funding" className="font-semibold text-barn">
              you can donate with Venmo
            </Link>
            .
          </p>
        </div>
        <p className="mt-6 text-sm text-navy/70">
          Looking back:{' '}
          <Link to="/twilight" className="font-semibold text-barn">
            Trains at Twilight 5
          </Link>{' '}
          was held Friday, September 11, 2026.
        </p>
      </section>

      <SantaVisitSection />

      <section className="bg-parchment">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2 lg:px-6">
          <div>
            <p className="section-kicker">Work nights</p>
            <h2 className="mt-3 font-display text-3xl uppercase tracking-wide">2nd & 4th Wednesdays</h2>
            <p className="mt-4 leading-7 text-navy/80">{calendar.workNights}</p>
          </div>
          <div>
            <p className="section-kicker">Winter hours</p>
            <h2 className="mt-3 font-display text-3xl uppercase tracking-wide">November to April</h2>
            <p className="mt-4 leading-7 text-navy/80">
              From November to April we open the 3rd Saturday of the month. Our 2027 dates will be posted here soon.
            </p>
            <div className="mt-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em]">Email for upcoming events</p>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection dark />
    </>
  )
}

import { Breadcrumb } from '../components/Breadcrumb'

export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Home', to: { name: 'home' } }, { label: 'About' }]} />
      <h1 className="mt-8 font-display text-4xl text-balance sm:text-5xl">About SanctaWay</h1>
      <div className="mt-8 space-y-5 text-pretty text-ink-soft">
        <p>
          SanctaWay is an Asia slow-living publication: city guides for digital nomads and
          semi-retirement planners — monthly costs, neighbourhoods, coworking, gyms, saunas —
          alongside our original atlas of temples, churches, mosques, shrines and sacred places.
          It is edited from Hong Kong by someone planning semi-retirement in Southeast Asia at
          45, testing the cities and routines the guides describe.
        </p>
        <p>
          Hours and access rules change. When something may be uncertain, we say{' '}
          <strong className="font-semibold text-ink">verify before visit</strong>. We do not invent
          consecration claims or speak for any faith community.
        </p>
        <p>
          Readers can contribute places and corrections through our community submissions page.
          Nothing is published automatically: every submission is editor-reviewed, facts and
          sources are checked, and contributors are credited when they wish. Cost figures are
          planning ranges with a last-checked date, not quotes; visa, tax and health content is
          general information, not professional advice.
        </p>
      </div>

      <section className="mt-14 border-t border-line pt-10">
        <h2 className="font-display text-3xl">Photo credits</h2>
        <p className="mt-4 text-pretty text-ink-soft">
          Each place page credits its hero photograph. Newer guides use Wikimedia Commons.
          Some earlier pages still carry prototype Unsplash images, named in the credit line,
          until they are replaced. Fallback silhouettes appear if a remote image fails to load.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-3xl">Respect</h2>
        <p className="mt-4 text-pretty text-ink-soft">
          Sacred sites remain places of living worship. Follow local caretakers, posted rules, and
          community guidance above any travel tip on this site.
        </p>
      </section>
    </div>
  )
}

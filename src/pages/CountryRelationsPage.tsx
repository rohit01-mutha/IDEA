import { useMemo, useState } from 'react'

type RelationStatus =
  | 'Strategic Partners'
  | 'Competitive Rivalry'
  | 'Strained'
  | 'Neutral'

type Treaty = {
  year: string
  title: string
  kind: 'Defense' | 'Trade' | 'Technology' | 'Diplomacy'
}

type Deal = {
  date: string
  title: string
  amount?: string
  source: string
}

type RelationProfile = {
  score: number // 0..100
  status: RelationStatus
  treaties: Treaty[]
  deals: Deal[]
  sharedMemberships: string[]
  frictionPoints: Array<{ label: string; severity: 'Low' | 'Medium' | 'High' }>
}

const countryOptions = [
  'India',
  'China',
  'United States',
  'Russia',
  'United Kingdom',
] as const

type Country = (typeof countryOptions)[number]

function keyOf(a: Country, b: Country) {
  return [a, b].sort().join('::')
}

const profiles: Record<string, RelationProfile> = {
  [keyOf('India', 'China')]: {
    score: 41,
    status: 'Strained',
    treaties: [
      { year: '1993', title: 'Peace and Tranquility Agreement (LAC)', kind: 'Diplomacy' },
      { year: '2005', title: 'Strategic and Cooperative Partnership', kind: 'Diplomacy' },
      { year: '2013', title: 'Border Defence Cooperation Agreement', kind: 'Defense' },
    ],
    deals: [
      { date: '2026-03', title: 'Working Mechanism talks resume on border de‑escalation', source: 'MEA briefs' },
      { date: '2026-01', title: 'Trade corridor facilitation pilot proposed', source: 'Industry councils' },
    ],
    sharedMemberships: ['UN', 'BRICS', 'SCO', 'G20'],
    frictionPoints: [
      { label: 'Border disputes', severity: 'High' },
      { label: 'Tech & supply chain restrictions', severity: 'Medium' },
      { label: 'Regional influence competition', severity: 'Medium' },
    ],
  },
  [keyOf('India', 'United States')]: {
    score: 78,
    status: 'Strategic Partners',
    treaties: [
      { year: '2008', title: 'Civil Nuclear Cooperation (123 Agreement)', kind: 'Technology' },
      { year: '2016', title: 'LEMOA logistics agreement', kind: 'Defense' },
      { year: '2020', title: 'BECA geospatial cooperation', kind: 'Defense' },
    ],
    deals: [
      { date: '2026-02', title: 'Joint clean energy investment package', amount: '$2.1B', source: 'Joint statement' },
      { date: '2025-12', title: 'Semiconductor supply chain MoU', source: 'Commerce dept.' },
    ],
    sharedMemberships: ['UN', 'G20', 'Quad', 'IMF/World Bank'],
    frictionPoints: [
      { label: 'Visas & mobility', severity: 'Low' },
      { label: 'Trade disputes (tariffs)', severity: 'Medium' },
    ],
  },
  [keyOf('United States', 'China')]: {
    score: 33,
    status: 'Competitive Rivalry',
    treaties: [
      { year: '1972', title: 'Shanghai Communiqué', kind: 'Diplomacy' },
      { year: '1979', title: 'Normalization of Relations', kind: 'Diplomacy' },
      { year: '2001', title: 'WTO accession framework (PRC)', kind: 'Trade' },
    ],
    deals: [
      { date: '2026-03', title: 'Expanded export controls on advanced chips', source: 'Policy release' },
      { date: '2026-02', title: 'Maritime hotline re‑activated', source: 'Diplomatic sources' },
    ],
    sharedMemberships: ['UN', 'G20', 'WTO'],
    frictionPoints: [
      { label: 'Semiconductors & AI controls', severity: 'High' },
      { label: 'Taiwan Strait tensions', severity: 'High' },
      { label: 'Tariffs & market access', severity: 'Medium' },
    ],
  },
  [keyOf('Russia', 'China')]: {
    score: 69,
    status: 'Strategic Partners',
    treaties: [
      { year: '2001', title: 'Treaty of Good‑Neighborliness and Cooperation', kind: 'Diplomacy' },
      { year: '2014', title: 'Long‑term gas supply agreement', kind: 'Trade' },
    ],
    deals: [
      { date: '2026-03', title: 'Energy settlement in local currencies expanded', source: 'Ministry notes' },
      { date: '2026-01', title: 'Joint infrastructure financing talks', source: 'State media' },
    ],
    sharedMemberships: ['UN', 'BRICS', 'SCO', 'G20'],
    frictionPoints: [
      { label: 'Central Asia influence overlap', severity: 'Medium' },
      { label: 'Technology dependence', severity: 'Low' },
    ],
  },
  [keyOf('India', 'United Kingdom')]: {
    score: 63,
    status: 'Neutral',
    treaties: [
      { year: '2021', title: '2030 Roadmap for India‑UK Relations', kind: 'Diplomacy' },
      { year: '2024', title: 'Defense industrial cooperation framework', kind: 'Defense' },
    ],
    deals: [
      { date: '2026-02', title: 'FTA chapter negotiations restart', source: 'Trade briefing' },
      { date: '2026-01', title: 'University research consortium funding', amount: '£180M', source: 'Research councils' },
    ],
    sharedMemberships: ['UN', 'G20', 'Commonwealth'],
    frictionPoints: [
      { label: 'Migration policy', severity: 'Medium' },
      { label: 'Trade terms & standards', severity: 'Low' },
    ],
  },
}

function Card({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={[
        'rounded-2xl border border-white/10 bg-white/5 shadow-[0_16px_50px_rgba(0,0,0,0.45)]',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}

function Badge({
  children,
  tone = 'zinc',
}: {
  children: React.ReactNode
  tone?: 'zinc' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
}) {
  const tones: Record<typeof tone, string> = {
    zinc: 'bg-white/5 border-white/10 text-zinc-200',
    emerald: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-200',
    amber: 'bg-amber-500/15 border-amber-500/30 text-amber-200',
    rose: 'bg-rose-500/15 border-rose-500/30 text-rose-200',
    violet: 'bg-violet-500/15 border-violet-500/30 text-violet-200',
    cyan: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-200',
  }
  return (
    <span
      className={[
        'inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold',
        tones[tone],
      ].join(' ')}
    >
      {children}
    </span>
  )
}

function severityTone(sev: 'Low' | 'Medium' | 'High') {
  if (sev === 'High') return 'rose'
  if (sev === 'Medium') return 'amber'
  return 'emerald'
}

function treatyTone(kind: Treaty['kind']) {
  if (kind === 'Defense') return 'rose'
  if (kind === 'Trade') return 'amber'
  if (kind === 'Technology') return 'violet'
  return 'emerald'
}

export function CountryRelationsPage() {
  const [a, setA] = useState<Country>('India')
  const [b, setB] = useState<Country>('Russia')

  const profile = useMemo(() => profiles[keyOf(a, b)], [a, b])
  const isSame = a === b

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 md:text-4xl">
          Country Relations
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-zinc-400">
          Select two countries to explore their bilateral relationship — treaties,
          trade, shared alliances, and more.
        </p>
      </div>

      <Card className="p-5 md:p-6">
        <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div>
            <div className="text-xs font-semibold tracking-widest text-zinc-500">
              COUNTRY A
            </div>
            <select
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b0c10] px-4 py-3 text-sm text-zinc-100 outline-none focus:border-emerald-500/50"
              value={a}
              onChange={(e) => setA(e.target.value as Country)}
            >
              {countryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-zinc-300">
            VS
          </div>

          <div>
            <div className="text-xs font-semibold tracking-widest text-zinc-500">
              COUNTRY B
            </div>
            <select
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b0c10] px-4 py-3 text-sm text-zinc-100 outline-none focus:border-emerald-500/50"
              value={b}
              onChange={(e) => setB(e.target.value as Country)}
            >
              {countryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {isSame ? (
        <Card className="p-10 text-center">
          <div className="text-lg font-semibold text-zinc-100">
            Pick two different countries
          </div>
          <div className="mt-2 text-sm text-zinc-400">
            Comparing a country with itself won’t show bilateral relations.
          </div>
        </Card>
      ) : !profile ? (
        <Card className="p-10 text-center">
          <div className="text-lg font-semibold text-zinc-100">
            This pairing is coming soon
          </div>
          <div className="mt-2 text-sm text-zinc-400">
            We’re adding more country relationships every week.
          </div>
          <button className="mt-6 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-100 hover:bg-white/10">
            Request this pairing ↗
          </button>
        </Card>
      ) : (
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="p-6 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-zinc-100">
                  {a} ↔ {b}
                </div>
                <div className="mt-1 text-sm text-zinc-400">{profile.status}</div>
              </div>
              <div className="min-w-[220px]">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>Relation score</span>
                  <span className="font-semibold text-zinc-200">
                    {profile.score}/100
                  </span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-white/10">
                  <div
                    className="h-2 rounded-full bg-emerald-400"
                    style={{ width: `${profile.score}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div>
                <div className="text-sm font-semibold text-zinc-100">
                  Treaties & Agreements
                </div>
                <div className="mt-3 space-y-3">
                  {profile.treaties.map((t) => (
                    <div
                      key={`${t.year}-${t.title}`}
                      className="rounded-xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold text-zinc-100">
                            {t.title}
                          </div>
                          <div className="mt-1 text-xs text-zinc-400">{t.year}</div>
                        </div>
                        <Badge tone={treatyTone(t.kind)}>{t.kind}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-zinc-100">
                  Recent Deals & Events
                </div>
                <div className="mt-3 space-y-3">
                  {profile.deals.map((d) => (
                    <div
                      key={`${d.date}-${d.title}`}
                      className="rounded-xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold text-zinc-100">
                            {d.title}
                          </div>
                          <div className="mt-1 text-xs text-zinc-400">
                            {d.source} • {d.date}
                          </div>
                        </div>
                        {d.amount ? <Badge tone="amber">{d.amount}</Badge> : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <div className="grid gap-5">
            <Card className="p-6">
              <div className="text-sm font-semibold text-zinc-100">
                Shared Memberships
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.sharedMemberships.map((m) => (
                  <Badge key={m} tone="zinc">
                    {m}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <div className="text-sm font-semibold text-zinc-100">
                Friction Points
              </div>
              <div className="mt-3 space-y-2">
                {profile.frictionPoints.map((f) => (
                  <div
                    key={f.label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <div className="text-sm font-semibold text-zinc-100">
                      {f.label}
                    </div>
                    <Badge tone={severityTone(f.severity)}>{f.severity}</Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <div className="text-sm font-semibold text-zinc-100">Actions</div>
              <div className="mt-4 grid gap-2">
                {[
                  { label: 'Deep analysis', hint: 'Coming soon' },
                  { label: 'Latest news', hint: 'Coming soon' },
                  { label: 'Related conflicts', hint: 'Coming soon' },
                ].map((x) => (
                  <button
                    key={x.label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left hover:bg-white/10"
                  >
                    <div>
                      <div className="text-sm font-semibold text-zinc-100">
                        {x.label}
                      </div>
                      <div className="mt-0.5 text-xs text-zinc-400">{x.hint}</div>
                    </div>
                    <div className="text-zinc-400">→</div>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}


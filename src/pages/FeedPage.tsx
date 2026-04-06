type Category = 'CONFLICT' | 'DIPLOMACY' | 'ECONOMY' | 'POLITICS' | 'CLIMATE'

type Story = {
  id: string
  category: Category
  title: string
  source: string
  time: string
  featured?: boolean
}

type TrendingItem = {
  id: string
  title: string
  tag: Category
  reads: string
  ago: string
  heat: number // 0..100
}

const categoryStyles: Record<
  Category,
  { pill: string; dot: string; text: string }
> = {
  CONFLICT: {
    pill: 'bg-rose-500/15 text-rose-200 border-rose-500/30',
    dot: 'bg-rose-400',
    text: 'text-rose-100',
  },
  DIPLOMACY: {
    pill: 'bg-emerald-500/15 text-emerald-200 border-emerald-500/30',
    dot: 'bg-emerald-400',
    text: 'text-emerald-100',
  },
  ECONOMY: {
    pill: 'bg-amber-500/15 text-amber-200 border-amber-500/30',
    dot: 'bg-amber-400',
    text: 'text-amber-100',
  },
  POLITICS: {
    pill: 'bg-violet-500/15 text-violet-200 border-violet-500/30',
    dot: 'bg-violet-400',
    text: 'text-violet-100',
  },
  CLIMATE: {
    pill: 'bg-cyan-500/15 text-cyan-200 border-cyan-500/30',
    dot: 'bg-cyan-400',
    text: 'text-cyan-100',
  },
}

const topStories: Story[] = [
  {
    id: 'gaza',
    category: 'CONFLICT',
    title:
      'Gaza ceasefire framework collapses as talks stall in Cairo — regional tensions spike',
    source: 'Reuters',
    time: '2h ago',
    featured: true,
  },
  {
    id: 'saudi',
    category: 'DIPLOMACY',
    title:
      'India and Saudi Arabia sign 12‑point strategic partnership agreement in Riyadh',
    source: 'The Hindu',
    time: '6h ago',
  },
  {
    id: 'brics',
    category: 'ECONOMY',
    title:
      'BRICS nations agree to expand local currency trade settlement mechanism',
    source: 'Bloomberg',
    time: '8h ago',
  },
  {
    id: 'korea',
    category: 'POLITICS',
    title: 'South Korea holds snap election amid PM corruption scandal',
    source: 'AP',
    time: '1h ago',
  },
  {
    id: 'arctic',
    category: 'CLIMATE',
    title:
      'Arctic ice shelf monitoring report raises alarm — 14% faster melt than projected',
    source: 'Nature',
    time: '3h ago',
  },
]

const trending: TrendingItem[] = [
  {
    id: 't1',
    title: 'Russia announces partial withdrawal from Kharkiv region as talks resume',
    tag: 'CONFLICT',
    reads: '74k reads',
    ago: '45min ago',
    heat: 86,
  },
  {
    id: 't2',
    title: 'US‑China tech sanctions expanded to cover semiconductor equipment exports',
    tag: 'ECONOMY',
    reads: '61k reads',
    ago: '2h ago',
    heat: 72,
  },
  {
    id: 't3',
    title: 'Pakistan PM visits Beijing ahead of CPEC phase‑II talks',
    tag: 'DIPLOMACY',
    reads: '42k reads',
    ago: '4h ago',
    heat: 54,
  },
  {
    id: 't4',
    title: 'IMF warns of fiscal instability in 6 emerging market economies',
    tag: 'ECONOMY',
    reads: '38k reads',
    ago: '6h ago',
    heat: 49,
  },
  {
    id: 't5',
    title: 'Turkey and Greece hold first joint commission in 25 years',
    tag: 'DIPLOMACY',
    reads: '29k reads',
    ago: '9h ago',
    heat: 33,
  },
]

const regions = [
  { name: 'Asia Pacific', stories: 38, color: 'bg-emerald-400' },
  { name: 'Middle East', stories: 31, color: 'bg-rose-400' },
  { name: 'Americas', stories: 24, color: 'bg-violet-400' },
  { name: 'Africa', stories: 18, color: 'bg-amber-400' },
  { name: 'Europe', stories: 22, color: 'bg-cyan-400' },
]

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

function Pill({ category }: { category: Category }) {
  const s = categoryStyles[category]
  return (
    <div
      className={[
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide',
        s.pill,
      ].join(' ')}
    >
      <span className={['h-1.5 w-1.5 rounded-full', s.dot].join(' ')} />
      {category}
    </div>
  )
}

export function FeedPage() {
  const featured = topStories.find((s) => s.featured) ?? topStories[0]
  const side = topStories.filter((s) => s.id !== featured.id)

  return (
    <div className="space-y-10">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs font-semibold tracking-widest text-zinc-400">
            DASHBOARD
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-100 md:text-4xl">
            Top Stories
          </h1>
        </div>
        <button className="text-sm font-medium text-emerald-300 hover:text-emerald-200">
          See all →
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="relative overflow-hidden lg:col-span-2">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-transparent to-white/5" />
          <div className="relative p-6 md:p-8">
            <Pill category={featured.category} />
            <h2 className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-zinc-100 md:text-3xl">
              {featured.title}
            </h2>
            <div className="mt-4 flex items-center gap-3 text-sm text-zinc-400">
              <span>{featured.source}</span>
              <span className="h-1 w-1 rounded-full bg-white/20" />
              <span>{featured.time}</span>
            </div>
          </div>
        </Card>

        <div className="grid gap-5">
          {side.slice(0, 2).map((s) => (
            <Card key={s.id} className="p-5">
              <Pill category={s.category} />
              <h3 className="mt-3 text-base font-semibold leading-snug text-zinc-100">
                {s.title}
              </h3>
              <div className="mt-3 flex items-center gap-3 text-xs text-zinc-400">
                <span>{s.source}</span>
                <span className="h-1 w-1 rounded-full bg-white/20" />
                <span>{s.time}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="grid gap-5 lg:col-span-2 md:grid-cols-2">
          {side.slice(2).map((s, idx) => (
            <Card key={s.id} className="p-5">
              <div className="flex items-center justify-between">
                <Pill category={s.category} />
                <div className="text-xs font-semibold text-white/30">
                  {String(idx + 4).padStart(2, '0')}
                </div>
              </div>
              <h3 className="mt-3 text-base font-semibold leading-snug text-zinc-100">
                {s.title}
              </h3>
              <div className="mt-3 flex items-center gap-3 text-xs text-zinc-400">
                <span>{s.source}</span>
                <span className="h-1 w-1 rounded-full bg-white/20" />
                <span>{s.time}</span>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid gap-5">
          <Card className="p-5">
            <div className="flex items-end justify-between">
              <h3 className="text-lg font-semibold text-zinc-100">
                Trending Now
              </h3>
              <button className="text-sm font-medium text-emerald-300 hover:text-emerald-200">
                View all →
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {trending.map((t, idx) => {
                const s = categoryStyles[t.tag]
                return (
                  <div key={t.id} className="flex gap-3">
                    <div className="w-5 text-sm font-semibold text-white/40">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold leading-snug text-zinc-100">
                        {t.title}
                      </div>
                      <div className="mt-2 flex items-center gap-2 text-[11px] text-zinc-400">
                        <span
                          className={[
                            'rounded-full border px-2 py-0.5 font-semibold',
                            s.pill,
                          ].join(' ')}
                        >
                          {t.tag}
                        </span>
                        <span>{t.reads}</span>
                        <span className="h-1 w-1 rounded-full bg-white/20" />
                        <span>{t.ago}</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
                        <div
                          className={[
                            'h-1.5 rounded-full',
                            s.dot,
                            'opacity-80',
                          ].join(' ')}
                          style={{ width: `${t.heat}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-lg font-semibold text-zinc-100">By Region</h3>
            <div className="mt-4 space-y-4">
              {regions.map((r) => (
                <div key={r.name} className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-white/5" />
                  <div className="flex-1">
                    <div className="flex items-end justify-between">
                      <div className="text-sm font-semibold text-zinc-100">
                        {r.name}
                      </div>
                      <div className="text-xs text-zinc-400">
                        {r.stories} stories
                      </div>
                    </div>
                    <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
                      <div
                        className={['h-1.5 rounded-full', r.color].join(' ')}
                        style={{ width: `${(r.stories / 40) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-lg font-semibold text-zinc-100">
              Explore Features
            </h3>
            <div className="mt-4 grid gap-3">
              {[
                { label: 'Country Relations', hint: 'Compare any two nations' },
                { label: 'Active Conflicts', hint: 'Track wars & impacts' },
                { label: 'Global Data', hint: 'GDP, trade, alliances' },
              ].map((x) => (
                <button
                  key={x.label}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left hover:bg-white/10"
                >
                  <div>
                    <div className="text-sm font-semibold text-zinc-100">
                      {x.label}
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-400">
                      {x.hint}
                    </div>
                  </div>
                  <div className="text-zinc-400">→</div>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}


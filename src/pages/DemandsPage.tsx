import { useMemo, useState } from 'react';
import { ChevronRight, MapPin, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { DEMAND_CATEGORIES, SKILL_OPTIONS } from '../data/demands';
import { DemandCover } from '../components/StatusMeta';
import type { Demand, DemandCategory } from '../types';

interface DemandsPageProps {
  demands: Demand[];
  selectedCategory: DemandCategory | '全部';
  onChangeCategory: (category: DemandCategory | '全部') => void;
  onOpenDemand: (demandId: string) => void;
}

export function DemandsPage({
  demands,
  selectedCategory,
  onChangeCategory,
  onOpenDemand,
}: DemandsPageProps) {
  const [query, setQuery] = useState('');
  const [selectedMode, setSelectedMode] = useState<'全部' | '线下' | '线上'>('全部');
  const [selectedRegion, setSelectedRegion] = useState<string>('全部');
  const [selectedSkill, setSelectedSkill] = useState<string>('全部');
  const [selectedStatus, setSelectedStatus] = useState<'全部' | '招募中' | '进行中'>('全部');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const regions = useMemo(() => {
    const unique = Array.from(new Set(demands.map((d) => d.region)));
    return ['全部', ...unique];
  }, [demands]);

  const activeExtraFilterCount =
    (selectedMode !== '全部' ? 1 : 0) +
    (selectedRegion !== '全部' ? 1 : 0) +
    (selectedSkill !== '全部' ? 1 : 0) +
    (selectedStatus !== '全部' ? 1 : 0);

  const filteredDemands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return demands
      .filter((d) => {
        if (selectedCategory !== '全部' && d.category !== selectedCategory) return false;
        if (selectedMode !== '全部' && d.mode !== selectedMode) return false;
        if (selectedRegion !== '全部' && d.region !== selectedRegion) return false;
        if (selectedSkill !== '全部' && !d.skills.includes(selectedSkill)) return false;
        if (selectedStatus !== '全部' && d.status !== selectedStatus) return false;

        if (q) {
          const haystack = [
            d.title,
            d.summary,
            d.organization,
            d.category,
            d.region,
            d.skills.join(' '),
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
  }, [
    demands,
    query,
    selectedCategory,
    selectedMode,
    selectedRegion,
    selectedSkill,
    selectedStatus,
  ]);

  const resetAllFilters = () => {
    setQuery('');
    onChangeCategory('全部');
    setSelectedMode('全部');
    setSelectedRegion('全部');
    setSelectedSkill('全部');
    setSelectedStatus('全部');
  };

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="bg-white px-4 pb-3 pt-4">
        <h2 className="text-[19px] font-bold text-[#1F2329] [text-wrap:balance]">
          发现值得你参与的公益需求
        </h2>
        <p className="mt-1 text-xs text-[#6B7280]">
          每一份能力，都可能成为解决真实问题的力量。
        </p>

        {/* Search Input & Filter Toggle */}
        <div className="mt-3 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索需求标题、机构或所需技能"
              className="h-11 w-full rounded-xl border border-black/[0.08] bg-[#F7F5F2] pl-9 pr-8 text-[13px] text-[#1F2329] placeholder:text-[#9CA3AF] focus:border-[#D94E1F] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="清空搜索"
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#6B7280] hover:bg-black/5"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            className={`flex h-11 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition-colors ${
              filtersOpen || activeExtraFilterCount > 0
                ? 'border-[#D94E1F]/40 bg-[#FFF3EC] text-[#D94E1F]'
                : 'border-black/[0.08] bg-white text-[#374151]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="whitespace-nowrap">
              筛选{activeExtraFilterCount > 0 ? `(${activeExtraFilterCount})` : ''}
            </span>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
          {(['全部', ...DEMAND_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onChangeCategory(cat)}
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#D94E1F] text-white'
                    : 'bg-[#F3F1ED] text-[#525866] hover:text-[#1F2329]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Expandable Multi-Filter Panel */}
        {filtersOpen && (
          <div className="mt-3 space-y-3 rounded-xl border border-black/[0.06] bg-[#FAF9F7] p-3.5">
            <div>
              <p className="mb-1.5 text-[11px] font-medium text-[#6B7280]">参与方式</p>
              <div className="flex flex-wrap gap-1.5">
                {(['全部', '线下', '线上'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSelectedMode(m)}
                    className={`min-h-[32px] rounded-lg px-3 text-xs font-medium transition-colors ${
                      selectedMode === m
                        ? 'bg-[#1F2329] text-white'
                        : 'border border-black/[0.06] bg-white text-[#525866]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-[11px] font-medium text-[#6B7280]">需求状态</p>
              <div className="flex flex-wrap gap-1.5">
                {(['全部', '招募中', '进行中'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedStatus(st)}
                    className={`min-h-[32px] rounded-lg px-3 text-xs font-medium transition-colors ${
                      selectedStatus === st
                        ? 'bg-[#1F2329] text-white'
                        : 'border border-black/[0.06] bg-white text-[#525866]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#6B7280]">
                  所在地区
                </label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-2 text-xs text-[#1F2329] focus:border-[#D94E1F] focus:outline-none"
                >
                  {regions.map((r) => (
                    <option key={r} value={r}>
                      {r === '全部' ? '全部地区' : r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#6B7280]">
                  所需技能
                </label>
                <select
                  value={selectedSkill}
                  onChange={(e) => setSelectedSkill(e.target.value)}
                  className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-2 text-xs text-[#1F2329] focus:border-[#D94E1F] focus:outline-none"
                >
                  <option value="全部">全部技能</option>
                  {SKILL_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={resetAllFilters}
                className="flex items-center gap-1 text-xs text-[#6B7280] hover:text-[#1F2329]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>重置全部条件</span>
              </button>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="rounded-lg bg-[#D94E1F] px-3 py-1.5 text-xs font-medium text-white"
              >
                完成
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between px-4 py-2.5 text-xs text-[#6B7280] tabular-nums">
        <span>共找到 {filteredDemands.length} 项公益需求</span>
        {(query || selectedCategory !== '全部' || activeExtraFilterCount > 0) && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="font-medium text-[#D94E1F]"
          >
            清除筛选
          </button>
        )}
      </div>

      {/* Demand Cards */}
      <div className="space-y-3 px-4">
        {filteredDemands.length === 0 ? (
          <div className="rounded-2xl border border-black/[0.06] bg-white px-5 py-10 text-center">
            <p className="text-sm font-semibold text-[#1F2329]">暂无符合条件的公益需求</p>
            <p className="mt-1 text-xs text-[#6B7280]">
              尝试放宽筛选条件，或前往「发布」页提交你发现的社会需求线索。
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#D94E1F] px-4 text-xs font-medium text-white"
            >
              重置筛选条件
            </button>
          </div>
        ) : (
          filteredDemands.map((demand) => (
            <article
              key={demand.id}
              onClick={() => onOpenDemand(demand.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenDemand(demand.id);
                }
              }}
              className="cursor-pointer overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-transform active:scale-[0.99]"
            >
              {demand.isFeatured && (
                <DemandCover demand={demand} aspectClass="aspect-[16/8.5]" />
              )}
              <div className="p-4">
                <div className="flex items-center justify-between text-xs text-[#6B7280]">
                  <span>
                    {demand.category} · {demand.region} · {demand.mode}
                  </span>
                  <span
                    className={`font-medium ${
                      demand.status === '招募中' ? 'text-[#2D6A4F]' : 'text-[#1D5B79]'
                    }`}
                  >
                    {demand.status}
                  </span>
                </div>

                <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-[#1F2329]">
                  {demand.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[#525866]">
                  {demand.summary}
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-black/[0.05] pt-2.5 text-xs text-[#6B7280]">
                  <div className="min-w-0 flex-1 pr-2">
                    <p className="truncate text-[#525866]">
                      所需技能：{demand.skills.join(' / ')}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-[#6B7280]">
                      <MapPin className="h-3 w-3 shrink-0 text-[#9CA3AF]" />
                      <span className="truncate">{demand.organization}</span>
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

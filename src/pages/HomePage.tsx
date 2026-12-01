import {
  ArrowRight,
  ChevronRight,
  Clock,
  Compass,
  HandHeart,
  MapPin,
  Search,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { DEMAND_CATEGORIES } from '../data/demands';
import { DemandCover } from '../components/StatusMeta';
import type {
  ApplicationRecord,
  Demand,
  DemandCategory,
  LightbringerProfile,
  MatchedDemand,
} from '../types';

interface HomePageProps {
  demands: Demand[];
  profile: LightbringerProfile;
  profileReady: boolean;
  profilePercent: number;
  matchedDemands: MatchedDemand[];
  applications: ApplicationRecord[];
  onFindOpportunities: () => void;
  onDiscoverDemand: () => void;
  onSelectCategory: (category: DemandCategory) => void;
  onOpenDemand: (demandId: string) => void;
  onOpenProfile: () => void;
  onQuickApply: (demand: Demand) => void;
  onIgnoreInvite: (demandId: string) => void;
}

export function HomePage({
  demands,
  profile,
  profileReady,
  profilePercent,
  matchedDemands,
  applications,
  onFindOpportunities,
  onDiscoverDemand,
  onSelectCategory,
  onOpenDemand,
  onOpenProfile,
  onQuickApply,
  onIgnoreInvite,
}: HomePageProps) {
  const featuredDemand = demands.find((d) => d.isFeatured) ?? demands[0];
  const ongoingDemands = demands.filter((d) => d.id !== featuredDemand.id).slice(0, 3);
  const topInvite = matchedDemands[0] ?? null;

  const isApplied = (demandId: string) =>
    applications.some((a) => a.demandId === demandId && a.status !== 'withdrawn');

  return (
    <div className="space-y-6 pb-8">
      {/* 1. Top Brand Hero */}
      <section className="bg-gradient-to-b from-[#FFF6F0] via-[#FBF7F4] to-[#F7F5F2] px-4 pb-2 pt-5">
        <div className="mb-4">
          <p className="text-xs font-medium text-[#D94E1F]">连接真实社会需求与公众力量</p>
          <h2 className="mt-1 text-[22px] font-bold tracking-tight text-[#1F2329] [text-wrap:balance]">
            让需求被看见，让善意找到回应。
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-[#525866]">
            每个人都有可以贡献的时间、技能与善意。在这里，找到真正需要你的地方。
          </p>
        </div>

        {/* Primary Dual Entry Points */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onFindOpportunities}
            className="flex min-h-[82px] flex-col justify-between rounded-2xl bg-[#D94E1F] p-3.5 text-left text-white shadow-sm transition-transform active:scale-[0.98]"
          >
            <div className="flex items-center justify-between">
              <Search className="h-5 w-5 text-white/90" />
              <ArrowRight className="h-4 w-4 text-white/80" />
            </div>
            <div>
              <p className="text-[15px] font-semibold leading-snug">寻找公益机会</p>
              <p className="mt-0.5 text-[11px] text-white/85">浏览需求广场与精准匹配</p>
            </div>
          </button>

          <button
            type="button"
            onClick={onDiscoverDemand}
            className="flex min-h-[82px] flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-3.5 text-left text-[#1F2329] shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-transform active:scale-[0.98]"
          >
            <div className="flex items-center justify-between">
              <HandHeart className="h-5 w-5 text-[#D94E1F]" />
              <ArrowRight className="h-4 w-4 text-[#9CA3AF]" />
            </div>
            <div>
              <p className="text-[15px] font-semibold leading-snug">我发现了一个需求</p>
              <p className="mt-0.5 text-[11px] text-[#6B7280]">提交身边真实需求线索</p>
            </div>
          </button>
        </div>
      </section>

      {/* 2. 善意邀请 / 为你推荐 */}
      <section className="px-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#1F2329]">
              {topInvite ? '善意邀请 · 为你匹配' : '为你推荐'}
            </h3>
            <p className="text-xs text-[#6B7280]">
              {topInvite
                ? '根据你的点亮者档案发出的自主参与邀请'
                : '重点关注的社区一线志愿支持需求'}
            </p>
          </div>
          <button
            type="button"
            onClick={onFindOpportunities}
            className="flex min-h-[36px] items-center gap-0.5 text-xs font-medium text-[#D94E1F]"
          >
            <span>全部需求</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Personalized Kindness Invite Card (when profile is ready & matched) */}
        {topInvite && (
          <div className="mb-4 rounded-2xl border border-[#F5C6AE] bg-[#FFF9F5] p-4 shadow-[0_2px_12px_rgba(217,78,31,0.06)]">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 font-semibold text-[#D94E1F]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>收到一份善意邀请</span>
              </span>
              <span className="text-[#6B7280]">{topInvite.demand.mode}服务</span>
            </div>

            <h4 className="mt-2 text-[15px] font-semibold text-[#1F2329]">
              {topInvite.demand.title}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#525866]">
              匹配原因：{topInvite.matchReasons.join(' · ')}
            </p>
            <p className="mt-1.5 text-xs text-[#6B7280]">
              {topInvite.demand.organization} · {topInvite.demand.region}
            </p>

            <div className="mt-3.5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenDemand(topInvite.demand.id)}
                className="flex min-h-[40px] flex-1 items-center justify-center rounded-xl border border-black/10 bg-white px-3 text-xs font-medium text-[#1F2329] transition-colors hover:bg-black/[0.02]"
              >
                查看详情
              </button>
              {isApplied(topInvite.demand.id) ? (
                <button
                  type="button"
                  onClick={() => onOpenDemand(topInvite.demand.id)}
                  className="flex min-h-[40px] flex-1 items-center justify-center rounded-xl bg-[#EAF3EE] px-3 text-xs font-medium text-[#2D6A4F]"
                >
                  已报名 · 查看进度
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onQuickApply(topInvite.demand)}
                  className="flex min-h-[40px] flex-1 items-center justify-center rounded-xl bg-[#D94E1F] px-3 text-xs font-medium text-white transition-colors hover:bg-[#C44419]"
                >
                  自主报名
                </button>
              )}
              <button
                type="button"
                onClick={() => onIgnoreInvite(topInvite.demand.id)}
                className="flex min-h-[40px] items-center justify-center px-2.5 text-xs text-[#6B7280] hover:text-[#1F2329]"
              >
                忽略
              </button>
            </div>
          </div>
        )}

        {/* Featured Core Case Card: 社区数字助老志愿者招募 */}
        <article
          onClick={() => onOpenDemand(featuredDemand.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenDemand(featuredDemand.id);
            }
          }}
          className="cursor-pointer overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-transform active:scale-[0.99]"
        >
          <DemandCover demand={featuredDemand} aspectClass="aspect-[16/9]" />
          <div className="p-4">
            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>
                {featuredDemand.category} · {featuredDemand.mode}
              </span>
              <span className="font-medium text-[#2D6A4F]">{featuredDemand.status}</span>
            </div>

            <h4 className="mt-1.5 text-[16px] font-semibold leading-snug text-[#1F2329]">
              {featuredDemand.title}
            </h4>
            <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#525866]">
              {featuredDemand.summary}
            </p>

            <div className="mt-3 space-y-1.5 border-t border-black/[0.05] pt-3 text-xs text-[#525866]">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
                <span className="truncate">
                  {featuredDemand.organization} · {featuredDemand.region}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
                <span className="truncate">{featuredDemand.timeRequirement}</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <p className="truncate text-xs text-[#6B7280]">
                所需技能：{featuredDemand.skills.join(' / ')}
              </p>
              <span className="ml-2 shrink-0 text-xs font-medium text-[#D94E1F]">
                查看详情 →
              </span>
            </div>
          </div>
        </article>

        {/* Prompt to complete Lightbringer Profile if not ready or paused */}
        {!profileReady && (
          <button
            type="button"
            onClick={onOpenProfile}
            className="mt-3 flex min-h-[52px] w-full items-center justify-between rounded-2xl border border-black/[0.06] bg-white px-4 py-3 text-left transition-colors hover:bg-[#FAF9F7]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E8] text-[#D94E1F]">
                <UserCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13px] font-semibold text-[#1F2329]">
                  完善「点亮者档案」，开启需求匹配
                </p>
                <p className="text-xs text-[#6B7280] tabular-nums">
                  当前完善度 {profilePercent}% · 登记技能后可接收善意邀请
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
          </button>
        )}

        {profileReady && profile.pauseInvites && (
          <button
            type="button"
            onClick={onOpenProfile}
            className="mt-3 flex min-h-[48px] w-full items-center justify-between rounded-2xl border border-black/[0.06] bg-white px-4 py-2.5 text-left"
          >
            <span className="text-xs text-[#6B7280]">
              你已暂停接收主动匹配邀请，可随时在档案中恢复
            </span>
            <span className="text-xs font-medium text-[#D94E1F] whitespace-nowrap">去设置</span>
          </button>
        )}
      </section>

      {/* 3. 公益需求分类 */}
      <section className="px-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold text-[#1F2329]">公益需求分类</h3>
          <span className="text-xs text-[#6B7280]">按领域筛选参与</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {DEMAND_CATEGORIES.map((category, idx) => (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`flex min-h-[48px] items-center justify-between rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#D94E1F]/40 hover:bg-[#FFF9F5] ${
                idx === DEMAND_CATEGORIES.length - 1 ? 'col-span-2' : ''
              }`}
            >
              <span className="text-[13px] font-medium text-[#1F2329]">{category}</span>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
            </button>
          ))}
        </div>
      </section>

      {/* 4. 善意正在发生 */}
      <section className="px-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#1F2329]">善意正在发生</h3>
            <p className="text-xs text-[#6B7280]">平台上正在招募与开展的公益需求</p>
          </div>
          <button
            type="button"
            onClick={onFindOpportunities}
            className="flex min-h-[36px] items-center gap-0.5 text-xs font-medium text-[#D94E1F]"
          >
            <span>查看更多</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {ongoingDemands.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenDemand(item.id)}
              className="flex w-full items-start justify-between gap-3 rounded-2xl border border-black/[0.06] bg-white p-3.5 text-left transition-colors hover:bg-[#FAF9F7]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B7280]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.mode}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#2D6A4F]">{item.status}</span>
                </div>
                <h4 className="mt-1 truncate text-[14px] font-semibold text-[#1F2329]">
                  {item.title}
                </h4>
                <p className="mt-1 line-clamp-1 text-xs text-[#6B7280]">{item.organization}</p>
              </div>
              <ChevronRight className="mt-3 h-4 w-4 shrink-0 text-[#9CA3AF]" />
            </button>
          ))}
        </div>
      </section>

      {/* 5. 产品价值介绍 */}
      <section className="px-4">
        <div className="rounded-2xl border border-black/[0.06] bg-white p-4">
          <div className="mb-3 flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#D94E1F]" />
            <h3 className="text-sm font-semibold text-[#1F2329]">善意雷达如何连接需求与行动</h3>
          </div>
          <div className="space-y-3 divide-y divide-black/[0.05]">
            <div className="pt-1">
              <p className="text-[13px] font-semibold text-[#1F2329]">01. 发现需求</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#525866]">
                让身边真实、具体的公益需求被看见，经核实与机构承接后进入公共需求池。
              </p>
            </div>
            <div className="pt-3">
              <p className="text-[13px] font-semibold text-[#1F2329]">02. 匹配善意</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#525866]">
                让个人的时间、技能与需求找到彼此，不强制派单，由点亮者自主决定参与。
              </p>
            </div>
            <div className="pt-3">
              <p className="text-[13px] font-semibold text-[#1F2329]">03. 行动反馈</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#525866]">
                由公益机构组织保障与验收，让每一次帮助都有真实的结果记录。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

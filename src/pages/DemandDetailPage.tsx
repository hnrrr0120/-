import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Share2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { DemandCover, getApplicationStatusMeta } from '../components/StatusMeta';
import type { ApplicationRecord, ApplicationStatus, Demand } from '../types';

interface DemandDetailPageProps {
  demand: Demand;
  profileReady: boolean;
  missingFields: string[];
  application: ApplicationRecord | undefined;
  onShareDemand: (demand: Demand) => void;
  onApply: (demand: Demand) => void;
  onGoToProfile: (returnToDemandId: string) => void;
  onWithdrawApplication: (appId: string) => void;
  onAdvanceDemoApplication: (appId: string) => void;
  onOpenMyRecords: () => void;
}

function getDemoActionLabel(status: ApplicationStatus): string | null {
  switch (status) {
    case 'pending_review':
      return '演示机构确认报名';
    case 'confirmed':
      return '模拟任务进入执行中';
    case 'in_progress':
      return '模拟我已完成公益服务';
    case 'pending_completion':
      return '演示机构确认服务完成';
    default:
      return null;
  }
}

export function DemandDetailPage({
  demand,
  profileReady,
  missingFields,
  application,
  onShareDemand,
  onApply,
  onGoToProfile,
  onWithdrawApplication,
  onAdvanceDemoApplication,
  onOpenMyRecords,
}: DemandDetailPageProps) {
  const [needProfileSheet, setNeedProfileSheet] = useState(false);

  const handlePrimaryApply = () => {
    if (!profileReady) {
      setNeedProfileSheet(true);
      return;
    }
    onApply(demand);
  };

  const activeApp = application && application.status !== 'withdrawn' ? application : undefined;
  const statusMeta = activeApp ? getApplicationStatusMeta(activeApp.status) : null;
  const nextDemoLabel = activeApp ? getDemoActionLabel(activeApp.status) : null;

  return (
    <div className="relative flex min-h-full flex-col bg-[#F7F5F2]">
      {/* Scrollable Content */}
      <div className="flex-1 space-y-4 pb-24">
        {/* Top Cover */}
        <DemandCover demand={demand} aspectClass="aspect-[16/9]" />

        {/* 1. Basic Info Card */}
        <section className="mx-4 -mt-3 relative z-10 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <div className="flex items-center justify-between text-xs text-[#6B7280]">
            <span>
              {demand.category} · {demand.mode}
            </span>
            <span className="font-medium text-[#2D6A4F]">{demand.status}</span>
          </div>

          <h2 className="mt-1.5 text-[18px] font-bold leading-snug text-[#1F2329]">
            {demand.title}
          </h2>

          <div className="mt-3 space-y-2 border-t border-black/[0.05] pt-3 text-xs text-[#525866]">
            <div className="flex items-start gap-2">
              <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
              <span>发布机构：{demand.organization}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
              <span>
                地点：{demand.region}（{demand.location}）
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
              <span>时间：{demand.timeRequirement}</span>
            </div>
          </div>
        </section>

        {/* Active Application Status & Prototype Demo Simulation */}
        {activeApp && statusMeta && (
          <section className="mx-4 rounded-2xl border border-black/[0.06] bg-white p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <statusMeta.Icon className={`h-4 w-4 shrink-0 ${statusMeta.textColor}`} />
                <span className={`text-sm font-semibold ${statusMeta.textColor}`}>
                  {statusMeta.label}
                </span>
              </div>
              <span className="text-[11px] text-[#6B7280] tabular-nums">
                更新于 {activeApp.updatedAt}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#525866]">{statusMeta.desc}</p>

            {activeApp.orgFeedback && (
              <div className="mt-3 rounded-xl bg-[#EAF3EE] p-3 text-xs text-[#2D6A4F]">
                <p className="font-semibold">机构反馈（原型演示数据）</p>
                <p className="mt-1 leading-relaxed">{activeApp.orgFeedback}</p>
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-black/[0.05] pt-3">
              {nextDemoLabel && (
                <button
                  type="button"
                  onClick={() => onAdvanceDemoApplication(activeApp.id)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-black/10 bg-[#FAF9F7] px-3 text-xs font-medium text-[#374151] transition-colors hover:bg-[#F3F1ED]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#D94E1F]" />
                  <span>{nextDemoLabel}（原型演示功能）</span>
                </button>
              )}

              {activeApp.status === 'pending_review' && (
                <button
                  type="button"
                  onClick={() => onWithdrawApplication(activeApp.id)}
                  className="inline-flex min-h-[36px] items-center rounded-lg px-2.5 text-xs text-[#6B7280] hover:text-[#1F2329]"
                >
                  退出报名
                </button>
              )}

              {activeApp.status === 'completed' && (
                <button
                  type="button"
                  onClick={onOpenMyRecords}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#EAF3EE] px-3 text-xs font-medium text-[#2D6A4F]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>查看我的公益行动记录 →</span>
                </button>
              )}
            </div>
            <p className="mt-2 text-[11px] text-[#9CA3AF]">
              说明：上述状态切换为原型演示功能，仅用于体验机构审核与服务确认流程，不代表真实机构已审核。
            </p>
          </section>
        )}

        {/* 2. Demand Background */}
        <section className="mx-4 rounded-2xl border border-black/[0.06] bg-white p-4">
          <h3 className="text-[15px] font-semibold text-[#1F2329]">需求背景</h3>
          <p className="mt-2 text-[13px] leading-relaxed text-[#525866]">{demand.background}</p>
        </section>

        {/* 3. Service Contents */}
        <section className="mx-4 rounded-2xl border border-black/[0.06] bg-white p-4">
          <h3 className="text-[15px] font-semibold text-[#1F2329]">具体服务内容</h3>
          <div className="mt-3 space-y-2.5">
            {demand.serviceContents.map((content, idx) => (
              <div
                key={content}
                className="flex items-start gap-2.5 rounded-xl bg-[#FAF8F5] p-3 text-[13px] leading-relaxed text-[#374151]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white text-[11px] font-semibold text-[#D94E1F] tabular-nums shadow-2xs">
                  {idx + 1}
                </span>
                <span>{content}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Participation Requirements & Organization Guarantee */}
        <section className="mx-4 rounded-2xl border border-black/[0.06] bg-white p-4">
          <h3 className="text-[15px] font-semibold text-[#1F2329]">参与要求与组织保障</h3>
          <dl className="mt-3 space-y-2.5 text-[13px]">
            <div className="flex justify-between gap-4 border-b border-black/[0.04] pb-2">
              <dt className="shrink-0 text-[#6B7280]">所需技能</dt>
              <dd className="text-right font-medium text-[#1F2329]">{demand.skills.join('、')}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-black/[0.04] pb-2">
              <dt className="shrink-0 text-[#6B7280]">参与时间</dt>
              <dd className="text-right text-[#374151]">{demand.timeRequirement}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-black/[0.04] pb-2">
              <dt className="shrink-0 text-[#6B7280]">服务方式</dt>
              <dd className="text-right text-[#374151]">{demand.mode}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-black/[0.04] pb-2">
              <dt className="shrink-0 text-[#6B7280]">服务对象</dt>
              <dd className="text-right text-[#374151]">{demand.targetGroup}</dd>
            </div>
            <div className="border-b border-black/[0.04] pb-2">
              <dt className="text-[#6B7280]">参与要求</dt>
              <dd className="mt-1 space-y-1 text-[#374151]">
                {demand.requirements.map((req) => (
                  <p key={req}>· {req}</p>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[#6B7280]">组织保障</dt>
              <dd className="mt-1 leading-relaxed text-[#374151]">{demand.orgGuarantee}</dd>
            </div>
          </dl>
        </section>

        {/* 5. Safety Boundary */}
        <section className="mx-4 rounded-2xl border border-[#DCE8E0] bg-[#F3F8F5] p-4">
          <div className="flex items-center gap-2 text-[#2D6A4F]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <h3 className="text-sm font-semibold">服务安全边界与隐私保护</h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#365947]">{demand.safetyBoundary}</p>
        </section>
      </div>

      {/* Fixed Sticky Bottom CTA Bar */}
      <div className="sticky bottom-0 z-20 shrink-0 border-t border-black/[0.06] bg-white/95 px-4 py-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onShareDemand(demand)}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-white px-4 text-[13px] font-medium text-[#1F2329] transition-colors hover:bg-[#FAF9F7]"
          >
            <Share2 className="h-4 w-4 text-[#525866]" />
            <span className="whitespace-nowrap">分享需求</span>
          </button>

          {activeApp ? (
            <button
              type="button"
              onClick={() => {
                if (nextDemoLabel) {
                  onAdvanceDemoApplication(activeApp.id);
                } else {
                  onOpenMyRecords();
                }
              }}
              className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#2D6A4F] px-4 text-sm font-medium text-white transition-colors hover:bg-[#245740]"
            >
              {activeApp.status === 'pending_review'
                ? '已提交报名，等待机构确认'
                : activeApp.status === 'completed'
                  ? '已完成 · 查看公益记录'
                  : statusMeta?.label}
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePrimaryApply}
              className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#D94E1F] px-4 text-sm font-semibold text-white shadow-sm transition-transform active:scale-[0.98]"
            >
              我要报名
            </button>
          )}
        </div>
      </div>

      {/* Prompt Bottom Sheet when Profile is Incomplete */}
      {needProfileSheet && (
        <div className="absolute inset-0 z-40 flex flex-col justify-end bg-black/45 backdrop-blur-[1px]">
          <div
            className="flex-1"
            onClick={() => setNeedProfileSheet(false)}
            aria-hidden="true"
          />
          <div className="rounded-t-2xl bg-white px-5 pb-6 pt-4 shadow-2xl">
            <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-black/15" />
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E8] text-[#D94E1F]">
                <UserCheck className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#1F2329]">
                  先完善「点亮者档案」，再提交报名
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#525866]">
                  为了让公益机构更准确地了解你的技能与可用时间，请先补充档案信息，保存后即可一键返回完成报名。
                </p>
              </div>
            </div>

            {missingFields.length > 0 && (
              <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#FAF8F5] px-3 py-2.5 text-xs text-[#6B7280]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#D94E1F]" />
                <span>待完善项：{missingFields.join('、')}</span>
              </div>
            )}

            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setNeedProfileSheet(false)}
                className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-black/10 text-xs font-medium text-[#525866]"
              >
                稍后再说
              </button>
              <button
                type="button"
                onClick={() => {
                  setNeedProfileSheet(false);
                  onGoToProfile(demand.id);
                }}
                className="flex min-h-[44px] flex-[1.6] items-center justify-center rounded-xl bg-[#D94E1F] text-sm font-medium text-white"
              >
                去完善点亮者档案
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

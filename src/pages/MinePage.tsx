import { useState } from 'react';
import {
  Award,
  ChevronRight,
  ClipboardList,
  FileSearch,
  RotateCcw,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { AVATAR_IMAGE } from '../data/demands';
import { getApplicationStatusMeta } from '../components/StatusMeta';
import type {
  ActionRecord,
  ApplicationRecord,
  ApplicationStatus,
  DemandClue,
  LightbringerProfile,
} from '../types';

interface MinePageProps {
  profile: LightbringerProfile;
  profilePercent: number;
  applications: ApplicationRecord[];
  clues: DemandClue[];
  records: ActionRecord[];
  onOpenProfile: () => void;
  onOpenMyApplications: () => void;
  onOpenMyClues: () => void;
  onOpenMyRecords: () => void;
  onTogglePauseInvites: () => void;
  onResetDemo: () => void;
}

export function MinePage({
  profile,
  profilePercent,
  applications,
  clues,
  records,
  onOpenProfile,
  onOpenMyApplications,
  onOpenMyClues,
  onOpenMyRecords,
  onTogglePauseInvites,
  onResetDemo,
}: MinePageProps) {
  const [avatarError, setAvatarError] = useState(false);

  const activeAppsCount = applications.filter((a) => a.status !== 'withdrawn').length;
  const latestActiveApp = applications.find((a) => a.status !== 'withdrawn');
  const latestAppMeta = latestActiveApp ? getApplicationStatusMeta(latestActiveApp.status) : null;

  return (
    <div className="space-y-4 bg-[#F7F5F2] pb-8">
      {/* User Identity Card */}
      <section className="bg-white px-4 pb-5 pt-5">
        <div className="flex items-center gap-3.5">
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-black/[0.06] bg-[#FFF0E8]">
            {!avatarError ? (
              <img
                src={AVATAR_IMAGE}
                alt="点亮者头像"
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-base font-bold text-[#D94E1F]">
                {(profile.nickname || '点').slice(0, 1)}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-[17px] font-bold text-[#1F2329]">
                {profile.nickname.trim() || '点亮者（待完善昵称）'}
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-[#6B7280] tabular-nums">
              {profile.region || '未设置地区'} · 点亮者档案完善度 {profilePercent}%
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenProfile}
            className="min-h-[36px] shrink-0 rounded-xl border border-black/10 px-3 text-xs font-medium text-[#1F2329] hover:bg-[#FAF9F7]"
          >
            编辑档案
          </button>
        </div>

        {/* Summary Metrics */}
        <div className="mt-4 grid grid-cols-3 divide-x divide-black/[0.06] rounded-2xl bg-[#FAF8F5] py-3">
          <button
            type="button"
            onClick={onOpenMyApplications}
            className="flex flex-col items-center justify-center"
          >
            <span className="text-lg font-bold text-[#1F2329] tabular-nums">
              {activeAppsCount}
            </span>
            <span className="mt-0.5 text-[11px] text-[#6B7280]">我的报名</span>
          </button>
          <button
            type="button"
            onClick={onOpenMyClues}
            className="flex flex-col items-center justify-center"
          >
            <span className="text-lg font-bold text-[#1F2329] tabular-nums">{clues.length}</span>
            <span className="mt-0.5 text-[11px] text-[#6B7280]">需求线索</span>
          </button>
          <button
            type="button"
            onClick={onOpenMyRecords}
            className="flex flex-col items-center justify-center"
          >
            <span className="text-lg font-bold text-[#1F2329] tabular-nums">{records.length}</span>
            <span className="mt-0.5 text-[11px] text-[#6B7280]">行动记录</span>
          </button>
        </div>
      </section>

      {/* Latest Active Application Quick Banner */}
      {latestActiveApp && latestAppMeta && (
        <section className="px-4">
          <button
            type="button"
            onClick={onOpenMyApplications}
            className="flex w-full items-center justify-between rounded-2xl border border-[#F5C6AE] bg-[#FFF9F5] p-3.5 text-left"
          >
            <div className="min-w-0 flex-1 pr-2">
              <p className="text-[11px] font-medium text-[#D94E1F]">
                最近报名 · {latestAppMeta.label}
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold text-[#1F2329]">
                {latestActiveApp.demandTitle}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#D94E1F]" />
          </button>
        </section>
      )}

      {/* Navigation Rows */}
      <section className="px-4">
        <div className="divide-y divide-black/[0.05] overflow-hidden rounded-2xl border border-black/[0.06] bg-white">
          <button
            type="button"
            onClick={onOpenProfile}
            className="flex min-h-[58px] w-full items-center justify-between px-4 text-left transition-colors hover:bg-[#FAF9F7]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E8] text-[#D94E1F]">
                <UserCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#1F2329]">点亮者档案</p>
                <p className="text-xs text-[#6B7280] tabular-nums">
                  {profile.skills.length > 0
                    ? `已登记 ${profile.skills.length} 项技能 · 完善度 ${profilePercent}%`
                    : '登记时间、技能与公益意愿'}
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#9CA3AF]" />
          </button>

          <button
            type="button"
            onClick={onOpenMyApplications}
            className="flex min-h-[58px] w-full items-center justify-between px-4 text-left transition-colors hover:bg-[#FAF9F7]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDF5F9] text-[#1D5B79]">
                <ClipboardList className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#1F2329]">我的报名</p>
                <p className="text-xs text-[#6B7280] tabular-nums">
                  查看报名审核、机构确认与服务状态（{activeAppsCount}）
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#9CA3AF]" />
          </button>

          <button
            type="button"
            onClick={onOpenMyClues}
            className="flex min-h-[58px] w-full items-center justify-between px-4 text-left transition-colors hover:bg-[#FAF9F7]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF6E9] text-[#9A5B13]">
                <FileSearch className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#1F2329]">我的需求线索</p>
                <p className="text-xs text-[#6B7280] tabular-nums">
                  查看提交的需求线索及审核状态（{clues.length}）
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#9CA3AF]" />
          </button>

          <button
            type="button"
            onClick={onOpenMyRecords}
            className="flex min-h-[58px] w-full items-center justify-between px-4 text-left transition-colors hover:bg-[#FAF9F7]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF3EE] text-[#2D6A4F]">
                <Award className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#1F2329]">我的公益行动记录</p>
                <p className="text-xs text-[#6B7280] tabular-nums">
                  经机构确认的服务记录与反馈（{records.length}）
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#9CA3AF]" />
          </button>
        </div>
      </section>

      {/* Invite Toggle & Prototype Reset */}
      <section className="space-y-3 px-4">
        <div className="flex items-center justify-between rounded-2xl border border-black/[0.06] bg-white px-4 py-3.5">
          <div>
            <p className="text-sm font-medium text-[#1F2329]">暂停接收匹配邀请</p>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              开启后首页与档案页将暂停展示主动邀请
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={profile.pauseInvites}
            onClick={onTogglePauseInvites}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              profile.pauseInvites ? 'bg-[#D94E1F]' : 'bg-black/15'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                profile.pauseInvites ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <button
          type="button"
          onClick={onResetDemo}
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl border border-black/[0.06] bg-white px-4 text-xs font-medium text-[#6B7280] hover:text-[#1F2329]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>重置原型演示数据（恢复初始状态）</span>
        </button>

        <p className="px-2 text-center text-[11px] leading-relaxed text-[#9CA3AF]">
          善意雷达产品原型 · 所有机构、需求与行动记录均为演示数据，保存在浏览器本地。
        </p>
      </section>
    </div>
  );
}

/* ---------------- Secondary Subpage: My Applications ---------------- */

function getNextStepLabel(status: ApplicationStatus): string | null {
  switch (status) {
    case 'pending_review':
      return '演示机构确认报名';
    case 'confirmed':
      return '模拟任务进入执行中';
    case 'in_progress':
      return '模拟完成公益服务';
    case 'pending_completion':
      return '演示机构确认服务完成';
    default:
      return null;
  }
}

export function MyApplicationsPage({
  applications,
  onOpenDemand,
  onWithdrawApplication,
  onAdvanceDemoApplication,
  onOpenMyRecords,
}: {
  applications: ApplicationRecord[];
  onOpenDemand: (demandId: string) => void;
  onWithdrawApplication: (appId: string) => void;
  onAdvanceDemoApplication: (appId: string) => void;
  onOpenMyRecords: () => void;
}) {
  return (
    <div className="space-y-4 bg-[#F7F5F2] p-4 pb-10">
      <div className="rounded-xl border border-black/[0.06] bg-white p-3 text-xs leading-relaxed text-[#6B7280]">
        说明：下方「演示机构确认」用于模拟公益机构的审核与验收流转，仅作原型交互展示，不代表真实机构已完成审核。
      </div>

      {applications.length === 0 ? (
        <div className="rounded-2xl border border-black/[0.06] bg-white px-5 py-10 text-center">
          <p className="text-sm font-semibold text-[#1F2329]">暂无报名记录</p>
          <p className="mt-1 text-xs text-[#6B7280]">
            前往「首页」或「需求广场」查看公益需求并提交报名。
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {applications.map((app) => {
            const meta = getApplicationStatusMeta(app.status);
            const nextLabel = getNextStepLabel(app.status);
            return (
              <div
                key={app.id}
                className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-1 font-semibold">
                    <meta.Icon className={`h-3.5 w-3.5 ${meta.textColor}`} />
                    <span className={meta.textColor}>{meta.label}</span>
                  </span>
                  <span className="text-[#9CA3AF] tabular-nums">{app.appliedAt}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDemand(app.demandId)}
                  className="mt-2 flex w-full items-center justify-between text-left"
                >
                  <div className="min-w-0 flex-1 pr-2">
                    <h3 className="truncate text-[15px] font-semibold text-[#1F2329]">
                      {app.demandTitle}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6B7280]">
                      {app.organization} · {app.category} · {app.mode}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
                </button>

                <p className="mt-2 text-xs text-[#525866]">{meta.desc}</p>

                {app.orgFeedback && (
                  <div className="mt-2.5 rounded-xl bg-[#EAF3EE] p-2.5 text-xs text-[#2D6A4F]">
                    机构反馈（演示）：{app.orgFeedback}
                  </div>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-black/[0.05] pt-3">
                  {nextLabel && (
                    <button
                      type="button"
                      onClick={() => onAdvanceDemoApplication(app.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-black/10 bg-[#FAF9F7] px-3 text-xs font-medium text-[#374151] hover:bg-[#F3F1ED]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#D94E1F]" />
                      <span>{nextLabel}（原型演示）</span>
                    </button>
                  )}

                  {app.status === 'pending_review' && (
                    <button
                      type="button"
                      onClick={() => onWithdrawApplication(app.id)}
                      className="inline-flex min-h-[36px] items-center px-2.5 text-xs text-[#6B7280] hover:text-[#1F2329]"
                    >
                      退出报名
                    </button>
                  )}

                  {app.status === 'completed' && (
                    <button
                      type="button"
                      onClick={onOpenMyRecords}
                      className="inline-flex min-h-[36px] items-center rounded-lg bg-[#EAF3EE] px-3 text-xs font-medium text-[#2D6A4F]"
                    >
                      查看行动记录 →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------------- Secondary Subpage: My Clues ---------------- */

export function MyCluesPage({ clues }: { clues: DemandClue[] }) {
  return (
    <div className="space-y-4 bg-[#F7F5F2] p-4 pb-10">
      <div className="rounded-xl border border-black/[0.06] bg-white p-3 text-xs leading-relaxed text-[#6B7280]">
        个人提交的需求线索须经平台核实后方可进入公开需求池；公益机构提交的正式需求需审核组织保障能力。
      </div>

      {clues.length === 0 ? (
        <div className="rounded-2xl border border-black/[0.06] bg-white px-5 py-10 text-center">
          <p className="text-sm font-semibold text-[#1F2329]">暂未提交需求线索</p>
          <p className="mt-1 text-xs text-[#6B7280]">
            点击底部「发布」Tab，即可提交身边发现的社会需求或机构需求。
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {clues.map((clue) => (
            <div
              key={clue.id}
              className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6B7280]">
                  {clue.kind === 'personal_clue' ? '个人需求线索' : '机构正式需求'} ·{' '}
                  {clue.category}
                </span>
                <span className="font-semibold text-[#9A5B13]">{clue.status}</span>
              </div>

              <h3 className="mt-1.5 text-[15px] font-semibold text-[#1F2329]">{clue.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#525866]">{clue.description}</p>

              <div className="mt-2.5 space-y-1 border-t border-black/[0.05] pt-2.5 text-xs text-[#6B7280]">
                <p>地点：{clue.location}</p>
                {clue.kind === 'personal_clue' && clue.source && (
                  <p>线索来源：{clue.source}</p>
                )}
                {clue.kind === 'org_demand' && clue.orgName && (
                  <p>发布机构：{clue.orgName}</p>
                )}
                {clue.attachmentNames && clue.attachmentNames.length > 0 && (
                  <p>补充材料：{clue.attachmentNames.join('、')}</p>
                )}
                <p className="tabular-nums text-[11px] text-[#9CA3AF]">
                  提交时间：{clue.submittedAt}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- Secondary Subpage: My Action Records ---------------- */

export function MyRecordsPage({ records }: { records: ActionRecord[] }) {
  return (
    <div className="space-y-4 bg-[#F7F5F2] p-4 pb-10">
      <div className="rounded-xl border border-[#F3D8C8] bg-[#FFF8F4] p-3 text-xs leading-relaxed text-[#7C3A1E]">
        原型提示：以下展示的所有公益行动记录均为「原型演示数据」，用于完整展示需求反馈闭环，不代表真实公益服务已经发生。
      </div>

      {records.length === 0 ? (
        <div className="rounded-2xl border border-black/[0.06] bg-white px-5 py-10 text-center">
          <p className="text-sm font-semibold text-[#1F2329]">暂无公益行动记录</p>
          <p className="mt-1 text-xs text-[#6B7280]">
            报名参与公益需求并经演示机构确认完成后，将自动生成行动记录。
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map((rec) => (
            <article
              key={rec.id}
              className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6B7280]">{rec.category}</span>
                <span className="font-medium text-[#2D6A4F]">原型演示数据 · 已确认</span>
              </div>

              <h3 className="mt-1.5 text-[16px] font-semibold text-[#1F2329]">{rec.title}</h3>

              <dl className="mt-3 space-y-1.5 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="shrink-0 text-[#6B7280]">组织机构</dt>
                  <dd className="text-right text-[#374151]">{rec.organization}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="shrink-0 text-[#6B7280]">服务时间</dt>
                  <dd className="text-right text-[#374151] tabular-nums">{rec.serviceTime}</dd>
                </div>
                <div className="pt-1">
                  <dt className="text-[#6B7280]">个人贡献内容</dt>
                  <dd className="mt-1 leading-relaxed text-[#374151]">{rec.contribution}</dd>
                </div>
              </dl>

              <div className="mt-3 rounded-xl bg-[#EAF3EE] p-3 text-xs text-[#2D6A4F]">
                <p className="font-semibold">机构反馈（原型演示）</p>
                <p className="mt-1 leading-relaxed">「{rec.orgFeedback}」</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

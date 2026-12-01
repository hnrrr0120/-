import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  AVAILABLE_TIME_OPTIONS,
  OFFLINE_RANGE_OPTIONS,
  PRESET_DEMO_PROFILE,
  REGION_OPTIONS,
  SKILL_OPTIONS,
  WEEKLY_HOURS_OPTIONS,
  WILLINGNESS_OPTIONS,
  calculateProfileCompleteness,
} from '../data/demands';
import type {
  ApplicationRecord,
  Demand,
  LightbringerProfile,
  MatchedDemand,
  ParticipationMode,
} from '../types';

interface ProfilePageProps {
  profile: LightbringerProfile;
  matchedDemands: MatchedDemand[];
  ignoredInvitesCount: number;
  applications: ApplicationRecord[];
  returnToDemand?: Demand;
  onSaveProfile: (next: LightbringerProfile) => void;
  onReturnToDemand: (demandId: string) => void;
  onOpenDemand: (demandId: string) => void;
  onQuickApply: (demand: Demand) => void;
  onIgnoreInvite: (demandId: string) => void;
  onRestoreInvites: () => void;
}

export function ProfilePage({
  profile,
  matchedDemands,
  ignoredInvitesCount,
  applications,
  returnToDemand,
  onSaveProfile,
  onReturnToDemand,
  onOpenDemand,
  onQuickApply,
  onIgnoreInvite,
  onRestoreInvites,
}: ProfilePageProps) {
  const [draft, setDraft] = useState<LightbringerProfile>(profile);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(profile);
  }, [profile]);

  const draftStats = calculateProfileCompleteness(draft);

  const toggleArrayValue = (key: 'skills' | 'availableTime' | 'willingness', val: string) => {
    setDraft((prev) => {
      const list = prev[key];
      const next = list.includes(val) ? list.filter((i) => i !== val) : [...list, val];
      return { ...prev, [key]: next };
    });
    setSavedNotice(false);
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleFillPreset = () => {
    setDraft({
      ...PRESET_DEMO_PROFILE,
      pauseInvites: draft.pauseInvites,
    });
    setErrors({});
    setSavedNotice(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!draft.nickname.trim()) nextErrors.nickname = '请填写你的昵称或称呼';
    if (!draft.region.trim()) nextErrors.region = '请选择所在地区';
    if (draft.skills.length === 0) nextErrors.skills = '请至少选择 1 项可贡献的技能';
    if (draft.availableTime.length === 0) nextErrors.availableTime = '请至少选择 1 个可用时段';
    if (!draft.preferredMode) nextErrors.preferredMode = '请选择偏好的参与方式';
    if (draft.willingness.length === 0) nextErrors.willingness = '请至少选择 1 项公益意愿';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSavedNotice(false);
      return;
    }

    onSaveProfile(draft);
    setErrors({});
    setSavedNotice(true);
  };

  const isApplied = (demandId: string) =>
    applications.some((a) => a.demandId === demandId && a.status !== 'withdrawn');

  return (
    <div className="space-y-5 bg-[#F7F5F2] pb-10">
      {/* Header */}
      <section className="bg-white px-4 pb-4 pt-4">
        <h2 className="text-[19px] font-bold text-[#1F2329] [text-wrap:balance]">
          让别人知道，你能带来什么帮助。
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
          登记你的时间、技能与公益意愿，当合适的需求出现时，我们会向你发出善意邀请。
        </p>

        {/* Restrained Completeness Progress */}
        <div className="mt-4 rounded-xl bg-[#FAF8F5] p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#374151]">点亮者档案完善度</span>
            <span className="font-semibold text-[#D94E1F] tabular-nums">
              {draftStats.percent}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.07]">
            <div
              className="h-full rounded-full bg-[#D94E1F] transition-all duration-300"
              style={{ width: `${draftStats.percent}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[11px] text-[#6B7280]">
              {draftStats.isReadyForSignup
                ? '已满足基础报名与匹配条件'
                : '完善必填项后即可报名并接收匹配邀请'}
            </span>
            <button
              type="button"
              onClick={handleFillPreset}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#D94E1F] hover:underline"
            >
              <Wand2 className="h-3 w-3" />
              <span>填入助老示例</span>
            </button>
          </div>
        </div>
      </section>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4 px-4" noValidate>
        <div className="space-y-4 rounded-2xl border border-black/[0.06] bg-white p-4">
          {/* Nickname */}
          <div>
            <label className="block text-xs font-semibold text-[#1F2329]">
              昵称 <span className="text-[#D94E1F]">*</span>
            </label>
            <input
              type="text"
              value={draft.nickname}
              onChange={(e) => {
                setDraft({ ...draft, nickname: e.target.value });
                setSavedNotice(false);
                setErrors((prev) => ({ ...prev, nickname: '' }));
              }}
              placeholder="例如：林微光"
              className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm text-[#1F2329] placeholder:text-[#9CA3AF] focus:border-[#D94E1F] focus:bg-white focus:outline-none"
            />
            {errors.nickname && (
              <p className="mt-1 text-xs text-[#C83E1B]">{errors.nickname}</p>
            )}
          </div>

          {/* Region */}
          <div>
            <label className="block text-xs font-semibold text-[#1F2329]">
              所在地区 <span className="text-[#D94E1F]">*</span>
            </label>
            <select
              value={draft.region}
              onChange={(e) => {
                setDraft({ ...draft, region: e.target.value });
                setSavedNotice(false);
                setErrors((prev) => ({ ...prev, region: '' }));
              }}
              className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm text-[#1F2329] focus:border-[#D94E1F] focus:bg-white focus:outline-none"
            >
              {REGION_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            {errors.region && <p className="mt-1 text-xs text-[#C83E1B]">{errors.region}</p>}
          </div>

          {/* Skills */}
          <div>
            <label className="block text-xs font-semibold text-[#1F2329]">
              专业技能（可多选） <span className="text-[#D94E1F]">*</span>
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKILL_OPTIONS.map((skill) => {
                const selected = draft.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleArrayValue('skills', skill)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? 'bg-[#D94E1F] text-white'
                        : 'border border-black/[0.08] bg-[#FAF9F7] text-[#374151] hover:bg-[#F3F1ED]'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
            {errors.skills && <p className="mt-1.5 text-xs text-[#C83E1B]">{errors.skills}</p>}
          </div>

          {/* Available Time */}
          <div>
            <label className="block text-xs font-semibold text-[#1F2329]">
              可用时间（可多选） <span className="text-[#D94E1F]">*</span>
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {AVAILABLE_TIME_OPTIONS.map((t) => {
                const selected = draft.availableTime.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleArrayValue('availableTime', t)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? 'bg-[#1F2329] text-white'
                        : 'border border-black/[0.08] bg-[#FAF9F7] text-[#374151] hover:bg-[#F3F1ED]'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
            {errors.availableTime && (
              <p className="mt-1.5 text-xs text-[#C83E1B]">{errors.availableTime}</p>
            )}
          </div>

          {/* Weekly Hours */}
          <div>
            <label className="block text-xs font-semibold text-[#1F2329]">每周可参与时长</label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {WEEKLY_HOURS_OPTIONS.map((hrs) => {
                const selected = draft.weeklyHours === hrs;
                return (
                  <button
                    key={hrs}
                    type="button"
                    onClick={() => {
                      setDraft({ ...draft, weeklyHours: hrs });
                      setSavedNotice(false);
                    }}
                    className={`min-h-[38px] rounded-xl px-3 text-xs font-medium tabular-nums transition-colors ${
                      selected
                        ? 'border border-[#D94E1F] bg-[#FFF3EC] text-[#D94E1F]'
                        : 'border border-black/[0.08] bg-[#FAF9F7] text-[#374151]'
                    }`}
                  >
                    {hrs}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preferred Participation Mode */}
          <div>
            <label className="block text-xs font-semibold text-[#1F2329]">
              参与方式 <span className="text-[#D94E1F]">*</span>
            </label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(['线下', '线上', '均可'] as ParticipationMode[]).map((mode) => {
                const selected = draft.preferredMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setDraft({ ...draft, preferredMode: mode });
                      setSavedNotice(false);
                      setErrors((prev) => ({ ...prev, preferredMode: '' }));
                    }}
                    className={`min-h-[40px] rounded-xl text-xs font-medium transition-colors ${
                      selected
                        ? 'bg-[#D94E1F] text-white'
                        : 'border border-black/[0.08] bg-[#FAF9F7] text-[#374151]'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
            {errors.preferredMode && (
              <p className="mt-1.5 text-xs text-[#C83E1B]">{errors.preferredMode}</p>
            )}
          </div>

          {/* Offline Range */}
          <div>
            <label className="block text-xs font-semibold text-[#1F2329]">
              可接受的线下服务范围
            </label>
            <select
              value={draft.offlineRange}
              onChange={(e) => {
                setDraft({ ...draft, offlineRange: e.target.value });
                setSavedNotice(false);
              }}
              className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm text-[#1F2329] focus:border-[#D94E1F] focus:bg-white focus:outline-none"
            >
              {OFFLINE_RANGE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Willingness */}
          <div>
            <label className="block text-xs font-semibold text-[#1F2329]">
              公益意愿（可多选） <span className="text-[#D94E1F]">*</span>
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {WILLINGNESS_OPTIONS.map((w) => {
                const selected = draft.willingness.includes(w);
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => toggleArrayValue('willingness', w)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? 'bg-[#D94E1F] text-white'
                        : 'border border-black/[0.08] bg-[#FAF9F7] text-[#374151] hover:bg-[#F3F1ED]'
                    }`}
                  >
                    {w}
                  </button>
                );
              })}
            </div>
            {errors.willingness && (
              <p className="mt-1.5 text-xs text-[#C83E1B]">{errors.willingness}</p>
            )}
          </div>

          {/* Optional Qualification */}
          <div>
            <label className="block text-xs font-semibold text-[#1F2329]">
              专业资质或相关经验（选填）
            </label>
            <input
              type="text"
              value={draft.qualification}
              onChange={(e) => {
                setDraft({ ...draft, qualification: e.target.value });
                setSavedNotice(false);
              }}
              placeholder="例如：教师资格证、急救证或过往志愿服务经验"
              className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm text-[#1F2329] placeholder:text-[#9CA3AF] focus:border-[#D94E1F] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Pause Invites Toggle */}
          <div className="flex items-center justify-between border-t border-black/[0.05] pt-3">
            <div>
              <p className="text-xs font-semibold text-[#1F2329]">暂停接收匹配邀请</p>
              <p className="mt-0.5 text-[11px] text-[#6B7280]">
                开启后将不再向你推送主动匹配邀请
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={draft.pauseInvites}
              onClick={() => {
                const next = { ...draft, pauseInvites: !draft.pauseInvites };
                setDraft(next);
                onSaveProfile(next);
              }}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                draft.pauseInvites ? 'bg-[#D94E1F]' : 'bg-black/15'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  draft.pauseInvites ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Save Feedback & Return-to-Demand Prompt */}
        {savedNotice && (
          <div className="rounded-2xl border border-[#DCE8E0] bg-[#EAF3EE] p-3.5 text-[#2D6A4F]">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>档案保存成功！系统已为你更新匹配推荐。</span>
            </div>
            {returnToDemand && (
              <button
                type="button"
                onClick={() => onReturnToDemand(returnToDemand.id)}
                className="mt-2.5 flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#2D6A4F] px-3 text-xs font-medium text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>返回「{returnToDemand.title}」继续报名</span>
              </button>
            )}
          </div>
        )}

        <button
          type="submit"
          className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#D94E1F] text-sm font-semibold text-white shadow-sm transition-transform active:scale-[0.98]"
        >
          保存档案
        </button>
      </form>

      {/* Matched Recommendations & Kindness Invitations */}
      <section className="px-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#1F2329]">为我推荐的需求 · 善意邀请</h3>
            <p className="text-xs text-[#6B7280]">
              不强制派单，你可以自主查看、报名或忽略邀请
            </p>
          </div>
          {ignoredInvitesCount > 0 && (
            <button
              type="button"
              onClick={onRestoreInvites}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#D94E1F]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>恢复忽略</span>
            </button>
          )}
        </div>

        {profile.pauseInvites ? (
          <div className="rounded-2xl border border-black/[0.06] bg-white p-4 text-center text-xs text-[#6B7280]">
            你已开启「暂停接收匹配邀请」，如需查看推荐可关闭上方开关。
          </div>
        ) : matchedDemands.length === 0 ? (
          <div className="rounded-2xl border border-black/[0.06] bg-white p-4 text-center text-xs text-[#6B7280]">
            {draftStats.isReadyForSignup
              ? '保存档案后，系统将根据你的技能与意愿自动展示匹配的公益需求。'
              : '请先填写并保存上方点亮者档案，系统将立即为你匹配合适需求。'}
          </div>
        ) : (
          <div className="space-y-3">
            {matchedDemands.map(({ demand, matchReasons }) => {
              const applied = isApplied(demand.id);
              return (
                <div
                  key={demand.id}
                  className="rounded-2xl border border-[#F5C6AE] bg-[#FFF9F5] p-4"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 font-semibold text-[#D94E1F]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>善意邀请</span>
                    </span>
                    <span className="text-[#6B7280]">
                      {demand.category} · {demand.mode}
                    </span>
                  </div>

                  <h4 className="mt-1.5 text-[15px] font-semibold text-[#1F2329]">
                    {demand.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#525866]">
                    匹配原因：{matchReasons.join(' · ')}
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">{demand.organization}</p>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenDemand(demand.id)}
                      className="flex min-h-[38px] flex-1 items-center justify-center rounded-xl border border-black/10 bg-white text-xs font-medium text-[#1F2329]"
                    >
                      查看详情
                    </button>
                    {applied ? (
                      <button
                        type="button"
                        onClick={() => onOpenDemand(demand.id)}
                        className="flex min-h-[38px] flex-1 items-center justify-center rounded-xl bg-[#EAF3EE] text-xs font-medium text-[#2D6A4F]"
                      >
                        已报名
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onQuickApply(demand)}
                        className="flex min-h-[38px] flex-1 items-center justify-center rounded-xl bg-[#D94E1F] text-xs font-medium text-white"
                      >
                        自主报名
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onIgnoreInvite(demand.id)}
                      className="min-h-[38px] px-2.5 text-xs text-[#6B7280] hover:text-[#1F2329]"
                    >
                      忽略
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

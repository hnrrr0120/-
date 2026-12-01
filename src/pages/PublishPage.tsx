import { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  FilePlus2,
  Info,
  Paperclip,
  Trash2,
} from 'lucide-react';
import { DEMAND_CATEGORIES } from '../data/demands';
import type { DemandCategory, DemandClue } from '../types';

interface PublishPageProps {
  onSubmitClue: (
    clue: Omit<DemandClue, 'id' | 'submittedAt' | 'status'>,
  ) => DemandClue;
  onGoToMyClues: () => void;
}

const DEMO_ATTACHMENTS = [
  '社区现场情况照片_1.jpg',
  '邻里需求口述备忘.pdf',
  '活动场地环境参考.jpg',
];

export function PublishPage({ onSubmitClue, onGoToMyClues }: PublishPageProps) {
  const [entryMode, setEntryMode] = useState<'personal_clue' | 'org_demand'>('personal_clue');

  // Personal clue form state
  const [clueTitle, setClueTitle] = useState('');
  const [clueDesc, setClueDesc] = useState('');
  const [clueLocation, setClueLocation] = useState('');
  const [clueCategory, setClueCategory] = useState<DemandCategory>('社区助老');
  const [clueSource, setClueSource] = useState<'亲身观察' | '机构反馈' | '其他'>('亲身观察');
  const [clueContact, setClueContact] = useState('');
  const [attachments, setAttachments] = useState<string[]>([]);

  // Org demand form state
  const [orgName, setOrgName] = useState('');
  const [orgInfo, setOrgInfo] = useState('');
  const [orgDemandTitle, setOrgDemandTitle] = useState('');
  const [orgDemandDesc, setOrgDemandDesc] = useState('');
  const [orgCategory, setOrgCategory] = useState<DemandCategory>('社区助老');
  const [orgTargetGroup, setOrgTargetGroup] = useState('');
  const [orgSkills, setOrgSkills] = useState('');
  const [orgTimeAndLoc, setOrgTimeAndLoc] = useState('');
  const [orgQualReq, setOrgQualReq] = useState('');
  const [orgContact, setOrgContact] = useState('');
  const [orgGuarantee, setOrgGuarantee] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedResult, setSubmittedResult] = useState<DemandClue | null>(null);

  const handleAddDemoAttachment = () => {
    const nextFile = DEMO_ATTACHMENTS[attachments.length % DEMO_ATTACHMENTS.length];
    const uniqueName = attachments.includes(nextFile)
      ? `补充材料_${attachments.length + 1}.jpg`
      : nextFile;
    setAttachments((prev) => [...prev, uniqueName]);
  };

  const handlePersonalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!clueTitle.trim()) nextErrors.clueTitle = '请填写需求标题';
    if (!clueDesc.trim()) nextErrors.clueDesc = '请简要描述你发现的社会需求';
    if (!clueLocation.trim()) nextErrors.clueLocation = '请填写需求发生的大致地点';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const created = onSubmitClue({
      kind: 'personal_clue',
      title: clueTitle.trim(),
      description: clueDesc.trim(),
      location: clueLocation.trim(),
      category: clueCategory,
      source: clueSource,
      contact: clueContact.trim() || undefined,
      attachmentNames: attachments,
    });

    setSubmittedResult(created);
    setClueTitle('');
    setClueDesc('');
    setClueLocation('');
    setClueContact('');
    setAttachments([]);
    setErrors({});
  };

  const handleOrgSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!orgName.trim()) nextErrors.orgName = '请填写公益机构名称';
    if (!orgInfo.trim()) nextErrors.orgInfo = '请填写机构基本信息';
    if (!orgDemandTitle.trim()) nextErrors.orgDemandTitle = '请填写正式需求名称';
    if (!orgDemandDesc.trim()) nextErrors.orgDemandDesc = '请填写具体需求内容';
    if (!orgTargetGroup.trim()) nextErrors.orgTargetGroup = '请填写服务对象';
    if (!orgSkills.trim()) nextErrors.orgSkills = '请填写所需技能';
    if (!orgTimeAndLoc.trim()) nextErrors.orgTimeAndLoc = '请填写时间与地点';
    if (!orgQualReq.trim()) nextErrors.orgQualReq = '请填写参与者资质要求';
    if (!orgContact.trim()) nextErrors.orgContact = '请填写机构联系人及方式';
    if (!orgGuarantee.trim()) nextErrors.orgGuarantee = '请填写现场与组织保障措施';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const created = onSubmitClue({
      kind: 'org_demand',
      title: orgDemandTitle.trim(),
      description: orgDemandDesc.trim(),
      location: orgTimeAndLoc.trim(),
      category: orgCategory,
      orgName: orgName.trim(),
      orgInfo: orgInfo.trim(),
      targetGroup: orgTargetGroup.trim(),
      skills: orgSkills.trim(),
      timeAndLocation: orgTimeAndLoc.trim(),
      qualificationReq: orgQualReq.trim(),
      orgContact: orgContact.trim(),
      orgGuarantee: orgGuarantee.trim(),
    });

    setSubmittedResult(created);
    setOrgName('');
    setOrgInfo('');
    setOrgDemandTitle('');
    setOrgDemandDesc('');
    setOrgTargetGroup('');
    setOrgSkills('');
    setOrgTimeAndLoc('');
    setOrgQualReq('');
    setOrgContact('');
    setOrgGuarantee('');
    setErrors({});
  };

  return (
    <div className="space-y-4 bg-[#F7F5F2] pb-10">
      {/* Header */}
      <section className="bg-white px-4 pb-4 pt-4">
        <h2 className="text-[19px] font-bold text-[#1F2329] [text-wrap:balance]">
          你发现的需求，值得被看见。
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
          如果你在身边发现了尚未得到解决的公益需求，可以告诉我们。
        </p>

        {/* Switcher between Personal Clue (primary) and Org Formal Demand (secondary) */}
        <div className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F3F1ED] p-1">
          <button
            type="button"
            onClick={() => {
              setEntryMode('personal_clue');
              setErrors({});
              setSubmittedResult(null);
            }}
            className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-medium transition-colors ${
              entryMode === 'personal_clue'
                ? 'bg-white text-[#D94E1F] shadow-2xs'
                : 'text-[#525866] hover:text-[#1F2329]'
            }`}
          >
            <FilePlus2 className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">我发现了一个需求</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setEntryMode('org_demand');
              setErrors({});
              setSubmittedResult(null);
            }}
            className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-medium transition-colors ${
              entryMode === 'org_demand'
                ? 'bg-white text-[#1F2329] shadow-2xs'
                : 'text-[#525866] hover:text-[#1F2329]'
            }`}
          >
            <Building2 className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">我是公益机构发布</span>
          </button>
        </div>
      </section>

      {/* Submitted Confirmation Card */}
      {submittedResult && (
        <section className="mx-4 rounded-2xl border border-[#DCE8E0] bg-[#EAF3EE] p-4 text-[#2D6A4F]">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <div className="flex-1">
              <h3 className="text-sm font-semibold">
                {submittedResult.kind === 'personal_clue'
                  ? '需求线索已提交成功（待审核）'
                  : '机构正式需求已提交（待平台审核）'}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#365947]">
                「{submittedResult.title}」当前状态为「{submittedResult.status}
                」，仅保存在本地演示记录中，不会立即对外公开。
              </p>
              <button
                type="button"
                onClick={onGoToMyClues}
                className="mt-3 inline-flex min-h-[38px] items-center justify-center rounded-xl bg-[#2D6A4F] px-3.5 text-xs font-medium text-white"
              >
                前往「我的需求线索」查看状态 →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Form 1: Personal Demand Clue */}
      {entryMode === 'personal_clue' ? (
        <form onSubmit={handlePersonalSubmit} className="space-y-4 px-4" noValidate>
          <div className="flex items-start gap-2 rounded-2xl border border-[#F3D8C8] bg-[#FFF8F4] p-3.5 text-xs leading-relaxed text-[#7C3A1E]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D94E1F]" />
            <p>
              你提交的是需求线索，平台核实后才可能进入公开需求池，提交后不会立即对外发布。
            </p>
          </div>

          <div className="space-y-4 rounded-2xl border border-black/[0.06] bg-white p-4">
            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">
                需求标题 <span className="text-[#D94E1F]">*</span>
              </label>
              <input
                type="text"
                value={clueTitle}
                onChange={(e) => {
                  setClueTitle(e.target.value);
                  setErrors((prev) => ({ ...prev, clueTitle: '' }));
                }}
                placeholder="例如：老旧小区独居老人需要手机挂号协助"
                className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm text-[#1F2329] placeholder:text-[#9CA3AF] focus:border-[#D94E1F] focus:bg-white focus:outline-none"
              />
              {errors.clueTitle && (
                <p className="mt-1 text-xs text-[#C83E1B]">{errors.clueTitle}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">
                需求描述 <span className="text-[#D94E1F]">*</span>
              </label>
              <textarea
                rows={4}
                value={clueDesc}
                onChange={(e) => {
                  setClueDesc(e.target.value);
                  setErrors((prev) => ({ ...prev, clueDesc: '' }));
                }}
                placeholder="请说明你观察到的具体困难、受助人群概况（请勿填写居民身份证、电话等隐私信息）"
                className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] p-3 text-sm leading-relaxed text-[#1F2329] placeholder:text-[#9CA3AF] focus:border-[#D94E1F] focus:bg-white focus:outline-none"
              />
              {errors.clueDesc && (
                <p className="mt-1 text-xs text-[#C83E1B]">{errors.clueDesc}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">
                需求地点 <span className="text-[#D94E1F]">*</span>
              </label>
              <input
                type="text"
                value={clueLocation}
                onChange={(e) => {
                  setClueLocation(e.target.value);
                  setErrors((prev) => ({ ...prev, clueLocation: '' }));
                }}
                placeholder="例如：某街道幸福里社区活动中心附近"
                className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm text-[#1F2329] placeholder:text-[#9CA3AF] focus:border-[#D94E1F] focus:bg-white focus:outline-none"
              />
              {errors.clueLocation && (
                <p className="mt-1 text-xs text-[#C83E1B]">{errors.clueLocation}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">需求类型</label>
              <select
                value={clueCategory}
                onChange={(e) => setClueCategory(e.target.value as DemandCategory)}
                className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm text-[#1F2329] focus:border-[#D94E1F] focus:bg-white focus:outline-none"
              >
                {DEMAND_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">线索来源</label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(['亲身观察', '机构反馈', '其他'] as const).map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setClueSource(src)}
                    className={`min-h-[38px] rounded-xl text-xs font-medium transition-colors ${
                      clueSource === src
                        ? 'bg-[#D94E1F] text-white'
                        : 'border border-black/[0.08] bg-[#FAF9F7] text-[#374151]'
                    }`}
                  >
                    {src}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">
                联系方式（选填）
              </label>
              <input
                type="text"
                value={clueContact}
                onChange={(e) => setClueContact(e.target.value)}
                placeholder="便于平台核实线索时与你补充沟通（演示表单不上传）"
                className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm text-[#1F2329] placeholder:text-[#9CA3AF] focus:border-[#D94E1F] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Demo Attachment Upload */}
            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">
                图片或补充材料（演示上传交互）
              </label>
              <button
                type="button"
                onClick={handleAddDemoAttachment}
                className="mt-1.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-dashed border-black/20 bg-[#FAF9F7] px-3 text-xs font-medium text-[#525866] hover:bg-[#F3F1ED]"
              >
                <Paperclip className="h-4 w-4 text-[#D94E1F]" />
                <span>添加演示图片或补充材料</span>
              </button>
              {attachments.length > 0 && (
                <div className="mt-2 space-y-1.5">
                  {attachments.map((file, idx) => (
                    <div
                      key={`${file}-${idx}`}
                      className="flex items-center justify-between rounded-lg bg-[#FAF8F5] px-3 py-2 text-xs text-[#374151]"
                    >
                      <span className="truncate">{file}（演示附件）</span>
                      <button
                        type="button"
                        onClick={() =>
                          setAttachments((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label={`移除 ${file}`}
                        className="ml-2 text-[#9CA3AF] hover:text-[#C83E1B]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#D94E1F] text-sm font-semibold text-white shadow-sm transition-transform active:scale-[0.98]"
          >
            提交需求线索
          </button>
        </form>
      ) : (
        /* Form 2: Organization Formal Demand */
        <form onSubmit={handleOrgSubmit} className="space-y-4 px-4" noValidate>
          <div className="flex items-start gap-2 rounded-2xl border border-black/[0.08] bg-white p-3.5 text-xs leading-relaxed text-[#525866]">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D94E1F]" />
            <p>
              公益机构提交的正式需求将进入「待平台审核」流程，核实机构资质与组织保障方案后对外招募。
            </p>
          </div>

          <div className="space-y-3.5 rounded-2xl border border-black/[0.06] bg-white p-4">
            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">
                机构名称 <span className="text-[#D94E1F]">*</span>
              </label>
              <input
                type="text"
                value={orgName}
                onChange={(e) => {
                  setOrgName(e.target.value);
                  setErrors((p) => ({ ...p, orgName: '' }));
                }}
                placeholder="例如：某社区服务中心（演示机构）"
                className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
              />
              {errors.orgName && <p className="mt-1 text-xs text-[#C83E1B]">{errors.orgName}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">
                机构基本信息 <span className="text-[#D94E1F]">*</span>
              </label>
              <input
                type="text"
                value={orgInfo}
                onChange={(e) => {
                  setOrgInfo(e.target.value);
                  setErrors((p) => ({ ...p, orgInfo: '' }));
                }}
                placeholder="机构性质、日常主要服务方向简介"
                className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
              />
              {errors.orgInfo && <p className="mt-1 text-xs text-[#C83E1B]">{errors.orgInfo}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">
                正式需求标题 <span className="text-[#D94E1F]">*</span>
              </label>
              <input
                type="text"
                value={orgDemandTitle}
                onChange={(e) => {
                  setOrgDemandTitle(e.target.value);
                  setErrors((p) => ({ ...p, orgDemandTitle: '' }));
                }}
                placeholder="例如：社区周末长者防诈与手机使用公益课堂"
                className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
              />
              {errors.orgDemandTitle && (
                <p className="mt-1 text-xs text-[#C83E1B]">{errors.orgDemandTitle}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">需求类型</label>
              <select
                value={orgCategory}
                onChange={(e) => setOrgCategory(e.target.value as DemandCategory)}
                className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
              >
                {DEMAND_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2329]">
                需求内容 <span className="text-[#D94E1F]">*</span>
              </label>
              <textarea
                rows={3}
                value={orgDemandDesc}
                onChange={(e) => {
                  setOrgDemandDesc(e.target.value);
                  setErrors((p) => ({ ...p, orgDemandDesc: '' }));
                }}
                placeholder="具体需要志愿者协助完成哪些服务工作"
                className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] p-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
              />
              {errors.orgDemandDesc && (
                <p className="mt-1 text-xs text-[#C83E1B]">{errors.orgDemandDesc}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#1F2329]">
                  服务对象 <span className="text-[#D94E1F]">*</span>
                </label>
                <input
                  type="text"
                  value={orgTargetGroup}
                  onChange={(e) => {
                    setOrgTargetGroup(e.target.value);
                    setErrors((p) => ({ ...p, orgTargetGroup: '' }));
                  }}
                  placeholder="例如：社区老年居民 / 困境儿童"
                  className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
                />
                {errors.orgTargetGroup && (
                  <p className="mt-1 text-xs text-[#C83E1B]">{errors.orgTargetGroup}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2329]">
                  所需技能 <span className="text-[#D94E1F]">*</span>
                </label>
                <input
                  type="text"
                  value={orgSkills}
                  onChange={(e) => {
                    setOrgSkills(e.target.value);
                    setErrors((p) => ({ ...p, orgSkills: '' }));
                  }}
                  placeholder="例如：智能手机使用、沟通交流、耐心指导"
                  className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
                />
                {errors.orgSkills && (
                  <p className="mt-1 text-xs text-[#C83E1B]">{errors.orgSkills}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2329]">
                  时间与地点 <span className="text-[#D94E1F]">*</span>
                </label>
                <input
                  type="text"
                  value={orgTimeAndLoc}
                  onChange={(e) => {
                    setOrgTimeAndLoc(e.target.value);
                    setErrors((p) => ({ ...p, orgTimeAndLoc: '' }));
                  }}
                  placeholder="例如：每周六上午 · 某社区活动室"
                  className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
                />
                {errors.orgTimeAndLoc && (
                  <p className="mt-1 text-xs text-[#C83E1B]">{errors.orgTimeAndLoc}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2329]">
                  参与者资质要求 <span className="text-[#D94E1F]">*</span>
                </label>
                <input
                  type="text"
                  value={orgQualReq}
                  onChange={(e) => {
                    setOrgQualReq(e.target.value);
                    setErrors((p) => ({ ...p, orgQualReq: '' }));
                  }}
                  placeholder="高风险任务须写明专业资质与核验要求"
                  className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
                />
                {errors.orgQualReq && (
                  <p className="mt-1 text-xs text-[#C83E1B]">{errors.orgQualReq}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2329]">
                  机构联系人 <span className="text-[#D94E1F]">*</span>
                </label>
                <input
                  type="text"
                  value={orgContact}
                  onChange={(e) => {
                    setOrgContact(e.target.value);
                    setErrors((p) => ({ ...p, orgContact: '' }));
                  }}
                  placeholder="联系人称呼及对接方式（仅平台审核用）"
                  className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] px-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
                />
                {errors.orgContact && (
                  <p className="mt-1 text-xs text-[#C83E1B]">{errors.orgContact}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2329]">
                  组织保障 <span className="text-[#D94E1F]">*</span>
                </label>
                <textarea
                  rows={2}
                  value={orgGuarantee}
                  onChange={(e) => {
                    setOrgGuarantee(e.target.value);
                    setErrors((p) => ({ ...p, orgGuarantee: '' }));
                  }}
                  placeholder="说明工作人员现场对接、安全指导与反馈验收安排"
                  className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F7] p-3 text-sm focus:border-[#D94E1F] focus:bg-white focus:outline-none"
                />
                {errors.orgGuarantee && (
                  <p className="mt-1 text-xs text-[#C83E1B]">{errors.orgGuarantee}</p>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#1F2329] text-sm font-semibold text-white shadow-sm transition-transform active:scale-[0.98]"
          >
            提交机构需求
          </button>
        </form>
      )}
    </div>
  );
}

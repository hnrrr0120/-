import type { ActionRecord, Demand, DemandCategory, LightbringerProfile, MatchedDemand } from '../types';

export const DEMAND_CATEGORIES: DemandCategory[] = [
  '社区助老',
  '教育支持',
  '专业技能支持',
  '公益组织运营支持',
  '线上志愿服务',
];

export const SKILL_OPTIONS: string[] = [
  '智能手机使用',
  '教学',
  '设计',
  '摄影',
  '翻译',
  '文案',
  '视频剪辑',
  'AI 工具',
  '资料整理',
  '社区服务',
];

export const WILLINGNESS_OPTIONS: string[] = [
  '社区助老',
  '教育支持',
  '公益组织支持',
  '环境保护',
  '线上公益服务',
];

export const REGION_OPTIONS: string[] = [
  '某社区',
  '城中街道',
  '城东片区',
  '城南片区',
  '线上远程',
];

export const AVAILABLE_TIME_OPTIONS: string[] = [
  '工作日白天',
  '工作日晚上',
  '周末上午',
  '周末下午',
  '时间灵活协商',
];

export const WEEKLY_HOURS_OPTIONS: string[] = [
  '1-2 小时',
  '2-4 小时',
  '4-6 小时',
  '6 小时以上',
];

export const OFFLINE_RANGE_OPTIONS: string[] = [
  '本社区步行可达（约 15 分钟内）',
  '同城区公共交通 30 分钟内',
  '全市范围均可协调',
  '暂仅接受线上服务',
];

export const AVATAR_IMAGE = '/src/assets/images/lightbringer_avatar_1796111769421.jpg';

export const INITIAL_DEMANDS: Demand[] = [
  {
    id: 'demand-elderly-digital',
    title: '社区数字助老志愿者招募',
    summary:
      '某社区希望招募熟悉智能手机操作的志愿者，为有需要的老年居民提供基础数字技能指导，帮助他们更方便地使用智能手机、与家人沟通以及获取日常生活服务。',
    background:
      '随着智能手机在日常生活中的普及，部分老年居民在使用智能设备时仍然面临困难。社区希望招募有耐心、熟悉智能手机操作的志愿者，为有需要的老年居民提供基础数字技能指导，帮助他们更方便地使用数字工具、与家人沟通和获取日常生活服务。',
    category: '社区助老',
    mode: '线下',
    region: '某社区',
    location: '某社区服务中心二楼活动室',
    skills: ['智能手机使用', '沟通交流', '耐心指导'],
    timeRequirement: '每周一次，具体时间与机构协商',
    organization: '某社区服务中心（演示机构）',
    orgGuarantee: '由社区工作人员负责联系、安排和现场组织，提供基础场地与安全协调保障。',
    targetGroup: '有需要的社区老年居民',
    requirements: [
      '熟悉智能手机基础操作，具有良好的沟通能力和耐心',
      '愿意耐心指导，尊重老年居民的使用习惯',
      '每周可抽出 1-2 小时参与社区线下服务',
    ],
    serviceContents: [
      '智能手机基础操作指导（字体调节、音量设置、连接 Wi-Fi 等）。',
      '微信文字、语音和视频通话使用指导。',
      '手机常用功能与生活服务应用教学（就医挂号、公交查询、线上买菜等）。',
      '常见网络安全知识和防诈骗提醒。',
    ],
    safetyBoundary:
      '志愿者只提供基础使用指导，不得代替服务对象操作支付、转账、输入密码或获取个人账户信息。不得擅自收集或传播服务对象的个人信息。',
    status: '招募中',
    imageUrl: '/src/assets/images/digital_elderly_hero_1796111766276.jpg',
    isFeatured: true,
    publishedAt: '2 天前',
    slotsNeeded: 6,
    slotsFilled: 2,
  },
  {
    id: 'demand-welfare-lecturer',
    title: '福利院招募公益讲师',
    summary:
      '为院内学龄儿童提供绘本共读、科学启蒙或兴趣拓展课程，陪伴孩子建立阅读习惯与表达自信。',
    background:
      '儿童福利院希望引入更多元的社会教育资源，在周末为孩子们带来生动有趣的绘本共读、自然科普与手工课堂，帮助孩子们拓宽视野并获得稳定的陪伴感。',
    category: '教育支持',
    mode: '线下',
    region: '城东片区',
    location: '某市儿童福利院阅览室（演示地点）',
    skills: ['教学', '社区服务', '耐心指导'],
    timeRequirement: '隔周周六上午 9:30-11:00',
    organization: '晨曦儿童关爱中心（演示机构）',
    orgGuarantee: '由机构社工全程协同组织课堂秩序，协助准备绘本与基础教学物料。',
    targetGroup: '6-12 岁福利院学龄儿童',
    requirements: [
      '具备基础教学或亲子阅读带领经验优先',
      '性格温和有耐心，能够尊重并鼓励儿童表达',
      '需配合机构完成入园安全须知确认',
    ],
    serviceContents: [
      '45 分钟主题绘本共读或科普小课堂。',
      '引导孩子开展简单的绘画或口头分享互动。',
      '课后协助社工简单整理阅读角图书。',
    ],
    safetyBoundary:
      '活动全程在机构工作人员陪同下进行，严禁私自拍摄并公开传播儿童正面照片或个人隐私信息。',
    status: '招募中',
    imageUrl: '/src/assets/images/welfare_lecture_scene_1796111766761.jpg',
    publishedAt: '3 天前',
    slotsNeeded: 4,
    slotsFilled: 1,
  },
  {
    id: 'demand-poster-design',
    title: '公益组织需要宣传海报设计支持',
    summary:
      '社区公益市集与邻里互助活动即将开展，急需平面设计志愿者协助制作主视觉海报与活动折页排版。',
    background:
      '基层公益服务团队人手有限，日常活动宣传物料缺少专业设计支持。希望借助设计专业志愿者的力量，用更清晰温暖的视觉呈现吸引更多居民关注社区公益。',
    category: '专业技能支持',
    mode: '线上',
    region: '线上远程',
    location: '线上远程协作（可配合微信/腾讯文档沟通）',
    skills: ['设计', '文案'],
    timeRequirement: '周期约 1 周，远程弹性完成',
    organization: '向阳社区公益发展中心（演示机构）',
    orgGuarantee: '机构提供完整活动文案、尺寸规范与往期参考物料，对接人 24 小时内响应修改意见。',
    targetGroup: '社区公益项目宣传团队及社区居民',
    requirements: [
      '熟悉平面排版或常用设计工具（Figma / PS / Canva 等）',
      '愿意倾听基层公益机构实际表达需求，注重信息清晰易读',
    ],
    serviceContents: [
      '设计 1 张社区公益市集竖版宣传主海报（用于线上转发与社区张贴）。',
      '制作 2 张活动日程与招募要点信息长图。',
      '交付可编辑源文件与印刷导出稿。',
    ],
    safetyBoundary:
      '需确保使用免费可商用字体与合规素材，避免给公益机构带来版权纠纷；不对外泄露机构未公开活动方案。',
    status: '招募中',
    imageUrl: '/src/assets/images/poster_design_support_1796111766660.jpg',
    publishedAt: '4 天前',
    slotsNeeded: 2,
    slotsFilled: 1,
  },
  {
    id: 'demand-english-translation',
    title: '公益项目需要英语资料翻译',
    summary:
      '协助将一份约 3000 字的国际社区适老化实践简报翻译为通俗流畅的中文，用于基层社工内部学习交流。',
    background:
      '机构正在筹备社区友好环境调研，收集了一批国外社区互助与适老化改造的公开经验案例，希望招募具备英语阅读和翻译能力的志愿者协助中文编译。',
    category: '线上志愿服务',
    mode: '线上',
    region: '线上远程',
    location: '线上协作完成',
    skills: ['翻译', '文案'],
    timeRequirement: '2 周内灵活安排时间完成',
    organization: '蔚蓝公益交流促进会（演示机构）',
    orgGuarantee: '机构提供双语词汇表及参考背景资料，完成翻译后由项目研究员统一校对并署名致谢。',
    targetGroup: '一线社区工作者与公益研究团队',
    requirements: [
      '具备良好英语读写能力，译文准确自然、通俗易懂',
      '有社工、公益或公共服务类文本翻译经验更佳',
    ],
    serviceContents: [
      '完成约 3000 字英文案例资料的中文初译。',
      '梳理文中 5-8 个核心实践方法论要点摘要。',
    ],
    safetyBoundary:
      '翻译资料仅用于公益内部交流学习，请勿擅自将未校对稿件或机构内部资料对外公开发布。',
    status: '招募中',
    publishedAt: '5 天前',
    slotsNeeded: 3,
    slotsFilled: 1,
  },
  {
    id: 'demand-online-archive',
    title: '公益机构需要线上资料整理志愿者',
    summary:
      '协助梳理过去一年的社区活动照片、服务台账摘要与志愿者反馈记录，建立结构化电子档案目录。',
    background:
      '基层社工团队长期忙于一线服务，积累了大量零散的活动纪要和反馈文档。需要细心的志愿者远程协助分类归档，提升机构后续项目复盘与透明度建设效率。',
    category: '公益组织运营支持',
    mode: '线上',
    region: '线上远程',
    location: '线上远程协作',
    skills: ['资料整理', 'AI 工具'],
    timeRequirement: '每周约 2 小时，持续 3 周',
    organization: '益行社会工作服务中心（演示机构）',
    orgGuarantee: '机构已对所有文档进行脱敏处理，不含受助人敏感隐私信息，由运营主管一对一交接规范。',
    targetGroup: '基层公益机构运营团队',
    requirements: [
      '细心有条理，熟悉在线表格与文档整理',
      '能够熟练运用文档排版或 AI 工具辅助提取纪要要点者优先',
    ],
    serviceContents: [
      '按时间与项目类别规范命名并归类 12 个场次的活动记录文档。',
      '提炼每场活动的核心服务数据与典型反馈摘录至汇总表。',
    ],
    safetyBoundary:
      '严格遵守机构信息保密规范，不得将工作文档下载留存至无关第三方平台或使用外部非合规工具上传敏感内容。',
    status: '进行中',
    publishedAt: '6 天前',
    slotsNeeded: 2,
    slotsFilled: 1,
  },
  {
    id: 'demand-community-photo',
    title: '社区需要摄影志愿者记录公益活动',
    summary:
      '为周末开展的“邻里茶话会暨便民维修角”社区公益日拍摄纪实照片与短片片段，留存温暖瞬间。',
    background:
      '许多感人的社区互助瞬间因为缺少专业记录而未能被更多人看见。社区希望招募摄影或视频记录爱好者，用真实自然的镜头记录邻里守望的日常故事。',
    category: '专业技能支持',
    mode: '线下',
    region: '城中街道',
    location: '城中街道睦邻广场（演示地点）',
    skills: ['摄影', '视频剪辑'],
    timeRequirement: '本周日下午 14:00-17:00（单次活动）',
    organization: '某社区服务中心（演示机构）',
    orgGuarantee: '社区负责现场协调拍摄许可与受访居民知情同意，提供饮用水与志愿者工作餐。',
    targetGroup: '社区公益活动参与者及邻里居民',
    requirements: [
      '自备相机或高画质手机拍摄设备，擅长纪实人文风格',
      '能够完成基础调色与 15-20 张精选成片交付',
    ],
    serviceContents: [
      '现场拍摄活动准备、邻里互动、便民服务等温暖纪实画面。',
      '活动结束后 3 日内筛选修图并交付精选照片（若有视频片段可简单剪辑 30 秒花絮）。',
    ],
    safetyBoundary:
      '拍摄前需征得居民及监护人同意，避免拍摄未成年人及不愿出镜居民的特写；成片版权授权社区公益宣传使用。',
    status: '招募中',
    imageUrl: '/src/assets/images/photography_volunteer_1796111766424.jpg',
    publishedAt: '1 天前',
    slotsNeeded: 2,
    slotsFilled: 0,
  },
];

export const SEED_DEMO_RECORDS: ActionRecord[] = [
  {
    id: 'record-demo-seed-1',
    demandId: 'demand-elderly-digital',
    title: '参与社区数字助老志愿服务',
    serviceTime: '2026 年 11 月（演示服务时段）',
    category: '社区助老',
    contribution: '为 4 位社区老年居民指导微信语音通话、字体放大与日常防诈骗识骗提醒。',
    orgFeedback: '感谢志愿者的耐心指导，帮助社区居民更熟悉智能手机的常用功能。',
    organization: '某社区服务中心（演示机构）',
    completedAt: '原型演示示例记录',
    isDemoSeed: true,
  },
];

export const EMPTY_PROFILE: LightbringerProfile = {
  nickname: '',
  region: '某社区',
  skills: [],
  availableTime: [],
  weeklyHours: '2-4 小时',
  preferredMode: '',
  offlineRange: '本社区步行可达（约 15 分钟内）',
  willingness: [],
  qualification: '',
  pauseInvites: false,
  updatedAt: '',
};

export const PRESET_DEMO_PROFILE: LightbringerProfile = {
  nickname: '林微光',
  region: '某社区',
  skills: ['智能手机使用', '社区服务', '耐心指导'],
  availableTime: ['周末上午', '周末下午'],
  weeklyHours: '2-4 小时',
  preferredMode: '线下',
  offlineRange: '本社区步行可达（约 15 分钟内）',
  willingness: ['社区助老', '教育支持'],
  qualification: '有社区长者手机课堂陪伴经验',
  pauseInvites: false,
  updatedAt: new Date().toISOString(),
};

export function calculateProfileCompleteness(profile: LightbringerProfile): {
  percent: number;
  isReadyForSignup: boolean;
  missingFields: string[];
} {
  const checks = [
    { ok: profile.nickname.trim().length > 0, label: '昵称' },
    { ok: profile.region.trim().length > 0, label: '所在地区' },
    { ok: profile.skills.length > 0, label: '专业技能' },
    { ok: profile.availableTime.length > 0, label: '可用时间' },
    { ok: profile.weeklyHours.trim().length > 0, label: '每周可参与时长' },
    { ok: profile.preferredMode !== '', label: '参与方式' },
    { ok: profile.offlineRange.trim().length > 0, label: '线下服务范围' },
    { ok: profile.willingness.length > 0, label: '公益意愿' },
  ];

  const completed = checks.filter((c) => c.ok).length;
  const percent = Math.round((completed / checks.length) * 100);

  const requiredMissing: string[] = [];
  if (!profile.nickname.trim()) requiredMissing.push('昵称');
  if (!profile.region.trim()) requiredMissing.push('所在地区');
  if (profile.skills.length === 0) requiredMissing.push('专业技能');
  if (profile.availableTime.length === 0) requiredMissing.push('可用时间');
  if (!profile.preferredMode) requiredMissing.push('参与方式');
  if (profile.willingness.length === 0) requiredMissing.push('公益意愿');

  return {
    percent,
    isReadyForSignup: requiredMissing.length === 0,
    missingFields: requiredMissing,
  };
}

function willingnessMatchesCategory(willingness: string[], category: DemandCategory, mode: '线下' | '线上'): string | null {
  if (willingness.includes(category)) {
    return category;
  }
  if (willingness.includes('公益组织支持') && (category === '公益组织运营支持' || category === '专业技能支持')) {
    return '公益组织支持';
  }
  if (willingness.includes('线上公益服务') && (category === '线上志愿服务' || mode === '线上')) {
    return '线上公益服务';
  }
  return null;
}

export function matchDemandsForProfile(
  profile: LightbringerProfile,
  demands: Demand[],
  ignoredIds: string[],
): MatchedDemand[] {
  const { isReadyForSignup } = calculateProfileCompleteness(profile);
  if (!isReadyForSignup || profile.pauseInvites) {
    return [];
  }

  const results: MatchedDemand[] = [];

  for (const demand of demands) {
    if (ignoredIds.includes(demand.id)) continue;

    let score = 0;
    const reasons: string[] = [];

    const matchedSkills = demand.skills.filter(
      (s) =>
        profile.skills.includes(s) ||
        (s === '耐心指导' && profile.skills.includes('智能手机使用')) ||
        (s === '沟通交流' && profile.skills.includes('社区服务')),
    );

    if (matchedSkills.length > 0) {
      score += matchedSkills.length * 3;
      reasons.push(`技能匹配「${matchedSkills.slice(0, 2).join('、')}」`);
    }

    const matchedWill = willingnessMatchesCategory(profile.willingness, demand.category, demand.mode);
    if (matchedWill) {
      score += 3;
      reasons.push(`公益意愿契合「${matchedWill}」`);
    }

    if (profile.preferredMode === '均可' || profile.preferredMode === demand.mode) {
      score += 2;
      reasons.push(`参与方式适配「${demand.mode}」`);
    }

    if (profile.region === demand.region && demand.mode === '线下') {
      score += 2;
      reasons.push(`同社区近距离「${demand.region}」`);
    }

    // Require meaningful skill or willingness match
    if (matchedSkills.length > 0 || matchedWill) {
      if (demand.isFeatured) score += 1;
      results.push({
        demand,
        score,
        matchReasons: reasons,
      });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}

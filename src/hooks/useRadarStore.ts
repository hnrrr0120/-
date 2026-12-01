import { useCallback, useEffect, useState } from 'react';
import {
  EMPTY_PROFILE,
  INITIAL_DEMANDS,
  SEED_DEMO_RECORDS,
  calculateProfileCompleteness,
  matchDemandsForProfile,
} from '../data/demands';
import type {
  ActionRecord,
  ApplicationRecord,
  ApplicationStatus,
  Demand,
  DemandClue,
  LightbringerProfile,
} from '../types';

const STORAGE_KEYS = {
  profile: 'shanyileida_profile_v1',
  applications: 'shanyileida_applications_v1',
  clues: 'shanyileida_clues_v1',
  records: 'shanyileida_records_v1',
  ignoredInvites: 'shanyileida_ignored_invites_v1',
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJSON<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function formatNow(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

export function useRadarStore() {
  const [demands] = useState<Demand[]>(INITIAL_DEMANDS);
  const [profile, setProfile] = useState<LightbringerProfile>(() =>
    loadJSON<LightbringerProfile>(STORAGE_KEYS.profile, EMPTY_PROFILE),
  );
  const [applications, setApplications] = useState<ApplicationRecord[]>(() =>
    loadJSON<ApplicationRecord[]>(STORAGE_KEYS.applications, []),
  );
  const [clues, setClues] = useState<DemandClue[]>(() =>
    loadJSON<DemandClue[]>(STORAGE_KEYS.clues, []),
  );
  const [records, setRecords] = useState<ActionRecord[]>(() =>
    loadJSON<ActionRecord[]>(STORAGE_KEYS.records, SEED_DEMO_RECORDS),
  );
  const [ignoredInvites, setIgnoredInvites] = useState<string[]>(() =>
    loadJSON<string[]>(STORAGE_KEYS.ignoredInvites, []),
  );

  useEffect(() => {
    saveJSON(STORAGE_KEYS.profile, profile);
  }, [profile]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.applications, applications);
  }, [applications]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.clues, clues);
  }, [clues]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.records, records);
  }, [records]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.ignoredInvites, ignoredInvites);
  }, [ignoredInvites]);

  const profileStats = calculateProfileCompleteness(profile);
  const matchedDemands = matchDemandsForProfile(profile, demands, ignoredInvites);

  const saveProfile = useCallback((next: LightbringerProfile) => {
    setProfile({
      ...next,
      updatedAt: formatNow(),
    });
  }, []);

  const togglePauseInvites = useCallback(() => {
    setProfile((prev) => ({
      ...prev,
      pauseInvites: !prev.pauseInvites,
      updatedAt: formatNow(),
    }));
  }, []);

  const submitApplication = useCallback((demand: Demand): ApplicationRecord => {
    const nowStr = formatNow();
    const record: ApplicationRecord = {
      id: `app-${Date.now()}`,
      demandId: demand.id,
      demandTitle: demand.title,
      organization: demand.organization,
      category: demand.category,
      mode: demand.mode,
      status: 'pending_review',
      appliedAt: nowStr,
      updatedAt: nowStr,
    };

    setApplications((prev) => {
      const existingActive = prev.find(
        (item) => item.demandId === demand.id && item.status !== 'withdrawn',
      );
      if (existingActive) return prev;
      return [record, ...prev];
    });

    return record;
  }, []);

  const withdrawApplication = useCallback((appId: string) => {
    const nowStr = formatNow();
    setApplications((prev) =>
      prev.map((item) =>
        item.id === appId && item.status === 'pending_review'
          ? { ...item, status: 'withdrawn', updatedAt: nowStr }
          : item,
      ),
    );
  }, []);

  const advanceDemoApplication = useCallback(
    (appId: string): { nextStatus: ApplicationStatus; label: string } | null => {
      const target = applications.find((a) => a.id === appId);
      if (!target) return null;

      const nowStr = formatNow();
      let nextStatus: ApplicationStatus | null = null;
      let label = '';

      if (target.status === 'pending_review') {
        nextStatus = 'confirmed';
        label = '演示机构已确认报名';
      } else if (target.status === 'confirmed') {
        nextStatus = 'in_progress';
        label = '任务已进入执行中';
      } else if (target.status === 'in_progress') {
        nextStatus = 'pending_completion';
        label = '已提交服务完成，等待机构验收';
      } else if (target.status === 'pending_completion') {
        nextStatus = 'completed';
        label = '机构已确认服务完成，已生成公益行动记录';
      }

      if (!nextStatus) return null;

      const feedback =
        target.demandId === 'demand-elderly-digital'
          ? '感谢志愿者的耐心指导，帮助社区居民更熟悉智能手机的常用功能。'
          : `感谢点亮者积极参与「${target.demandTitle}」，本次志愿协同工作顺利完成，机构已确认归档。`;

      setApplications((prev) =>
        prev.map((item) => {
          if (item.id !== appId) return item;
          return {
            ...item,
            status: nextStatus!,
            updatedAt: nowStr,
            confirmedAt: nextStatus === 'confirmed' ? nowStr : item.confirmedAt,
            completedAt: nextStatus === 'completed' ? nowStr : item.completedAt,
            orgFeedback: nextStatus === 'completed' ? feedback : item.orgFeedback,
          };
        }),
      );

      if (nextStatus === 'completed') {
        const demand = demands.find((d) => d.id === target.demandId);
        const newRecord: ActionRecord = {
          id: `rec-${Date.now()}`,
          demandId: target.demandId,
          title:
            target.demandId === 'demand-elderly-digital'
              ? '参与社区数字助老志愿服务'
              : `参与${target.demandTitle}`,
          serviceTime: nowStr,
          category: target.category,
          contribution:
            demand?.serviceContents[0]?.replace(/。$/, '') ||
            `完成「${target.demandTitle}」约定的志愿支持工作`,
          orgFeedback: feedback,
          organization: target.organization,
          completedAt: nowStr,
          isDemoSeed: false,
        };
        setRecords((prev) => [newRecord, ...prev]);
      }

      return { nextStatus, label };
    },
    [applications, demands],
  );

  const ignoreInvite = useCallback((demandId: string) => {
    setIgnoredInvites((prev) => (prev.includes(demandId) ? prev : [...prev, demandId]));
  }, []);

  const restoreInvites = useCallback(() => {
    setIgnoredInvites([]);
  }, []);

  const submitClue = useCallback(
    (clueInput: Omit<DemandClue, 'id' | 'submittedAt' | 'status'>): DemandClue => {
      const created: DemandClue = {
        ...clueInput,
        id: `clue-${Date.now()}`,
        status: clueInput.kind === 'personal_clue' ? '待审核' : '待平台审核',
        submittedAt: formatNow(),
      };
      setClues((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const resetDemoData = useCallback(() => {
    setProfile(EMPTY_PROFILE);
    setApplications([]);
    setClues([]);
    setRecords(SEED_DEMO_RECORDS);
    setIgnoredInvites([]);
    Object.values(STORAGE_KEYS).forEach((k) => {
      try {
        window.localStorage.removeItem(k);
      } catch {
        // ignore
      }
    });
  }, []);

  return {
    demands,
    profile,
    profileStats,
    matchedDemands,
    applications,
    clues,
    records,
    ignoredInvites,
    saveProfile,
    togglePauseInvites,
    submitApplication,
    withdrawApplication,
    advanceDemoApplication,
    ignoreInvite,
    restoreInvites,
    submitClue,
    resetDemoData,
  };
}

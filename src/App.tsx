import { useCallback, useEffect, useRef, useState } from 'react';
import { MiniProgramShell } from './components/MiniProgramShell';
import { useRadarStore } from './hooks/useRadarStore';
import { DemandDetailPage } from './pages/DemandDetailPage';
import { DemandsPage } from './pages/DemandsPage';
import { HomePage } from './pages/HomePage';
import {
  MinePage,
  MyApplicationsPage,
  MyCluesPage,
  MyRecordsPage,
} from './pages/MinePage';
import { ProfilePage } from './pages/ProfilePage';
import { PublishPage } from './pages/PublishPage';
import type { Demand, DemandCategory, SubPage, TabId } from './types';

export default function App() {
  const store = useRadarStore();
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [subPageStack, setSubPageStack] = useState<Exclude<SubPage, null>[]>([]);
  const [demandsCategory, setDemandsCategory] = useState<DemandCategory | '全部'>('全部');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const currentSubPage: SubPage =
    subPageStack.length > 0 ? subPageStack[subPageStack.length - 1] : null;

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeTab, subPageStack.length, currentSubPage?.type]);

  const pushSubPage = useCallback((page: Exclude<SubPage, null>) => {
    setSubPageStack((prev) => [...prev, page]);
  }, []);

  const handleBack = useCallback(() => {
    setSubPageStack((prev) => prev.slice(0, -1));
  }, []);

  const handleSelectTab = useCallback((tab: TabId) => {
    setActiveTab(tab);
    setSubPageStack([]);
  }, []);

  const handleGoHome = useCallback(() => {
    setActiveTab('home');
    setSubPageStack([]);
  }, []);

  const handleOpenDemand = useCallback(
    (demandId: string) => {
      pushSubPage({ type: 'detail', demandId });
    },
    [pushSubPage],
  );

  const handleOpenProfile = useCallback(
    (returnToDemandId?: string) => {
      pushSubPage({ type: 'profile', returnToDemandId });
    },
    [pushSubPage],
  );

  const handleSelectCategoryFromHome = useCallback((category: DemandCategory) => {
    setDemandsCategory(category);
    setActiveTab('demands');
    setSubPageStack([]);
  }, []);

  const handleQuickApply = useCallback(
    (demand: Demand) => {
      if (!store.profileStats.isReadyForSignup) {
        showToast('请先完善点亮者档案后再报名');
        pushSubPage({ type: 'profile', returnToDemandId: demand.id });
        return;
      }
      store.submitApplication(demand);
      showToast('已提交报名，等待机构确认');
    },
    [pushSubPage, showToast, store],
  );

  const handleShareDemand = useCallback(
    async (demand: Demand) => {
      const shareText = `【善意雷达】推荐关注公益需求「${demand.title}」（${demand.organization} · ${demand.mode}）`;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(
            `${shareText} ${window.location.href}#demand=${demand.id}`,
          );
        }
        showToast('已复制需求分享链接，可转发给好友');
      } catch {
        showToast('已生成需求分享卡片（演示复制成功）');
      }
    },
    [showToast],
  );

  const handleShareApp = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(
          `善意雷达 · 让需求被看见，让善意找到回应。 ${window.location.href}`,
        );
      }
      showToast('已复制「善意雷达」小程序分享链接');
    } catch {
      showToast('已复制「善意雷达」分享口令');
    }
  }, [showToast]);

  const handleAdvanceDemoApplication = useCallback(
    (appId: string) => {
      const res = store.advanceDemoApplication(appId);
      if (res) {
        showToast(res.label);
      }
    },
    [showToast, store],
  );

  const handleWithdrawApplication = useCallback(
    (appId: string) => {
      store.withdrawApplication(appId);
      showToast('已退出本次尚未确认的报名');
    },
    [showToast, store],
  );

  const handleIgnoreInvite = useCallback(
    (demandId: string) => {
      store.ignoreInvite(demandId);
      showToast('已忽略该条邀请，可随时在档案页恢复');
    },
    [showToast, store],
  );

  const handleResetDemo = useCallback(() => {
    store.resetDemoData();
    setDemandsCategory('全部');
    setSubPageStack([]);
    setActiveTab('home');
    showToast('已重置全部原型演示数据');
  }, [showToast, store]);

  const getPageTitle = (): string => {
    if (currentSubPage) {
      switch (currentSubPage.type) {
        case 'detail':
          return '需求详情';
        case 'profile':
          return '点亮者档案';
        case 'my_applications':
          return '我的报名';
        case 'my_clues':
          return '我的需求线索';
        case 'my_records':
          return '公益行动记录';
      }
    }
    switch (activeTab) {
      case 'home':
        return '善意雷达';
      case 'demands':
        return '需求广场';
      case 'publish':
        return '发现与发布';
      case 'mine':
        return '我的';
    }
  };

  const renderContent = () => {
    if (currentSubPage) {
      if (currentSubPage.type === 'detail') {
        const demand =
          store.demands.find((d) => d.id === currentSubPage.demandId) ?? store.demands[0];
        const application = store.applications.find(
          (a) => a.demandId === demand.id && a.status !== 'withdrawn',
        );
        return (
          <DemandDetailPage
            demand={demand}
            profileReady={store.profileStats.isReadyForSignup}
            missingFields={store.profileStats.missingFields}
            application={application}
            onShareDemand={handleShareDemand}
            onApply={(d) => {
              store.submitApplication(d);
              showToast('已提交报名，等待机构确认');
            }}
            onGoToProfile={(returnId) => handleOpenProfile(returnId)}
            onWithdrawApplication={handleWithdrawApplication}
            onAdvanceDemoApplication={handleAdvanceDemoApplication}
            onOpenMyRecords={() => pushSubPage({ type: 'my_records' })}
          />
        );
      }

      if (currentSubPage.type === 'profile') {
        const returnDemand = currentSubPage.returnToDemandId
          ? store.demands.find((d) => d.id === currentSubPage.returnToDemandId)
          : undefined;
        return (
          <ProfilePage
            profile={store.profile}
            matchedDemands={store.matchedDemands}
            ignoredInvitesCount={store.ignoredInvites.length}
            applications={store.applications}
            returnToDemand={returnDemand}
            onSaveProfile={(next) => {
              store.saveProfile(next);
              showToast('点亮者档案已保存');
            }}
            onReturnToDemand={(demandId) => {
              setSubPageStack((prev) => {
                const withoutProfile = prev.slice(0, -1);
                const top = withoutProfile[withoutProfile.length - 1];
                if (top?.type === 'detail' && top.demandId === demandId) {
                  return withoutProfile;
                }
                return [...withoutProfile, { type: 'detail', demandId }];
              });
            }}
            onOpenDemand={handleOpenDemand}
            onQuickApply={handleQuickApply}
            onIgnoreInvite={handleIgnoreInvite}
            onRestoreInvites={() => {
              store.restoreInvites();
              showToast('已恢复展示全部匹配邀请');
            }}
          />
        );
      }

      if (currentSubPage.type === 'my_applications') {
        return (
          <MyApplicationsPage
            applications={store.applications}
            onOpenDemand={handleOpenDemand}
            onWithdrawApplication={handleWithdrawApplication}
            onAdvanceDemoApplication={handleAdvanceDemoApplication}
            onOpenMyRecords={() => pushSubPage({ type: 'my_records' })}
          />
        );
      }

      if (currentSubPage.type === 'my_clues') {
        return <MyCluesPage clues={store.clues} />;
      }

      if (currentSubPage.type === 'my_records') {
        return <MyRecordsPage records={store.records} />;
      }
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomePage
            demands={store.demands}
            profile={store.profile}
            profileReady={store.profileStats.isReadyForSignup}
            profilePercent={store.profileStats.percent}
            matchedDemands={store.matchedDemands}
            applications={store.applications}
            onFindOpportunities={() => handleSelectTab('demands')}
            onDiscoverDemand={() => handleSelectTab('publish')}
            onSelectCategory={handleSelectCategoryFromHome}
            onOpenDemand={handleOpenDemand}
            onOpenProfile={() => handleOpenProfile()}
            onQuickApply={handleQuickApply}
            onIgnoreInvite={handleIgnoreInvite}
          />
        );

      case 'demands':
        return (
          <DemandsPage
            demands={store.demands}
            selectedCategory={demandsCategory}
            onChangeCategory={setDemandsCategory}
            onOpenDemand={handleOpenDemand}
          />
        );

      case 'publish':
        return (
          <PublishPage
            onSubmitClue={(clue) => {
              const created = store.submitClue(clue);
              showToast(
                clue.kind === 'personal_clue'
                  ? '需求线索已提交，当前状态：待审核'
                  : '机构需求已提交，当前状态：待平台审核',
              );
              return created;
            }}
            onGoToMyClues={() => {
              setActiveTab('mine');
              setSubPageStack([{ type: 'my_clues' }]);
            }}
          />
        );

      case 'mine':
        return (
          <MinePage
            profile={store.profile}
            profilePercent={store.profileStats.percent}
            applications={store.applications}
            clues={store.clues}
            records={store.records}
            onOpenProfile={() => handleOpenProfile()}
            onOpenMyApplications={() => pushSubPage({ type: 'my_applications' })}
            onOpenMyClues={() => pushSubPage({ type: 'my_clues' })}
            onOpenMyRecords={() => pushSubPage({ type: 'my_records' })}
            onTogglePauseInvites={() => {
              store.togglePauseInvites();
              showToast(
                store.profile.pauseInvites
                  ? '已恢复接收善意匹配邀请'
                  : '已暂停接收匹配邀请',
              );
            }}
            onResetDemo={handleResetDemo}
          />
        );
    }
  };

  return (
    <MiniProgramShell
      activeTab={activeTab}
      subPage={currentSubPage}
      pageTitle={getPageTitle()}
      toastMessage={toastMessage}
      onSelectTab={handleSelectTab}
      onBack={handleBack}
      onGoHome={handleGoHome}
      onShareApp={handleShareApp}
      onResetDemo={handleResetDemo}
      scrollContainerRef={scrollContainerRef}
    >
      {renderContent()}
    </MiniProgramShell>
  );
}

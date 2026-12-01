import { useEffect, useState, type ReactNode } from 'react';
import {
  ChevronLeft,
  CircleDot,
  Compass,
  LayoutGrid,
  MoreHorizontal,
  PlusCircle,
  Radio,
  RotateCcw,
  Share2,
  User,
  BookOpen,
  X,
} from 'lucide-react';
import type { SubPage, TabId } from '../types';

interface MiniProgramShellProps {
  activeTab: TabId;
  subPage: SubPage;
  pageTitle: string;
  toastMessage: string | null;
  onSelectTab: (tab: TabId) => void;
  onBack: () => void;
  onGoHome: () => void;
  onShareApp: () => void;
  onResetDemo: () => void;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  children: ReactNode;
}

const TAB_ITEMS: { id: TabId; label: string; Icon: typeof Compass }[] = [
  { id: 'home', label: '首页', Icon: Compass },
  { id: 'demands', label: '需求', Icon: LayoutGrid },
  { id: 'publish', label: '发布', Icon: PlusCircle },
  { id: 'mine', label: '我的', Icon: User },
];

export function MiniProgramShell({
  activeTab,
  subPage,
  pageTitle,
  toastMessage,
  onSelectTab,
  onBack,
  onGoHome,
  onShareApp,
  onResetDemo,
  scrollContainerRef,
  children,
}: MiniProgramShellProps) {
  const [capsuleMenuOpen, setCapsuleMenuOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    setCapsuleMenuOpen(false);
  }, [activeTab, subPage]);

  const isSubPage = subPage !== null;

  return (
    <div className="min-h-[100dvh] w-full bg-[#ECEEF1] sm:flex sm:items-center sm:justify-center sm:px-4 sm:py-4">
      {/* Centered Mobile Mini-Program Canvas (375px-430px phone proportion on desktop, full viewport on mobile) */}
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#F7F5F2] sm:h-[min(860px,calc(100dvh-32px))] sm:max-w-[412px] sm:rounded-[34px] sm:border sm:border-black/[0.08] sm:shadow-[0_24px_64px_-16px_rgba(15,23,42,0.16)]">
        {/* Simulated WeChat Mini Program Top Navigation Bar */}
        <header className="sticky top-0 z-30 shrink-0 border-b border-black/[0.05] bg-white/95 backdrop-blur-md">
          {/* Subtle mobile status bar for desktop mini-program frame realism */}
          <div className="hidden h-5 items-center justify-between px-5 pt-1 text-[11px] font-medium text-[#1F2329]/70 tabular-nums sm:flex">
            <span>09:41</span>
            <span className="text-[10px] tracking-tight text-[#6B7280]">善意雷达 · 演示原型</span>
          </div>

          <div className="flex h-11 items-center justify-between px-3">
            {/* Left Zone: Back button on secondary pages, brand indicator on root tabs */}
            <div className="flex min-w-[88px] items-center">
              {isSubPage ? (
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="返回上一页"
                  className="flex min-h-[44px] items-center gap-0.5 pr-3 text-sm font-medium text-[#1F2329] transition-colors hover:text-[#D94E1F] active:opacity-70"
                >
                  <ChevronLeft className="h-5 w-5" />
                  <span className="whitespace-nowrap">返回</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onGoHome}
                  className="flex min-h-[44px] items-center gap-1.5 text-left"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FFF0E8] text-[#D94E1F]">
                    <Radio className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-semibold text-[#1F2329] whitespace-nowrap">
                    善意雷达
                  </span>
                </button>
              )}
            </div>

            {/* Center Zone: Page Title */}
            <h1 className="max-w-[160px] truncate text-center text-[15px] font-semibold text-[#1F2329]">
              {pageTitle}
            </h1>

            {/* Right Zone: Authentic WeChat Mini Program Capsule */}
            <div className="flex min-w-[88px] items-center justify-end">
              <div className="flex h-[30px] w-[82px] items-center rounded-full border border-black/10 bg-white/90">
                <button
                  type="button"
                  onClick={() => setCapsuleMenuOpen(true)}
                  aria-label="更多小程序选项"
                  className="flex h-full flex-1 items-center justify-center text-[#1F2329] transition-colors hover:bg-black/[0.04] rounded-l-full"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
                <span className="h-3.5 w-px bg-black/10" aria-hidden="true" />
                <button
                  type="button"
                  onClick={onGoHome}
                  aria-label="回到首页"
                  title="回到首页"
                  className="flex h-full flex-1 items-center justify-center text-[#1F2329] transition-colors hover:bg-black/[0.04] rounded-r-full"
                >
                  <CircleDot className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Scrollable Viewport */}
        <main
          ref={scrollContainerRef}
          className="no-scrollbar relative flex-1 overflow-y-auto overscroll-contain"
        >
          {children}
        </main>

        {/* Fixed Bottom TabBar (only on root 4 tabs) */}
        {!isSubPage && (
          <nav
            aria-label="主导航"
            className="shrink-0 border-t border-black/[0.06] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
          >
            <div className="grid h-[58px] grid-cols-4 items-center">
              {TAB_ITEMS.map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectTab(id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors ${
                      isActive ? 'text-[#D94E1F]' : 'text-[#6B7280] hover:text-[#1F2329]'
                    }`}
                  >
                    <Icon className="h-[21px] w-[21px]" strokeWidth={isActive ? 2.2 : 1.75} />
                    <span className={`text-[11px] leading-tight whitespace-nowrap ${isActive ? 'font-semibold' : 'font-medium'}`}>
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Toast Feedback */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute inset-x-6 bottom-24 z-50 flex justify-center"
          >
            <div className="rounded-xl bg-[#1F2329]/92 px-4 py-2.5 text-center text-xs font-medium text-white shadow-lg">
              {toastMessage}
            </div>
          </div>
        )}

        {/* WeChat Capsule Bottom Action Sheet */}
        {capsuleMenuOpen && (
          <div className="absolute inset-0 z-50 flex flex-col justify-end bg-black/40 backdrop-blur-[1px]">
            <div
              className="flex-1"
              onClick={() => setCapsuleMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="rounded-t-2xl bg-white px-4 pb-6 pt-3 shadow-2xl">
              <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-black/15" />
              <div className="mb-2 flex items-center justify-between px-1">
                <div>
                  <p className="text-sm font-semibold text-[#1F2329]">善意雷达</p>
                  <p className="text-xs text-[#6B7280]">让需求被看见，让善意找到回应</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCapsuleMenuOpen(false)}
                  aria-label="关闭菜单"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#6B7280] hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="divide-y divide-black/[0.06] overflow-hidden rounded-xl border border-black/[0.06] bg-[#FAF9F7]">
                <button
                  type="button"
                  onClick={() => {
                    setCapsuleMenuOpen(false);
                    onShareApp();
                  }}
                  className="flex min-h-[48px] w-full items-center gap-3 px-4 text-left text-sm font-medium text-[#1F2329] hover:bg-black/[0.03]"
                >
                  <Share2 className="h-4 w-4 text-[#D94E1F]" />
                  <span>分享「善意雷达」给好友</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCapsuleMenuOpen(false);
                    setGuideOpen(true);
                  }}
                  className="flex min-h-[48px] w-full items-center gap-3 px-4 text-left text-sm font-medium text-[#1F2329] hover:bg-black/[0.03]"
                >
                  <BookOpen className="h-4 w-4 text-[#2D6A4F]" />
                  <span>查看核心演示流程指引</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCapsuleMenuOpen(false);
                    onResetDemo();
                  }}
                  className="flex min-h-[48px] w-full items-center gap-3 px-4 text-left text-sm font-medium text-[#B84514] hover:bg-black/[0.03]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>重置所有原型演示数据</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Prototype Demo Walkthrough Modal */}
        {guideOpen && (
          <div className="absolute inset-0 z-50 flex items-end bg-black/45 p-3 sm:items-center">
            <div className="w-full rounded-2xl bg-white p-5 shadow-2xl">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#1F2329]">原型演示流程说明</h2>
                <button
                  type="button"
                  onClick={() => setGuideOpen(false)}
                  aria-label="关闭说明"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#6B7280] hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mb-3 text-xs leading-relaxed text-[#6B7280]">
                本原型模拟「需求发现 → 能力登记 → 智能匹配 → 机构承接 → 服务反馈」完整公益链路。所有数据均保存在本地浏览器，不涉及真实登录或机构后台。
              </p>
              <ol className="space-y-2 text-xs leading-relaxed text-[#374151] tabular-nums">
                <li>1. 在首页点击「寻找公益机会」或直接点击「社区数字助老志愿者招募」。</li>
                <li>2. 查看需求详情与安全边界，点击底部「我要报名」进入「点亮者档案」。</li>
                <li>3. 勾选「智能手机使用」「社区助老」「线下」等并保存，即收到「善意邀请」。</li>
                <li>4. 提交报名后，可在详情页或「我的报名」中使用「演示机构确认」逐步体验履约至生成行动记录。</li>
                <li>5. 点击底部「发布」Tab，可提交个人需求线索或机构正式需求，并在「我的」查看待审核状态。</li>
              </ol>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="mt-4 flex h-11 w-full items-center justify-center rounded-xl bg-[#D94E1F] text-sm font-medium text-white hover:bg-[#C44419]"
              >
                开始体验
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

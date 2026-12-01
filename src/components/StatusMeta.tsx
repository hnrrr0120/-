import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileText,
  HandHeart,
  Hourglass,
  PlayCircle,
  XCircle,
} from 'lucide-react';
import type { ApplicationStatus, Demand } from '../types';

export function getApplicationStatusMeta(status: ApplicationStatus): {
  label: string;
  desc: string;
  textColor: string;
  bgTint: string;
  Icon: typeof Clock;
} {
  switch (status) {
    case 'pending_review':
      return {
        label: '报名审核中',
        desc: '已提交报名，等待机构确认',
        textColor: 'text-[#B84514]',
        bgTint: 'bg-[#FFF3EC]',
        Icon: Clock,
      };
    case 'confirmed':
      return {
        label: '已确认',
        desc: '机构已确认报名，将由工作人员联系安排',
        textColor: 'text-[#2D6A4F]',
        bgTint: 'bg-[#EAF3EE]',
        Icon: CheckCircle2,
      };
    case 'in_progress':
      return {
        label: '执行中',
        desc: '公益行动正在开展中，请遵守安全边界与约定',
        textColor: 'text-[#1D5B79]',
        bgTint: 'bg-[#EDF5F9]',
        Icon: PlayCircle,
      };
    case 'pending_completion':
      return {
        label: '待确认',
        desc: '你已标记服务完成，等待机构确认并生成记录',
        textColor: 'text-[#9A5B13]',
        bgTint: 'bg-[#FDF6E9]',
        Icon: Hourglass,
      };
    case 'completed':
      return {
        label: '已完成',
        desc: '机构已确认服务完成，已归档至公益行动记录',
        textColor: 'text-[#2D6A4F]',
        bgTint: 'bg-[#EAF3EE]',
        Icon: CheckCircle2,
      };
    case 'withdrawn':
      return {
        label: '已退出',
        desc: '你已主动退出本次尚未确认的报名',
        textColor: 'text-[#6B7280]',
        bgTint: 'bg-[#F3F4F6]',
        Icon: XCircle,
      };
  }
}

export function DemandCover({
  demand,
  aspectClass = 'aspect-[16/9]',
}: {
  demand: Demand;
  aspectClass?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (demand.imageUrl && !imgError) {
    return (
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#EFECE7]`}>
        <img
          src={demand.imageUrl}
          alt={demand.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full ${aspectClass} flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FBF6F0] via-[#F4EFE8] to-[#EAE3D8] p-4`}
    >
      <div className="flex items-center justify-between text-xs text-[#6E675F]">
        <span className="font-medium">{demand.category}</span>
        <span>{demand.mode}</span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className="line-clamp-2 text-sm font-semibold leading-snug text-[#2C2825]">
          {demand.title}
        </p>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[#D94E1F]">
          {demand.mode === '线上' ? (
            <FileText className="h-4 w-4" />
          ) : (
            <HandHeart className="h-4 w-4" />
          )}
        </div>
      </div>
    </div>
  );
}

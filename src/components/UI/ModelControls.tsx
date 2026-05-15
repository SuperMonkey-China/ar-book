import React from 'react';
import { Button } from '../common/Button';

interface ModelControlsProps {
  onRotateToggle?: () => void;
  onScaleUp?: () => void;
  onScaleDown?: () => void;
  onPlayVideo?: () => void;
  onFullscreenVideo?: () => void;
  pageName?: string;
  isAutoRotating?: boolean;
}

export function ModelControls({
  onRotateToggle,
  onScaleUp,
  onScaleDown,
  onPlayVideo,
  onFullscreenVideo,
  pageName,
  isAutoRotating = true,
}: ModelControlsProps) {
  return (
    <div className="ar-overlay fade-in">
      {/* 顶部信息栏 */}
      <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
        <div className="bg-black/40 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/10">
          <p className="text-white text-sm font-medium">{pageName || '识别成功'}</p>
        </div>
      </div>

      {/* 底部控制栏 */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-center justify-center gap-3">
          {/* 旋转切换 */}
          <button
            className={`w-12 h-12 rounded-full backdrop-blur-sm border border-white/10 flex items-center justify-center transition-colors ${
              isAutoRotating ? 'bg-indigo-500/40 text-white' : 'bg-white/10 text-white/60'
            }`}
            onClick={onRotateToggle}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 11-6.22-8.56" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
          </button>

          {/* 缩小 */}
          <button
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={onScaleDown}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>

          {/* 放大 */}
          <button
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={onScaleUp}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>

          {/* AR空间播放视频 */}
          <button
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={onPlayVideo}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </button>

          {/* 全屏播放视频 */}
          <button
            className="w-12 h-12 rounded-full bg-indigo-500/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:bg-indigo-500/60 transition-colors"
            onClick={onFullscreenVideo}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

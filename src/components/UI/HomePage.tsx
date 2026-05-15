import React from 'react';
import { Button } from '../common/Button';

interface HomePageProps {
  onStartScan: () => void;
}

export function HomePage({ onStartScan }: HomePageProps) {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-black">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      {/* 内容 */}
      <div className="relative z-10 flex flex-col items-center px-8 text-center">
        {/* Logo / 标题区域 */}
        <div className="mb-12">
          <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 12L24 6L40 12V30L24 42L8 30V12Z"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M24 6V42"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M8 12L24 22L40 12"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="24" cy="22" r="4" fill="white" fillOpacity="0.3" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-3">
            灵狡 AR绘本
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-xs">
            扫描绘本页面，开启AR奇幻之旅
          </p>
        </div>

        {/* 功能说明 */}
        <div className="flex gap-6 mb-12 text-sm text-gray-500">
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <span>AR识别</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span>3D模型</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
            <span>视频播放</span>
          </div>
        </div>

        {/* 开始按钮 */}
        <Button variant="primary" size="lg" onClick={onStartScan}>
          开始扫描
        </Button>

        <p className="mt-6 text-xs text-gray-600">
          请确保已授予相机权限
        </p>
      </div>
    </div>
  );
}

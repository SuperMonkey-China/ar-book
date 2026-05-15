import React from 'react';

interface ScanGuideProps {
  isScanning: boolean;
  onTargetFound?: boolean;
}

export function ScanGuide({ isScanning, onTargetFound }: ScanGuideProps) {
  if (onTargetFound) return null;

  return (
    <div className="ar-overlay">
      {/* 扫描框 */}
      {isScanning && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-64 h-64">
            {/* 四角标记 */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/60 rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/60 rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/60 rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white/60 rounded-br-lg" />

            {/* 扫描线 */}
            <div className="scan-line absolute left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent" />

            {/* 中心脉冲 */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border border-white/20 pulse-ring" />
            </div>
          </div>
        </div>
      )}

      {/* 提示文字 */}
      <div className="absolute bottom-24 left-0 right-0 flex flex-col items-center gap-2">
        <p className="text-white/80 text-sm font-medium tracking-wide">
          {isScanning ? '将相机对准绘本页面' : '正在启动相机...'}
        </p>
        <p className="text-white/40 text-xs">
          {isScanning ? '确保页面完整出现在画面中' : '请稍候'}
        </p>
      </div>
    </div>
  );
}

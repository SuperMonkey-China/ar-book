import { useState, useCallback, useRef } from 'react';
import MindAR from 'mind-ar/dist/mindar-image-three.prod.js';

export interface ARSessionState {
  isStarted: boolean;
  isTargetFound: boolean;
  targetIndex: number | null;
  error: string | null;
}

export function useARSession() {
  const [state, setState] = useState<ARSessionState>({
    isStarted: false,
    isTargetFound: false,
    targetIndex: null,
    error: null,
  });

  const mindarRef = useRef<any>(null);

  const startSession = useCallback(async (container: HTMLElement) => {
    try {
      const mindarThree = new (MindAR as any).MindARThree({
        container,
        imageTargetSrc: '/targets/book-targets.mind',
        maxTrack: 2,
        uiLoading: 'no',
        uiScanning: 'no',
        uiError: 'no',
      });

      mindarRef.current = mindarThree;

      await mindarThree.start();

      // 监听目标识别事件
      mindarThree.anchors.forEach((anchor: any, index: number) => {
        anchor.onTargetFound = () => {
          setState((prev) => ({
            ...prev,
            isTargetFound: true,
            targetIndex: index,
          }));
        };
        anchor.onTargetLost = () => {
          setState((prev) => ({
            ...prev,
            isTargetFound: false,
            targetIndex: null,
          }));
        };
      });

      setState((prev) => ({ ...prev, isStarted: true }));
    } catch (err: any) {
      setState((prev) => ({
        ...prev,
        error: err?.message || 'AR会话启动失败',
      }));
    }
  }, []);

  const stopSession = useCallback(() => {
    if (mindarRef.current) {
      mindarRef.current.stop();
      mindarRef.current = null;
    }
    setState({
      isStarted: false,
      isTargetFound: false,
      targetIndex: null,
      error: null,
    });
  }, []);

  return {
    ...state,
    startSession,
    stopSession,
    mindarRef,
  };
}

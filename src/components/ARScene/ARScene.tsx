import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import { ScanGuide } from '../UI/ScanGuide';
import { ModelControls } from '../UI/ModelControls';
import { VideoOverlay } from '../UI/VideoOverlay';
import { LoadingScreen } from '../UI/LoadingScreen';
import { getBookPageByTargetIndex } from '../../data/bookPages';
import type { BookPage } from '../../data/bookPages';
import { bookPages } from '../../data/bookPages';

interface ARSceneProps {
  onBack: () => void;
}

type DisplayMode = 'model' | 'video-ar' | 'video-fullscreen';

export function ARScene({ onBack }: ARSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.Camera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const mindarRef = useRef<any>(null);
  const animFrameRef = useRef<number>(0);

  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isTargetFound, setIsTargetFound] = useState(false);
  const [currentPage, setCurrentPage] = useState<BookPage | null>(null);
  const [displayMode, setDisplayMode] = useState<DisplayMode>('model');
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [modelScale, setModelScale] = useState(1);
  const [isARVideoPlaying, setIsARVideoPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const anchorGroupRefs = useRef<Map<number, THREE.Group>>(new Map());
  const isAutoRotatingRef = useRef(true);
  const modelScaleRef = useRef(1);

  // 启动MindAR
  useEffect(() => {
    let mounted = true;

    async function initAR() {
      if (!containerRef.current) return;

      try {
        setLoadingProgress(10);

        // 动态导入MindAR
        const MindARModule = await import('mind-ar/dist/mindar-image-three.prod.js');
        const MindAR3 = MindARModule.default || MindARModule;

        setLoadingProgress(30);

        const mindarThree = new (MindAR3 as any).MindARThree({
          container: containerRef.current,
          imageTargetSrc: '/targets/book-targets.mind',
          maxTrack: 2,
          uiLoading: 'no',
          uiScanning: 'no',
          uiError: 'no',
        });

        mindarRef.current = mindarThree;

        const { renderer, scene, camera } = mindarThree;
        rendererRef.current = renderer;
        sceneRef.current = scene;
        cameraRef.current = camera;

        // 设置渲染器
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;

        setLoadingProgress(50);

        // 添加环境光
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(1, 1, 1);
        scene.add(directionalLight);

        setLoadingProgress(70);

        // 为每个页面创建锚点3D内容
        const { anchors } = mindarThree;
        anchors.forEach((anchor: any, index: number) => {
          const page = getBookPageByTargetIndex(index);
          const anchorGroup = anchor.group; // MindAR提供的Three.js Group
          anchorGroupRefs.current.set(index, anchorGroup);

          // 创建占位几何体
          if (page) {
            const placeholderGroup = new THREE.Group();

            let geometry: THREE.BufferGeometry;
            switch (page.model.placeholder.geometry) {
              case 'sphere':
                geometry = new THREE.SphereGeometry(0.6, 32, 32);
                break;
              case 'torus':
                geometry = new THREE.TorusGeometry(0.5, 0.2, 16, 32);
                break;
              case 'dodecahedron':
                geometry = new THREE.DodecahedronGeometry(0.6, 0);
                break;
              default:
                geometry = new THREE.BoxGeometry(1, 1, 1);
            }

            const material = new THREE.MeshStandardMaterial({
              color: new THREE.Color(page.model.placeholder.color),
              emissive: new THREE.Color(page.model.placeholder.color),
              emissiveIntensity: 0.1,
              metalness: 0.3,
              roughness: 0.4,
              transparent: true,
              opacity: 0.9,
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.y = 0.5;
            mesh.userData.isModel = true;
            placeholderGroup.add(mesh);

            // 添加粒子环绕效果
            const particleCount = 50;
            const particlePositions = new Float32Array(particleCount * 3);
            for (let i = 0; i < particleCount; i++) {
              const angle = (i / particleCount) * Math.PI * 2;
              const radius = 1.2 + Math.random() * 0.5;
              particlePositions[i * 3] = Math.cos(angle) * radius;
              particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 1.5 + 0.5;
              particlePositions[i * 3 + 2] = Math.sin(angle) * radius;
            }
            const particleGeometry = new THREE.BufferGeometry();
            particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
            const particleMaterial = new THREE.PointsMaterial({
              color: new THREE.Color(page.model.placeholder.color),
              size: 0.03,
              transparent: true,
              opacity: 0.6,
              sizeAttenuation: true,
            });
            const particles = new THREE.Points(particleGeometry, particleMaterial);
            particles.userData.isParticle = true;
            placeholderGroup.add(particles);

            anchorGroup.add(placeholderGroup);
          }

          // 目标识别事件
          anchor.onTargetFound = () => {
            if (!mounted) return;
            const foundPage = getBookPageByTargetIndex(index);
            if (foundPage) {
              setIsTargetFound(true);
              setCurrentPage(foundPage);
              setDisplayMode('model');
              setModelScale(foundPage.model.placeholder.scale);
            }
          };

          anchor.onTargetLost = () => {
            if (!mounted) return;
            setIsTargetFound(false);
            setCurrentPage(null);
            setDisplayMode('model');
            setIsARVideoPlaying(false);
          };
        });

        setLoadingProgress(85);

        // 启动AR
        await mindarThree.start();

        setLoadingProgress(100);
        if (mounted) {
          setIsLoading(false);
        }

        // 渲染循环
        const clock = new THREE.Clock();
        function animate() {
          if (!mounted) return;
          const delta = clock.getDelta();
          mindarThree.update(delta);

          // 更新锚点中的3D内容
          anchorGroupRefs.current.forEach((group) => {
            group.traverse((child) => {
              if ((child as THREE.Mesh).userData?.isModel && isAutoRotatingRef.current) {
                child.rotation.y += delta * 0.5;
                child.rotation.x += delta * 0.2;
              }
              if ((child as THREE.Points).userData?.isParticle) {
                child.rotation.y += delta * 0.3;
              }
            });
          });

          animFrameRef.current = requestAnimationFrame(animate);
        }
        animate();
      } catch (err: any) {
        console.error('AR initialization error:', err);
        if (mounted) {
          setError(err?.message || 'AR初始化失败，请确保在HTTPS环境下使用');
          setIsLoading(false);
        }
      }
    }

    initAR();

    return () => {
      mounted = false;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      if (mindarRef.current) {
        try {
          mindarRef.current.stop();
        } catch (e) {
          // ignore cleanup errors
        }
      }
    };
  }, []);

  // 控制处理函数
  const handleRotateToggle = useCallback(() => {
    setIsAutoRotating((prev) => {
      isAutoRotatingRef.current = !prev;
      return !prev;
    });
  }, []);

  const handleScaleUp = useCallback(() => {
    setModelScale((prev) => {
      const newScale = Math.min(prev + 0.2, 3);
      modelScaleRef.current = newScale;
      // 更新锚点中的模型缩放
      anchorGroupRefs.current.forEach((group) => {
        group.traverse((child) => {
          if ((child as THREE.Mesh).userData?.isModel) {
            child.parent?.scale.setScalar(newScale);
          }
        });
      });
      return newScale;
    });
  }, []);

  const handleScaleDown = useCallback(() => {
    setModelScale((prev) => {
      const newScale = Math.max(prev - 0.2, 0.2);
      modelScaleRef.current = newScale;
      anchorGroupRefs.current.forEach((group) => {
        group.traverse((child) => {
          if ((child as THREE.Mesh).userData?.isModel) {
            child.parent?.scale.setScalar(newScale);
          }
        });
      });
      return newScale;
    });
  }, []);

  const handlePlayARVideo = useCallback(() => {
    setDisplayMode('video-ar');
    setIsARVideoPlaying(true);
  }, []);

  const handleFullscreenVideo = useCallback(() => {
    setDisplayMode('video-fullscreen');
  }, []);

  const handleCloseVideoOverlay = useCallback(() => {
    setDisplayMode('model');
    setIsARVideoPlaying(false);
  }, []);

  return (
    <div className="fixed inset-0 bg-black">
      {/* AR容器 */}
      <div ref={containerRef} className="ar-container" />

      {/* 加载画面 */}
      {isLoading && (
        <LoadingScreen
          progress={loadingProgress}
          message="正在启动AR引擎..."
        />
      )}

      {/* 错误提示 */}
      {error && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 p-8">
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 max-w-sm text-center">
            <p className="text-red-400 text-sm mb-4">{error}</p>
            <button
              className="px-6 py-2 rounded-full bg-white/10 text-white text-sm hover:bg-white/20 transition-colors"
              onClick={onBack}
            >
              返回首页
            </button>
          </div>
        </div>
      )}

      {/* 扫描引导 */}
      {!isLoading && !error && !isTargetFound && (
        <>
          <ScanGuide isScanning={true} onTargetFound={false} />
          {/* 返回按钮 */}
          <button
            className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white"
            onClick={onBack}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
        </>
      )}

      {/* 识别成功后的控制面板 */}
      {!isLoading && !error && isTargetFound && currentPage && displayMode !== 'video-fullscreen' && (
        <ModelControls
          pageName={currentPage.name}
          isAutoRotating={isAutoRotating}
          onRotateToggle={handleRotateToggle}
          onScaleUp={handleScaleUp}
          onScaleDown={handleScaleDown}
          onPlayVideo={handlePlayARVideo}
          onFullscreenVideo={handleFullscreenVideo}
        />
      )}

      {/* 全屏视频播放 */}
      {!isLoading && !error && currentPage && displayMode === 'video-fullscreen' && (
        <VideoOverlay
          videoUrl={currentPage.video.url}
          isOpen={true}
          onClose={handleCloseVideoOverlay}
        />
      )}
    </div>
  );
}

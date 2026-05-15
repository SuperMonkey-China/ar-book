import React, { useRef, useEffect, useState, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { loadVideo, createVideoTexture } from '../../utils/mediaLoader';

interface ARVideoPlayerProps {
  videoUrl: string;
  scale?: number;
  position?: [number, number, number];
  isPlaying?: boolean;
}

export function ARVideoPlayer({
  videoUrl,
  scale = 1,
  position = [0, 0, 0],
  isPlaying = false,
}: ARVideoPlayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [video, setVideo] = useState<HTMLVideoElement | null>(null);
  const [texture, setTexture] = useState<THREE.VideoTexture | null>(null);

  useEffect(() => {
    let mounted = true;

    async function initVideo() {
      try {
        const videoEl = await loadVideo(videoUrl);
        if (!mounted) return;
        setVideo(videoEl);
        const tex = createVideoTexture(videoEl);
        setTexture(tex);
      } catch (err) {
        console.error('Failed to load AR video:', err);
      }
    }

    initVideo();

    return () => {
      mounted = false;
      if (video) {
        video.pause();
        video.src = '';
      }
    };
  }, [videoUrl]);

  useEffect(() => {
    if (!video) return;
    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying, video]);

  if (!texture) return null;

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <planeGeometry args={[1.6, 0.9]} />
      <meshBasicMaterial map={texture} side={THREE.DoubleSide} transparent opacity={0.95} />
    </mesh>
  );
}

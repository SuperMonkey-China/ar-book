declare module 'mind-ar/dist/mindar-image-three.prod.js' {
  export class MindARThree {
    constructor(options: {
      container: HTMLElement;
      imageTargetSrc: string;
      maxTrack?: number;
      uiLoading?: string;
      uiScanning?: string;
      uiError?: string;
    });
    renderer: any;
    scene: any;
    camera: any;
    anchors: any[];
    start(): Promise<void>;
    stop(): void;
    update(delta: number): void;
  }
  export default MindARThree;
}

declare module 'mind-ar' {
  export class MindARThree {
    constructor(options: {
      container: HTMLElement;
      imageTargetSrc: string;
      maxTrack?: number;
      uiLoading?: string;
      uiScanning?: string;
      uiError?: string;
    });
    renderer: any;
    scene: any;
    camera: any;
    anchors: any[];
    start(): Promise<void>;
    stop(): void;
    update(delta: number): void;
  }
}

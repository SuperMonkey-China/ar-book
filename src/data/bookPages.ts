export interface BookPage {
  id: string;
  name: string;
  targetIndex: number;
  model: {
    type: 'placeholder' | 'gltf';
    placeholder: {
      geometry: 'box' | 'sphere' | 'torus' | 'dodecahedron';
      color: string;
      scale: number;
    };
    gltfUrl?: string;
  };
  video: {
    url: string;
    arScale: number;
    arPosition: [number, number, number];
  };
  description: string;
}

export const bookPages: BookPage[] = [
  {
    id: 'page-1',
    name: '奇幻森林',
    targetIndex: 0,
    model: {
      type: 'placeholder',
      placeholder: {
        geometry: 'dodecahedron',
        color: '#4ade80',
        scale: 0.8,
      },
    },
    video: {
      url: '/assets/videos/sample-page1.mp4',
      arScale: 1,
      arPosition: [0, 0, 0],
    },
    description: '一片充满魔法的奇幻森林，树木闪烁着绿色的光芒',
  },
  {
    id: 'page-2',
    name: '星空漫游',
    targetIndex: 1,
    model: {
      type: 'placeholder',
      placeholder: {
        geometry: 'torus',
        color: '#818cf8',
        scale: 0.6,
      },
    },
    video: {
      url: '/assets/videos/sample-page2.mp4',
      arScale: 1,
      arPosition: [0, 0, 0],
    },
    description: '浩瀚星空中漫游，紫色的星云环绕四周',
  },
];

export function getBookPageByTargetIndex(targetIndex: number): BookPage | undefined {
  return bookPages.find((page) => page.targetIndex === targetIndex);
}

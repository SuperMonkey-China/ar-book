# AR绘本测试目标文件说明

此目录应放置 MindAR 编译后的图像追踪目标文件(.mind)。

## 如何生成 .mind 文件

1. 访问 MindAR Image Tracker Compiler: https://hirotomoham.github.io/blog/mind-ar-js-how-to-create-image-targets/
2. 上传绘本页面的高清图片(JPG/PNG)
3. 编译生成 .mind 文件
4. 将生成的文件命名为 `book-targets.mind` 并放入此目录

## 要求
- 图片需有足够的特征点(细节丰富)
- 避免纯色/渐变等缺乏细节的图片
- 推荐图片分辨率 1000px 以上
- 每张图片对应绘本的一个页面

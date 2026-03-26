# UI 原型图提示词 (UI Prompts)

本文档包含根据产品需求文档（Product-Spec.md）生成的原型图提示词，可用于 Midjourney、DALL-E、Stable Diffusion 等工具生成设计稿。

---

## 设计风格与配色

**视觉风格**：Cyberpunk / Neon Futurism（赛博朋克）

**风格说明**：选择赛博朋克风格是因为产品目标用户是18-35岁的年轻音乐爱好者，该风格能体现潮流感和科技感，与"破破"音乐产品的创新定位契合。深色背景搭配霓虹渐变，营造未来感的视觉体验，符合年轻用户对潮流科技的追求。

**配色方案**：
- **主色（霓虹粉）**：#ff2d95 - 用于主按钮、强调元素、高亮文字
- **辅助色（电光蓝）**：#00f0ff - 用于次要按钮、链接、hover效果
- **辅助色（赛博紫）**：#8b5cf6 - 用于渐变、装饰元素
- **背景色（深黑）**：#0a0a0f - 页面主背景
- **背景渐变**：#1a1a2e - 用于卡片、区域背景
- **文字色**：#ffffff（标题）、#9ca3af（正文）
- **边框色**：#ff2d95/30（霓虹发光边框）、#00f0ff/30

---

## 核心 UI 提示词

### 界面 1：Hero 区域 - 版本 A（故障效果 + 渐变文字）

**功能描述**：页面顶部核心展示区域，包含产品名称、标语和下载按钮。

**提示词**：
```
A sleek cyberpunk landing page hero section for a music app called "破破", featuring a bold glitch effect title "破破" with neon pink (#ff2d95) gradient text, subtitle "欧美音乐的破界之选" in white, dynamic neon grid background with floating geometric shapes, three action buttons: "下载桌面客户端" with neon cyan (#00f0ff) border glow, "下载移动端" with gradient fill, "在线聆听" with purple (#8b5cf6) accent, dark background (#0a0a0f) with subtle scan lines and holographic effects, floating circuit board elements, cyberpunk decorative corners, professional UI design, high-quality, polished, award-winning, 1920x1080, 16:9 aspect ratio
```

**使用建议**：这个版本强调故障效果和霓虹发光，适合追求强烈视觉冲击的用户。

---

### 界面 1：Hero 区域 - 版本 B（简约霓虹线）

**功能描述**：页面顶部核心展示区域，简化装饰更突出内容。

**提示词**：
```
Minimalist cyberpunk hero section for music download website, clean neon outline design, product name "破破" in bold white with pink neon underline glow, subtitle below, three call-to-action buttons with subtle neon borders: desktop download, mobile download, online listen, dark theme (#0a0a0f) with thin cyan (#00f0ff) grid lines, floating music note icons with low opacity, professional UI, modern,elegant, high-quality, 1920x1080, 16:9
```

**使用建议**：这个版本更简洁，适合喜欢简约风格的用户，视觉上更清爽。

---

### 界面 1：Hero 区域 - 版本 C（全息渐变）

**功能描述**：使用全息渐变效果营造科技感。

**提示词**：
```
Futuristic cyberpunk hero with holographic gradient aesthetic, title "破破" with shifting rainbow neon effect using pink (#ff2d95) and cyan (#00f0ff), glossy glassmorphism buttons with blur effect, holographic background with animated light streaks, cyber aesthetic, dark (#0a0a0f) base with neon reflections, premium feel, detailed UI elements, high-end design, 1920x1080
```

**使用建议**：这个版本有强烈的科技感和未来感，适合追求前卫设计的用户。

---

### 界面 2：下载按钮组（桌面端 macOS/Windows）- 版本 A

**功能描述**：桌面端下载按钮，提供 macOS 和 Windows 两个平台选择。

**提示词**：
```
Cyberpunk desktop download button group, main button with gradient fill (pink to purple), hover reveals dropdown menu with two options: "macOS 版" with Apple logo icon, "Windows 版" with Windows logo icon, neon cyan (#00f0ff) glow border on hover, dark background card (#1a1a2e), subtle animated scan line effect on button surface, glassmorphism dropdown panel, professional UI, polished, 400x200, aspect ratio depends on container
```

**使用建议**：适合展示桌面端下载入口，强调悬停交互效果。

---

### 界面 2：下载按钮组 - 版本 B

**功能描述**：使用更赛博朋克的文字描述风格。

**提示词**：
```
Cyberpunk-styled platform selector buttons, "DOWNLOAD" text in futuristic font, neon pink (#ff2d95) gradient main button with glitch animation effect, dropdown reveals two platform options with glowing icons, each button has cyan (#00f0ff) circuit line decorations, dark card container with corner brackets aesthetic, matrix-style subtle background animation, futuristic, tech-forward UI, 450x250
```

**使用建议**：强调赛博朋克的技术感，适合热爱技术风格的用户。

---

### 界面 3：选项按钮组（iOS/Android）- 版本 A

**功能描述**：移动端下载按钮，提供 iOS 和 Android 两个平台选择。

**提示词**：
```
Mobile download button group for iOS and Android, two promotional cards side by side on mobile (stacked on smaller screens), iOS card with TestFlight icon and "获取" button, Android card with APK icon and "下载" button, both using neon pink (#ff2d95) accents, dark background (#1a1a2e) with subtle gradient, cyber icons in line style, touch-friendly size (min 44x44 touch target), responsive layout, professional UI, 390x844 mobile aspect ratio
```

**使用建议**：适合移动端展示，确保触摸友好的交互设计。

---

### 界面 4：界面截图展示 - 版本 A

**功能描述**：展示移动端和桌面端的产品截图。

**提示词**：
```
Cyberpunk screenshot gallery section, mobile screenshots displayed as three clickable cards in horizontal scroll, desktop screenshot in larger prominent display below, each screenshot inside neon-bordered device mockup frame, pink (#ff2d95) active indicator, cyan (#00f0ff) inactive dots, dark background with grid pattern, screenshot has slight glow effect, "界面展示" title with neon underline, tab navigation "移动端" / "桌面端", professional, polished UI, 1920x1080
```

**使用建议**：适合展示产品界面截图，强调设备边框和霓虹效果。

---

### 界面 4：界面截图展示 - 版本 B

**功能描述**：使用全息风格的截图展示。

**提示词**：
```
Holographic-style screenshot showcase, screenshots appear as floating holographic displays with subtle rainbow edge glow, gradient background (dark purple to black), interactive carousel with cyan navigation dots, glassmorphism container with blur effect, futuristic title "SCREENSHOTS" in tech font with scan line,cyberpunk aesthetic, premium, detailed, 1920x1080
```

**使用建议**：强调全息效果，适合追求科技感的用户。

---

### 界面 5：特性标签展示 - 版本 A

**功能描述**：展示产品核心数据指标的卡片区域。

**提示词**：
```
Feature stats section with 4 cyberpunk-style cards in grid layout, each card displays: "高达75GB" (music library size), "99.9%" (stability), "50+" (users), "4.9分" (rating), large numbers in neon pink (#ff2d95) with cyan (#00f0ff) labels below, cards have dark glassmorphism background with neon border on hover, holographic corner decorations, floating geometric elements, 2x2 grid on mobile, 4-in-row on desktop, professional UI, polished, 1920x600
```

**使用建议**：适合展示核心数据，强调数字的视觉突出效果。

---

### 界面 5：特性标签展示 - 版本 B

**功能描述**：使用数字仪表盘风格的特性展示。

**提示词**：
```
Data dashboard style feature section, each stat displayed as futuristic counter with glitch effect on numbers, neon glowing borders (pink for major, cyan for minor), dark panels with circuit board pattern background, "75GB" displayed as large digital readout with unit below, all four stats in sleek grid, animated glow pulse effect, cyberpunk HUD interface aesthetic, tech-forward, eye-catching, detailed, 1920x600
```

**使用建议**：强调数据仪表盘的科技感，适合热爱技术的用户。

---

## 交互流程提示词

### 流程 1：用户下载桌面客户端

**流程描述**：用户看到 Hero 区域的桌面端下载按钮，点击后选择对应平台开始下载。

**关键界面**：
- 界面 1：Hero 区域（含桌面端下载按钮）
- 界面 2：下载按钮下拉菜单（macOS/Windows 选择）

**提示词**：
```
Cyberpunk landing page desktop download user flow: Hero section with gradient download button, user hovers button reveals dropdown with platform options (macOS/Windows), each option has glowing icon, click triggers download, smooth animation throughout, neon highlight on active state, professional, polished, responsive from 1280px to 2560px width
```

---

### 流程 2：用户下载移动端应用

**流程描述**：用户看到移动端下载按钮，点击后跳转到对应平台下载页。

**关键界面**：
- 界面 1：Hero 区域（含移动端下载按钮）
- 界面 3：iOS/Android 平台选择

**提示词**：
```
Mobile app download flow for cyberpunk music app: Hero section with mobile download trigger button, reveals two options: TestFlight for iOS, direct APK download for Android, each card shows platform icon and action button, touch-friendly design (44px min touch targets), smooth transition animation, optimized for 320px to 768px width devices
```

---

### 流程 3：用户跳转在线播放器

**流程描述**：用户点击"在线聆听"按钮，跳转到在线播放器。

**关键界面**：
- 界面 1：Hero 区域（含"在线聆听"按钮）
- 外部链接：https://music.poche.pink

**提示词**：
```
Online player redirect flow: Hero section has "在线聆听" button with play icon within cyan neon circle, hover triggers glow pulse effect, click opens new tab to online player, professional transition, consistent cyberpunk styling, 1920x1080
```

---

## 设计建议

### 布局建议
- 桌面端：最大宽度 1280px，居中显示，留白区域使用动态网格背景
- 移动端：全宽布局，按钮组纵向堆叠，卡片 100% 宽度
- Hero 区域：视差滚动效果，背景动画随滚动变化

### 交互建议
- 按钮悬停：霓虹发光边框 + 微闪光故障效果
- 点击：缩小 0.95 比例 + 涟漪扩散效果
- 卡片悬停：边框发光增强 + 轻微上浮

### 动效建议
- 背景：动态霓虹网格线缓慢移动
- 标题：故障效果文字（Glitch）配合霓虹渐变
- 装饰元素：漂浮的几何图形，带有呼吸光效
- 扫描线：页面边缘偶发扫描线效果增强氛围

### 响应式设计
- **桌面端（≥1024px）**：完整布局，4列特性标签，按钮横排
- **平板端（768px-1023px）**：2列特性标签，按钮横排
- **移动端（<768px）**：单列布局，特性标签2x2堆叠，按钮纵向堆叠，截图轮播优化

---

## 使用指南

### 生成设计稿的步骤

1. **选择提示词版本**：根据你的偏好选择版本 A、B 或 C
2. **复制提示词**：将提示词完整复制到图像生成工具
3. **调整参数**：根据工具要求调整尺寸、风格强度等参数
4. **生成多个版本**：建议生成 2-3 个版本对比
5. **选择最佳方案**：选择最符合需求的设计稿
6. **反馈调整**：如果不满意，可以调整提示词重新生成

### 推荐的图像生成工具

- **Midjourney**：使用 `--ar 16:9` 参数，风格化设为高
- **DALL-E**：可生成多个版本，设计概念验证
- **Stable Diffusion**：可本地部署，适合迭代调整

### 常见问题

**Q：生成的图片不符合预期怎么办？**
A：调整提示词中的关键元素描述，或尝试不同的版本。

**Q：如何保持多个界面风格一致？**
A：使用相同的视觉风格和配色方案，在提示词中强调一致性。

**Q：生成的图片可以作为开发参考吗？**
A：可以，但可能需要调整细节以符合技术实现。建议与开发团队沟通。

---

## 版本历史

- 1.0.0 - 2026-03-26：根据 Product-Spec.md 1.0.0 生成
  - 新增：Hero 区域提示词（3个版本）
  - 新增：下载按钮组提示词（2个版本）
  - 新增：移动端下载按钮提示词
  - 新增：截图展示提示词（2个版本）
  - 新增：特性标签展示提示词（2个版本）
  - 新增：交互流程提示词（3个流程）

---

**文档版本**：1.0.0

**最后更新**：2026-03-26

**对应的产品文档**：Product-Spec.md 1.0.0

**下次更新计划**：根据设计稿反馈调整
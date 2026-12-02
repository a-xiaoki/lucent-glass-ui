# Lucent Glass UI · 流光玻璃

> 像光一样流动。

一套面向微信小程序的玻璃拟态（Glassmorphism）组件库与示例应用。视觉取自「光穿过玻璃」的层次与折射：半透明面板、动态高光、随手指流动的液态指示块。

- 英文名：**Lucent Glass UI**（`lg-` 前缀即 **Lucent Glass**）
- 中文名：**流光玻璃**
- 组件数量：**24 个**独立自定义组件
- 页面数量：**2 个**（示例应用首页 + 组件库展示页）

---

## 快速开始

```bash
# 1. 克隆
git clone https://github.com/<your-name>/lucent-glass-ui.git

# 2. 微信开发者工具 → 导入项目
#    目录选择仓库根目录，AppID 可用测试号，或替换为你自己的
```

`project.config.json` 中的 AppID 为演示用 `wxea56d78cf64a4227`，正式项目请替换。

| 页面 | 路径 | 说明 |
|------|------|------|
| 示例应用 | `pages/index/index` | 首页 / 组件目录 / 资源 / 会员 / 设置五个视图，含抽屉、弹层、轻提示 |
| 组件库 | `pages/components/components` | 24 个组件的可视化展示，支持深浅色切换 |

---

## 目录结构

```
lucent-glass-ui/
├── app.js / app.json / app.wxss     全局配置；示例应用的绝大部分视觉在 app.wxss
├── project.config.json
├── pages/
│   ├── index/                       示例应用
│   └── components/                  组件库展示页
└── components/                      24 个自定义组件（每个含 .wxml/.wxss/.js/.json）
```

---

## 组件清单

| 组件 | 用途 |
|------|------|
| `glass-card` | 玻璃卡片容器，支持 `glass` / `pressable` / `radius` |
| `glass-button` | 胶囊按钮，多种色调与尺寸 |
| `glass-input` | 输入框，含清除按钮 |
| `glass-search` | 搜索框 |
| `glass-cell` | 列表单元，支持左右插槽 |
| `glass-switch` | 开关，滑钮带弹性位移与挤压回弹 |
| `glass-slider` | 滑杆，拖动时数值与填充实时联动 |
| `glass-tabs` | 分段标签，`pill` 模式带液态滑动指示块，`line` 模式为下划线 |
| `glass-tabbar` | 底部标签栏，等宽子项 + 液态滑动指示块 |
| `glass-progress` | 进度条 |
| `glass-avatar` | 头像，支持状态点 |
| `glass-tag` | 标签 |
| `glass-icon` | 图标容器 |
| `glass-image` | 图片组件，带占位与圆角 |
| `glass-palette` | 配色选择器 |
| `glass-navbar` | 页面导航栏，自动适配状态栏，含深浅色切换胶囊 |
| `glass-drawer` | 抽屉，悬浮玻璃卡片 + 遮罩，滑入滑出 |
| `glass-sheet` | 底部弹层 |
| `glass-dialog` | 对话框 |
| `glass-toast` | 轻提示 |
| `glass-upload` | 上传区，支持缩略图预览与删除 |
| `glass-file` | 文件条目 |
| `glass-empty` | 空状态 |
| `glass-music` | 音乐卡，播放态下波形随节拍起伏 |

所有组件统一使用 `lg-` 前缀（Lucent Glass），对外只通过 `properties` / `events` / `slot` 暴露能力。

---

## 视觉与动效规范

| 项目 | 取值 |
|------|------|
| 主色 | `#5b67f2`（渐变至 `#8d9bff`） |
| 文字 | `#0a0e1a`，弱化 `#7d88a6` |
| 玻璃底色 | `rgba(255,255,255,.42 ~ .93)` 多层叠加 |
| 模糊 | 面板 `blur(34px) saturate(190%)`，胶囊 `blur(16px)` |
| 圆角 | 卡片 24~31px，胶囊 999px |
| 位移曲线 | `cubic-bezier(.18, 1.22, .34, 1)`，520ms |
| 挤压回弹 | `scale(1,1) → (1.14,.86) @38% → (.95,1.06) @72% → (1,1)` |
| 主题切换 | 全屏 `filter: invert(.92) hue-rotate(180deg)` + 蒙层渐隐渐显，约 320ms |

### 全局设计令牌

`app.wxss` 在 `page` 上统一声明令牌，组件内部通过 CSS 变量消费，改一处即可改变整套 UI：

```css
page {
  --ink: #0a0e1a;            /* 主文字 */
  --muted: #7d88a6;          /* 次要文字 */
  --muted-strong: #4d5872;
  --line: rgba(92, 108, 150, .14);
  --accent: #5b67f2;         /* 主色 */
  --accent-2: #6d7cf5;       /* 主色渐变起点 */
  --accent-strong: #4450c9;  /* 主色文字 */
  --accent-soft: rgba(91, 103, 242, .14);
  --danger: #ef5350;
  --success: #2bb98a;
  --warn: #f5a623;
  --glass-bg: rgba(255, 255, 255, .58);
  --glass-border: rgba(255, 255, 255, .7);
  --radius-card: 20px;
  --radius-pill: 999px;
  --ease-liquid: cubic-bezier(.18, 1.22, .34, 1);
  --dur-liquid: .52s;
}
```

组件默认是样式隔离的，因此 24 个组件都显式声明：

```js
Component({
  options: { styleIsolation: 'apply-shared' },
  // ...
});
```

这样全局/页面样式可以作用到组件内部，组件的 `lg-*` 样式也不会污染页面，既能统一视觉、又不会互相踩踏。想整体换肤时，只覆盖这一组变量即可，例如：

```css
page { --accent: #2bb98a; --accent-2: #4fd1a5; --accent-strong: #1d8f6a; }
```

### 液态指示块
分段、底栏、筛选等控件不使用「选中项自己变色」，而是由一块独立胶囊在选项之间滑动：

- 等宽控件（`glass-tabbar`、示例应用底栏/分段）：纯 CSS 百分比定位，`translateX(i * 100%)`，无需测量
- 宽度不等的控件（`glass-tabs` 的 `pill` 模式、分类筛选）：`SelectorQuery` 实测矩形后定位；测量成功前保留静态药丸，避免出现「无底色」的中间态

---

## 使用示例

**页面配置**

```json
{
  "usingComponents": {
    "glass-card": "/components/glass-card/glass-card",
    "glass-tabs": "/components/glass-tabs/glass-tabs",
    "glass-tabbar": "/components/glass-tabbar/glass-tabbar"
  }
}
```

**模板**

```html
<glass-card glass="{{true}}" pressable="{{true}}">
  <glass-tabs items="{{['设计','开发','交付']}}" active="{{tab}}" bind:change="onTab" />
</glass-card>

<glass-tabbar
  items="{{[{key:'home',label:'首页'},{key:'catalog',label:'组件'}]}}"
  active="{{current}}"
  bind:change="onTabbar" />
```

**逻辑**

```js
Page({
  data: { tab: '设计', current: 'home' },
  onTab(e) { this.setData({ tab: e.detail.value }); },
  onTabbar(e) { this.setData({ current: e.detail.key }); },
});
```

---

## 实现说明

- **样式继承**：`app.wxss` 在 `page` 上声明一套设计令牌，24 个组件统一设置 `styleIsolation: 'apply-shared'`，全局与页面样式可以作用到组件内部，组件也直接消费这些令牌——整套 UI 只有一套视觉，不会出现「同一个小程序里多个组件长相不同」。
- **布局陷阱**：`flex` 子项默认 `min-height: auto`，`scroll-view` 若需内部滚动，必须显式 `flex: 1; height: 0; min-height: 0`。
- **安全区**：底部 Dock 使用 `bottom: max(10px, env(safe-area-inset-bottom))`，容器内边距不再叠加安全区，避免内容区被压缩。
- **主题切换**：根容器需为普通流布局。`position: fixed` 的全屏容器在部分 WebView 中会被提升为独立合成层，导致 `filter` 过渡被跳过。
- **图标绘制**：播放/暂停等图标使用 CSS 几何图形而非字符字形，避免不同字体下的尺寸不一致。

---

## 兼容性

- 微信小程序基础库 2.x（WebView 渲染）
- 使用 `backdrop-filter`、`filter`、`env(safe-area-inset-*)`，低版本安卓内核上模糊效果可能降级为纯色
- 单位为 `px`，与设计稿 1:1 对应；如需自适应可整体替换为 `rpx`

---

## 版本

当前版本：`v0.7.3`

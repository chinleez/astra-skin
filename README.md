# Astra Terminal skin · 星穹终端皮肤

一个为 DeepSeek Harness 打造的科技科幻风格皮肤插件。启用后，整个界面会切换为深空指挥舱的视觉语言：午夜青蓝、青色信号光、蓝图网格、星轨徽记、轨道光环、输入框下方的静态「星穹终端」徽标，以及右下角会动的「星穹领航员」ASTRA-7。

> **English** — Astra Terminal is a sci-fi skin plugin for DeepSeek Harness: a deep-space command-deck palette, orbital emblems, a lively holographic corner navigator with 25 actions and 12 named combo routines, synthesized Web Audio sound effects, glitch / ripple / spark effects, and an idle-calm mode that pauses ambient animation when you are away.
>
> Repo: <https://github.com/chinleez/astra-skin> · Install from **Plugins → Add plugin** and pick this folder after cloning.

## 使用

1. 在「插件」中安装并启用 **星穹终端皮肤**（`@local/astra-skin`）。
2. 皮肤立即覆盖当前界面，无需新开会话。
3. 在「设置 → 外观」中切换浅色 / 深色 / 跟随系统，会得到两套科幻配色：
   - **轨道白昼**：浅色模式下的冰蓝蓝图主界面，侧栏、面板与背景使用同一套冷蓝色系。
   - **深空夜航**：深色模式下的午夜青蓝指挥舱。
4. 在「插件」中关闭本插件即可恢复原始外观；插件卸载时会移除自己注入的样式、主题覆盖与界面装饰。

从 GitHub 使用时：`git clone https://github.com/chinleez/astra-skin.git`，在 Harness 的「插件」页用「添加插件」选择克隆下来的目录即可，无需构建步骤（`client.js` 就是可直接加载的客户端 bundle）。

## 音效

星穹领航员自带一套用 Web Audio API 现场合成的科幻音色，不依赖任何音频文件，也不发起网络请求：

| 场景 | 声音 |
| --- | --- |
| 25 种动作 / 连招 | 每个动作一段 0.1–1.4 秒的电子啾鸣（挥手、起飞、旋转、咯咯笑等各有不同的音高走向与节奏；`sleepy` 是渐缓的下行哈欠音，`holo` 是上行滑音配滤波扫频） |
| 从闲置中被唤醒 | 一声轻柔的上行唤醒提示音（`wake`），与 CRT 抖闪同时出现 |
| 点击机器人 / 收起气泡 | 一声上行 / 下行的双音提示（双击时只播一次开合音，再叠上连招秀开场） |
| 静音 / 恢复音效 | 一声下行 / 上行的轻短提示 |
| 开启连招秀 | 一段上行的四音开场，此后每个动作接上专属啾鸣 |
| 输入框提交（进入跃迁） | 呼啸声 + 上升滑音 + 三声星尘铃音 |
| 等待用户输入 | 两声柔和的提示音 |
| 回合完成 | 四音上行成功和弦与闪亮尾音 |
| 停止连招秀 | 下行的收尾三音 |

- 浏览器要求先有一次用户手势才能出声：首次点击或按键后音效才会解锁；页面已有过交互时，热更新或重载后会依据浏览器的粘性激活状态自动恢复，无需再次点击。待命时的随机连招以 55% 音量轻声伴奏；会话运行中与等待应答时自动连招不发声，双击开启的连招秀仍会正常播放。
- 点击气泡头部（A7 右侧）的小喇叭即可一键静音/恢复；设置保存在浏览器 `localStorage` 的 `astra-skin.sound` 键里，刷新后仍然有效。
- 页面隐藏时会自动跳过播放；`prefers-reduced-motion` 下不会播放自动连招音效。

## 特性

- 使用 Harness 的 `ctx.theme.overrideTokens` 主题层，支持浅色 / 深色 / 跟随系统，并随主题快照即时重新着色。
- 输入框外框有一条缓慢绕行的青白流光（约 7.2 秒一圈），`prefers-reduced-motion` 下停住。
- 新会话首页的星图徽记与轨道光环；带慢速轨道动画，并尊重 `prefers-reduced-motion`。
- 输入框下方的静态「星穹终端」徽标（只是皮肤装饰，不表示连接状态），文案接入 Harness 语言服务。
- 右下角的动态「星穹领航员」是个开心的小家伙：会微笑、眨眼、摇摆双臂、悬浮和星轨环绕；鼠标靠近时眼睛会跟随指针。
- 外观采用黑曜玻璃面罩、冷白金属高光、斜向玻璃反光、眼灯双层渐变和少量香槟金传感器灯，避免纯扁平卡通的廉价感。
- 25 种动作与表情被编排成 12 套带名字的联合动作（连招）：好奇探索、心动派对、漫步观星、观星入梦、起飞巡游、星际问候、全息自检、太空舞步、跃迁启航、探头晚安、涟漪热身、招手欢呼。每套都串起 4–6 个动作，它会随机抽一套连续表演，而不是单个动作之间长时间傻站着。
- 三种新增动作特效：**信号故障**（SVG 切片 + 青 / 琥珀色散 + 抖动）、**星环涟漪**（三圈错峰扩散的轨道环）、**点击星尘**（每次单击机器人在身周炸开 10 颗星形粒子，约 0.9 秒消散）。全部是短时 CSS 动画，不引入新依赖，并沿用 `prefers-reduced-motion` 与闲置歇息规则。
- 又追加了几种轻量互动特效：**唤醒 CRT 抖闪**（从闲置歇息中被唤醒时，约 0.5 秒的亮度闪烁 + 上扫荧光带）、**天线信号弧**（`scan` / `telescope` 时从天线用 `stroke-dashoffset` 画出三圈信号弧）、**情绪粒子**（`love` 飘爱心、`cheer` / `stargaze` 飘星星、`giggle` 飘音符，约 1.6 秒消散）。同样只用短时 CSS 动画、不引入依赖。
- 本轮再添几笔：**打瞌睡（sleepy）**——眼睛慢慢合上、头垂下、飘起一串 z 字；**全息投影（holo）**——`clip-path` 自下而上扫出，叠上横向扫描线与面罩扫描光束；从闲置中被唤醒时还会响起一声轻柔的 **wake 唤醒提示音**，配合已有 CRT 抖闪；**回合完成**时飘起星芒。依旧只用短时 CSS 动画与 Web Audio 合成，不引入新依赖。
- 它不会死守一个原点：会在右下角安全区域内随机向上、下、左、右游弋，悬停或打开状态气泡时会停下来。
- 双击机器人，或点击气泡里的「播放连招秀」按钮，可开启或停止无限循环的「连招秀」：它会停在原地，依次循环全部 12 套联合动作，气泡状态行会显示当前那套的名字，不会播完一轮就停。
- 垂直起飞时，底部喷口会点亮蓝白等离子火焰，星环加速；机器人周围会出现一枚通透的椭圆引力透镜：细弧高光、琥珀色色散和局部背景折射取代了廉价的霓虹放射光圈。
- 领航员会读取当前会话状态：`随时待命！` / `开心运行中！` / `等你发号施令～` / `搞定啦！`，并在等待时亮起琥珀色提示、完成后短暂显示对勾。
- 在输入框按 `Enter` 提交消息时，它会下蹲再垂直起飞，拖出蓝白等离子火焰、点亮椭圆引力透镜并自动弹出「跃迁启动！」气泡。
- 悬停、键盘聚焦或点击机器人可展开状态气泡；再次点击、按 `Esc` 或点击外部即可收起。
- 全套合成音效：25 种动作各有专属啾鸣（`sleepy` 与 `holo` 也不例外），点击、跃迁、等待、完成与从闲置中唤醒都有反馈；气泡里的小喇叭可以静音，偏好本地保存。所有声音由 Web Audio 实时合成（振荡器、滤波噪声与短回声），无音频文件、无网络请求。
- 闲置自动歇息：约 6 秒没有指针 / 键盘 / 滚轮 / 触摸 / 滚动操作后，机器人会暂停常驻 SVG 动画与随机连招（待机渲染进程 CPU 从约 40% 降到约 3%）；任何输入立刻把它唤醒（同时播放轻柔的 `wake` 提示音与 CRT 抖闪），状态切换（开始运行 / 等待 / 完成）也会自动唤醒，确保完成对勾与星芒等反馈不被暂停；双击开启的连招秀期间保持活跃。这能避免皮肤常驻动画持续占用 CPU 导致的掉帧。
- 全局蓝图网格 / 星点背景、半透明命令面板、青色描边、定制圆角与光感。
- 不新增网络请求，不读取或修改会话内容，不改变模型、工具或权限行为；机器人只订阅 Harness 已有的会话状态与列表。
- 所有样式均以 `body[data-dsh-astra-skin]` 为根作用域；关闭插件后自动清理。

## 角色参考

WALL·E 的动作与表情参考了 [Pixar 官方角色页](https://www.pixar.com/wall-e) 对它的描述（extremely curious, highly inquisitive, a little lonely）以及 [Rotten Tomatoes 的影片评论](https://www.rottentomatoes.com/m/wall_e) 对其「几乎不用对白、靠表情与动作讲故事」的评价。本插件用原创的星穹领航员造型重新演绎这些语汇，不复制影片素材或角色造型。

## 兼容性

在 DeepSeek Harness `0.3.0-rc.3` 上制作并验证。配色完全走 Harness 的主题 token；少量背景与装饰规则引用了当前版本 Web 外壳的布局类名，用于增强大屏氛围。如果未来的 Harness 更新改了这些内部类名，配色、图标和功能仍可用，装饰层可能回退，需要按新版更新选择器。

## 开发

```
astra-skin/
├── index.js            # Host 侧的轻量登记入口
├── client.js           # 客户端皮肤、主题 token 覆盖与装饰组件
├── cordis.patch.yml    # 注册 astra-skin 行
├── icon.svg            # 原创轨道信标图标
├── locale/*.json       # 插件管理器中显示的本地化标题与描述
├── docs/inspiration.md  # 30 套完整「动作 + 特效 + 音频」方案
├── docs/references.md   # 参考来源与检索记录
├── tests/sound.test.mjs # 假 Web Audio 的音效契约测试
├── tests/ui.test.mjs    # react-test-renderer 的组件接线测试
└── README.md
```

本插件只使用公开的 `theme`、`slots`、`locale` 与 `uiSession.sessionStatus` Client 服务，以及插槽提供的 `useInput`、`useSessions` 等标准钩子，不依赖 Harness 私有组件包。

## 测试

```
npm install
npm test
```

`tests/sound.test.mjs` 用一个假的 Web Audio 实现验证 25 个动作音效、首次手势解锁、静音偏好持久化、停用清理与音量缩放；`tests/ui.test.mjs` 用 `react-test-renderer` 验证气泡里的静音开关、状态音效、点击星尘、连招开场 / 收尾、闲置 → 唤醒与 `prefers-reduced-motion`。测试不启动浏览器、不播放声音。

## 灵感库

[docs/inspiration.md](docs/inspiration.md) 收录 **30 套完整「动作 + 特效 + 音频」方案**，每套三件套齐全、可直接照单开发：01–15 从 `shield` 到 `rain`，16–30 从 `heartbeat` 到 `wifi`。对应的机制出处、链接与检索记录见 [docs/references.md](docs/references.md)。

## License

MIT © Astra Terminal skin contributors. 见 [LICENSE](LICENSE)。

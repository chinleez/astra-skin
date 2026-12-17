# Astra Terminal · 参考来源与检索记录

> 配套 [inspiration.md](./inspiration.md) 的**来源清单**：按角色动作 / 视觉特效 / 音频三类共 30 条参考（9 + 11 + 10），只作为链接与机制出处；**它不是交付的 30 套方案**，30 套「动作 + 特效 + 音频」整套节目见 [inspiration.md](./inspiration.md)。
> 检索日期：2026-12-17（用 web_search 检索，并逐条做链接可访问性核验）。

**不照抄声明**：本文所有链接仅作为灵感与思路来源。落地时请用 Astra 自有的 ASTRA-7 SVG 造型、自有配色 token 与自写代码重新实现，**不复制第三方源代码、SVG/图片、字体、音频、角色造型或整段样式**；若未来要直接复用某段代码或参数预设，须先单独确认该仓库的许可证与署名要求（本文默认不复制，只提炼思路）。新增效果继续遵守：纯前端、无音频文件、无网络请求、尊重 `prefers-reduced-motion`、遵守现有「闲置歇息 / 唤醒」节能规则。

**规模**：参考来源 30 条 —— 角色动作 9 条（A01–A09）、视觉特效 11 条（E01–E11）、音频/语音 10 条（S01–S10）；文末另附 9 项「已实现」记录与 5 个下一轮推荐。

**怎么读**：每套含 序号、名称、类型、链接、一句说明、触发时机、实现要点、性能成本（低/中/高）。性能成本按「落地后对现有皮肤常驻开销的影响」估算；默认都叠加在现有闲置歇息规则之上（页面隐藏 / 无输入时停跑）。

---

## 一、角色动作（9 套）

### A01 · react-live-avatar 的「自主情绪引擎 + 自停 rAF 指针跟随」

- **类型**：动作（状态编排）
- **链接**：[react-live-avatar（npm）](https://www.npmjs.com/package/react-live-avatar)
- **一句说明**：零依赖的 SVG+CSS 机器人：加权随机情绪每 9–18s 漂移、45s 无交互入睡、任何输入「惊喜」唤醒；眼睛通过一个静止即停的 rAF 直接写 CSS 变量跟随指针，不触发 React 重渲染。
- **用到 Astra**：
  - **触发时机**：把现有「随机连招」扩展为有情绪弧线的状态（idle / curious / love / sleepy / working…）；在现有 6s 歇息之外再加一层「约 45s 无交互 → 深度睡眠」，唤醒时先 `surprised` 再缓缓睁眼；只有指针移动时才启用眼睛跟随。
  - **实现要点**：`requestAnimationFrame` 循环只在有 pointermove 时运行、指针静止即停（可与现有全局输入监听合并）；把指针相对坐标写成 `--astra-eye-x / -y` 自定义属性，让 SVG 瞳孔直接消费，避免 setState；情绪权重表作为模块常量交给现有 `BOT_ACTIONS` / `BOT_COMBOS` 调度器；`prefers-reduced-motion` 下只保留眨眼。
  - **性能成本**：低（rAF 静止即停 + CSS 变量；睡眠时零常驻动画）。
- **备注**：与现有「眼睛跟随指针」有重叠；增量价值在情绪引擎、自停 rAF 与「惊喜唤醒」。

### A02 · Once UI Mascot 的「单一轮廓 + 双眼状态机」

- **类型**：动作
- **链接**：[Once UI · AI 模块（Mascot）](https://docs.once-ui.com/modules/ai)
- **一句说明**：把角色压缩成一块软色团 + 一对眼睛，用 `idle / listening / thinking / speaking / sleeping` 五种状态叠加 `happy / surprised / sad / skeptical / wink / focused / determined` 情绪；表达主要靠眼神（转动、贴边收窄、思考时像 loader 一样旋转）。
- **用到 Astra**：
  - **触发时机**：把现有 `uiSession.sessionStatus` 四态（idle / waiting / working / done）映射到眼神语汇：working 时眼灯做「加载旋转」，waiting 时瞳孔看向输入框一侧，done 时弯月眼；随机连招播放期间不被状态覆盖。
  - **实现要点**：眼灯造型已有 SVG 路径，用 `transform` + `transform-origin` + `data-mood` 状态 class 实现；状态切换 180–240ms ease；不新增组件，只在现有 `.astra-bot` 根节点上加属性；不照搬它的 Mascot 造型。
  - **性能成本**：低。
- **备注**：和「状态气泡 + 眼灯」天然互补，属状态设计灵感。

### A03 · OpenHuman Mascot 的「语义状态 → 角色反应」与音频驱动口型

- **类型**：动作
- **链接**：[OpenHuman Mascot（GitHub）](https://github.com/tinyhumansai/openhuman/blob/main/docs/gitbooks/en/features/mascot/README.md)
- **一句说明**：桌面吉祥物接到 agent 的语音/记忆/定时任务：agent 说话它就张嘴、思考它做思考动作、忙闲都有可读状态，并跟随回复音频做 lip-sync。
- **用到 Astra**：
  - **触发时机**：会话开始 / 结束、等待用户输入、长工具调用、连招秀期间；没有真实 TTS 时，用现有合成啾鸣的时长估算口型节奏。
  - **实现要点**：只做「语义状态 → 单一动作」的映射表，不引入外部 TTS / 云端 / 大模型；口型先做 3 帧（闭 / 半开 / 张圆），用 CSS `steps()` 或按节奏 `setTimeout` 推进；忙碌时让状态气泡文案与眼神联动，一次只表达一件事。
  - **性能成本**：低（纯状态映射）；若接真实音频驱动 lip-sync 则为中。
- **备注**：借状态语义，不引入它的语音链路与模型。

### A04 · SVG Jetpack Robot：按关节拆分、多 `transform-origin` 的 CSS 编排

- **类型**：动作
- **链接**：[SVG Jetpack Robot with CSS animations（CodePen）](https://codepen.io/randseay/pen/PPdyZQ)
- **一句说明**：一个喷气背包机器人用 CSS 分层动画：整机飞入、头部「装上」、手臂等部位各有 `transform-origin` 与动画延迟，组合出悬浮、挥手、推进的连续感。
- **用到 Astra**：
  - **触发时机**：`fly` 起飞、`warp` 跃迁、落地与悬停游弋；把现有「整机位移」升级为「身体 anticipation → 头部滞后 → 手臂 follow-through」的分层节奏。
  - **实现要点**：给 SVG 关节 `<g>` 统一设 `transform-box: fill-box` 与以关节中心为轴的 `transform-origin`；用同一组 CSS 变量（`--delay`、`--lift`）驱动，`animation-delay` 形成 30–80ms 错峰；不要继续在整机 group 上叠多层 rotate/translate。
  - **性能成本**：低（transform/opacity，仅 4–6 个 group）。
- **备注**：只参考编排结构，不复制其 SVG 造型。

### A05 · Animate a Robot Arm with GSAP：关节轨迹与时间线

- **类型**：动作
- **链接**：[Ashot72/AI-Controlled-Robot-Arm（GitHub）](https://github.com/Ashot72/AI-Controlled-Robot-Arm)
- **一句说明**：用 SVG + GSAP 为机器人手臂的肩、肘、夹爪做多段轨迹与顺序播放，先把动作规划成可校验的轨迹序列再动画。
- **用到 Astra**：
  - **触发时机**：`telescope`（伸长脖子张望）、`waddle`（摇摆步）、`curious`（歪头）等多关节连续动作；或新的「敬礼 / 递东西」手势。
  - **实现要点**：不引入 GSAP（现插件零依赖）。用轻量 Web Animations API 或 CSS 关键帧模拟 timeline：先定义每段动作的起止关节角，用自定义 cubic-bezier / `linear()` 做缓动；给肩、肘各自一条 `@keyframes` 再用 `animation-delay` 错峰；保留「可中途打断」的清理逻辑。
  - **性能成本**：低。
- **备注**：GSAP 仅作时间线设计参考。

### A06 · Three Ways to Animate SVG：CSS / SMIL / JS 的选型

- **类型**：动作（动效实现方式）
- **链接**：[Three Ways to Animate SVG（chriscoyier CodePen demo）](https://codepen.io/chriscoyier/pen/JoXbGN)
- **一句说明**：同一只 SVG 机器人分别用 CSS keyframes、SMIL、JavaScript 三种方式驱动，直观对比「简单循环 → CSS、路径/颜色补间 → SMIL、复杂状态与交互 → JS」。
- **用到 Astra**：
  - **触发时机**：现有常驻动画继续走 CSS；新增一次性过场（开机自检、跃迁后的星门展开）若需要路径/颜色补间可评估 SMIL；可打断的连招调度仍走 JS。
  - **实现要点**：先按「是否需要中途打断 / 多属性编排 / 与连招队列对齐」做取舍，能在 CSS 完成的不要加 JS；SMIL 用 `begin="indefinite"` + JS 触发，并在 `prefers-reduced-motion` 下直接跳过；尽量避免在 SVG 上同时跑多种动画机制。
  - **性能成本**：低（三者元素级都不重；SMIL 的调试与取消不如 CSS/JS 直观）。
- **备注**：CSS-Tricks 原视频页现在 404，链接用其官方 CodePen demo；CodePen 对命令行请求返回 403，但浏览器可正常打开。

### A07 · Duolingo World Characters 的 visemes（口型）系统

- **类型**：动作
- **链接**：[Lip syncing lessons（Duolingo Blog）](https://blog.duolingo.com/world-character-visemes/)
- **一句说明**：为 10 个角色做了 20+ 个口型，把语音的发音与时长信息映射成一串嘴型关键帧，让角色随语音说话。
- **用到 Astra**：
  - **触发时机**：给啾鸣加「微口型」，或未来接 `SpeechSynthesis` 时做说话感；也可只用于 `wave` / `giggle` 时的嘴形点缀。
  - **实现要点**：不引入 TTS 与音素库；先做 3–4 个口型的简化表（闭 / 半开 / 圆 / 咧），从音效的振荡器频率与时长推断张嘴峰值，用 `setTimeout` 或 WAAPI 按节拍推进；口型只改 SVG 的 `scaleY` / 路径变形，结束后必须还原，避免残留。
  - **性能成本**：低（仅驱动 SVG 嘴形）；接真实 TTS / lip-sync 则为中。
- **备注**：只借「口型是语音驱动的参数序列」这一抽象。

### A08 · 12 条动画原则的 Web 落地表（squash & stretch / anticipation / follow-through）

- **类型**：动作（动效方法论）
- **链接**：[dylantarre/animation-principles（GitHub）](https://github.com/dylantarre/animation-principles)
- **一句说明**：把 Disney 的 12 条动画原则逐条翻译成 CSS/JS 做法：压缩拉伸用非等比 `scale()`、动作前加反向预备、错峰跟随、夸张但可控的位移等。
- **用到 Astra**：
  - **触发时机**：给现有 25 个动作做第二轮「质感统一」打磨：起跳/落地加 squash & stretch，挥手前加 40–80ms 反向预备，举手与天线用 30–60ms 延迟跟随；新动作上线前当 checklist 用。
  - **实现要点**：把「anticipation → action → overshoot → settle」写成 4 段关键帧约定；同组元素错峰 20–40ms；只用 `transform` / `opacity`，避免触发布局；压 Y 时略补 X 维持体积感；单段 120–600ms，留出可读的 settle 时间。
  - **性能成本**：低（多数只是改现有 keyframes 的时序，不增加节点）。
- **备注**：这是「动作质感」而不是新特效；改造成本最低、观感收益最稳。

### A09 · Rive 的 State Machine 思路：动画片段 + 状态机

- **类型**：动作（状态编排）
- **链接**：[Rive · React runtime 文档](https://rive.app/docs/runtimes/react/react)
- **一句说明**：把角色拆成「动画片段 + 状态机」：用输入（布尔/触发）驱动 idle / listen / think / speak 的自动流转与过渡，而不是在组件里堆 if/else。
- **用到 Astra**：
  - **触发时机**：重整现有「随机连招 + 状态气泡 + 闲置歇息 + 用户交互」调度——当前用 `setTimeout` 与多个 ref 拼出的状态，可收成一个显式状态机；「连招秀 / 外部会话状态 / 指针交互」作为触发器。
  - **实现要点**：不引入 Rive 运行时与 `.riv` 文件；用 60–100 行纯 JS 写 `state → transition → onEnter/onExit` 表；用现有 `BOT_ACTIONS` 的 duration 推导 exit 定时；把「闲置歇息」「reduced motion」「连招秀」设为三个互斥的高优先级状态；用清理函数 / `AbortController` 防定时器泄漏。
  - **性能成本**：低（重构不改渲染）；真的接 Rive 播放器则为中–高，不建议。
- **备注**：只借状态机设计，不引入 Rive 资产或运行时。

---

## 二、视觉特效（11 套）

### E01 · Matrix Decode（caption-matrix-decode）文字解码

- **类型**：特效
- **链接**：[caption-matrix-decode（hyperframes 组件文档）](https://github.com/heygen-com/hyperframes/blob/main/docs/catalog/components/caption-matrix-decode.mdx)
- **一句说明**：字幕出现前逐字符用随机字母/符号「解码」，从左到右逐步锁定为最终文本；实现里用 seeded RNG 与字母数字字符集。
- **用到 Astra**：
  - **触发时机**：状态气泡文案切换时（「随时待命！」→「开心运行中！」→「搞定啦！」），或输入框 placeholder / 静态徽标的短暂解码。
  - **实现要点**：把原文拆字符，在 300–500ms 内以 40–60ms 间隔随机替换为 `A-Z0-9#%&`，再逐位「定住」；只改 `textContent`，不新增 DOM 节点；用 seeded RNG 保证可复现；同一时间只跑一个；`prefers-reduced-motion` 下直接显示全文。
  - **性能成本**：低（单行文本、几百毫秒、定时器结束即停）。
- **备注**：仅参考字符解码的思路与参数量级，不拷贝其脚本。

### E02 · GSAP ScrambleText：文本乱码回滚

- **类型**：特效
- **链接**：[ScrambleText · GSAP Docs](https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/)
- **一句说明**：用一个 tween 让元素文字从随机字符逐步揭示为目标文本，可配置字符集与揭示方式；常用来做文字「解码 / 读取中」。
- **用到 Astra**：
  - **触发时机**：hover / focus 机器人时气泡标题的 rollover（「ASTRA-7」↔「连招秀」），或会话状态文字变化时的轻量「扫描」反馈。
  - **实现要点**：和 E01 共用一套 text-scramble 工具函数即可，不引 GSAP；区别在触发是 hover/focus 的瞬时反馈而非状态切换；保持 `aria-label` 为最终文案（乱码仅视觉层），文字长度不同先占位避免抖动；结束后恢复原文。
  - **性能成本**：低。
- **备注**：与 E01 二选一先落地，或共用一个函数。

### E03 · Magic UI Border Beam：沿边框巡游的光束

- **类型**：特效
- **链接**：[Border Beam · Magic UI](https://magicui.design/docs/components/border-beam)
- **一句说明**：一条渐变光束沿容器圆角边框持续绕行，用来提示「活跃 / 聚焦」；参数有 `size`、`duration`、`delay`、`colorFrom / colorTo`、`reverse` 等。
- **用到 Astra**：
  - **触发时机**：输入框获得焦点 / 正在流式输出时；或连招秀开启时给气泡边框加一圈；idle 时静止，避免全天候耗电。
  - **实现要点**：纯 CSS：绝对定位的伪元素用 `conic-gradient` 或 `linear-gradient` + `offset-path: rect()`，再用 `mask` 的 `content-box` 技巧只留 1.5px 边框；用现有青 / 香槟金主题 token 做 `--beam-from / --beam-to`；只对 `:focus-visible` 与「运行中」开启；动画只动 `transform: rotate()` 或 `offset-distance`。
  - **性能成本**：低（约 1 个合成层；避免大面积 `filter: blur`）。
- **备注**：补的是「活动态」语义，和现有静态青色描边互补。

### E04 · lenticular-fx：柱状透镜切片翻转

- **类型**：特效
- **链接**：[subhadeeproy3902/lenticular（GitHub）](https://github.com/subhadeeproy3902/lenticular)
- **一句说明**：用交错竖切片模拟柱状透镜卡片：指针左右移动时，奇偶竖条分别显示两层内容并互相翻转，像实体透镜卡片；纯 CSS，无 WebGL / Canvas。
- **用到 Astra**：
  - **触发时机**：指针悬停在状态气泡（如「随时待命！」↔ 显示小提示 / 快捷键）或首页星图徽记上，作为可探索彩蛋，不做常驻。
  - **实现要点**：两层内容叠在同一网格，用 `repeating-linear-gradient(90deg, …)` 做奇偶条 mask；把 `--lens-offset`（0→1）随 `pointermove` 写到容器 CSS 变量（rAF 节流），奇偶条分别显示 A/B；`prefers-reduced-motion` 下直接显示 A；移出即复位。
  - **性能成本**：中（常驻 mask 重绘 + pointermove；仅 hover 时启用、离开即停）。
- **备注**：效果抢眼，只用在小元素（A7 铭牌 / 徽标），别给整个气泡。

### E05 · Twitter Heart 式反应粒子爆发

- **类型**：特效
- **链接**：[Recreating the Twitter Heart Animation（CSS-Tricks）](https://css-tricks.com/recreating-the-twitter-heart-animation/)
- **一句说明**：点赞时心形缩放 + `::before` 气泡 + `::after` 上一圈 box-shadow 粒子，是「单元素微交互爆发」的经典范式；文章也强调了粒子数、扩散半径与错峰参数。
- **用到 Astra**：
  - **触发时机**：会话完成（done）时在机器人头顶短爆一次；或点击投喂 / 复制成功时。与现有「emote 粒子（love 飘爱心、cheer 飘星星）」区分：这里是**点击瞬间的径向爆发**，不是持续飘升。
  - **实现要点**：10–14 个绝对定位 `span`（或一个伪元素 + 多重 box-shadow），用 `--angle / --dist / --delay / --scale` 生成环形轨迹，`translate() scale()` + `opacity`，单次 500–700ms 后移除 / 归零；`pointer-events: none` + `aria-hidden`；粒子形状用 CSS 或现有星形 SVG，不用第三方 sprite 图片。
  - **性能成本**：低（一次性 10–14 个合成层；结束后清空）。
- **备注**：现有 emote 粒子已覆盖「情绪飘浮」；本项只补「点击 / 完成爆发」缺口，注意去重。

### E06 · canvas-confetti：高性能一次性礼花

- **类型**：特效
- **链接**：[catdad/canvas-confetti（GitHub）](https://github.com/catdad/canvas-confetti)
- **一句说明**：单 canvas 2D 的高性能 confetti；对象池、可配置粒子数 / 发射角度 / 重力，并支持 `disableForReducedMotion`。
- **用到 Astra**：
  - **触发时机**：只在重大成功时放一次小规模礼花（长任务完成、连招秀收官、手动庆祝）；普通回合完成继续用现有轻量反馈。
  - **实现要点**：不引入库；自写 60–120 个粒子的 2D canvas 覆层，动画结束或页面隐藏即 `cancelAnimationFrame` 并移除 canvas；粒子用 4–6 种主题色小矩形 + 旋转；出生区域限制在右下角徽记附近，避免遮挡输入框；`prefers-reduced-motion` 直接不播；两次触发间隔 >= 3s。
  - **性能成本**：中（短暂全屏绘制约 1–2s；默认不常驻）。
- **备注**：已有点击星尘 / emote 粒子，所以这项必须保持「稀有、大事件」定位。

### E07 · Sonar Echo：canvas 声呐扫描 / 回声环

- **类型**：特效
- **链接**：[Sonar Echo（ChatbotKit Blueprint 源码）](https://chatbotkit.com/hub/blueprints/arcade/conversations/v4ubc4mskr84jkmrd1jfshzy)
- **一句说明**：Sonar Echo 小游戏用 canvas 画深海声呐：从中心扩散的扫描环把墙体和目标逐个照亮，并配合充能条与 HUD 读数。
- **用到 Astra**：
  - **触发时机**：`scan` / `telescope` 动作、连接中 / 等待首 token，或 `glitch` 之前的「探测」；每次 1.0–1.6s。
  - **实现要点**：轻量方案是纯 CSS 三圈错峰 `scale` + `opacity`（可复用现有 ripple 骨架，但要加扫描扇形 / 亮度衰减 / 点阵）；或只在机器人周围 160×160 canvas 上画 2–3 个同心环 + 一条扫描线，捕捉「环经过目标才点亮」的时序感；可同步一声 700–1200Hz 下行短 ping。
  - **性能成本**：中（CSS 环为低；canvas 方案仅 1.2s 的 rAF）。
- **备注**：已实现 ripple 是「三圈错峰扩散轨道环」，本项差异要在扫描扇形 / 回波渐弱 / 与 `scan` 绑定；若太相似就只做扫描线 + 点阵回波。

### E08 · Hologram HUD：全息投影式面板

- **类型**：特效
- **链接**：[Hologram HUD（picsart gen-ai-skills 参考，固定 commit）](https://github.com/picsart/gen-ai-skills/blob/2d22bade3e8b86967ebd34c80e5d082bc7194822/skills/visual-styles/references/hologram-hud.md)
- **一句说明**：青色线框 + 扫描线 + 四角括号 + 等宽读数 + 轻微抖动构成「投影在空气中」的 HUD 语言；单一主色 + 一点琥珀警示。
- **用到 Astra**：
  - **触发时机**：状态气泡展开时（从底部向上「投」出）、会话详情 / 长任务进度浮层，或开机自检过场。
  - **实现要点**：复用现有深空青配色；气泡加细线角括号（CSS 伪元素，最多 4 个）、`scanline`（低透明度 `repeating-linear-gradient`）与轻微 `opacity` 闪烁 / 几像素抖动；扫描线用 `translateY` + mask 动画，不重绘背景；正文保持 ≥12px 与足够对比度；`prefers-reduced-motion` 只留静态边框。
  - **性能成本**：低（小面积、transform / opacity 为主；别对整页面板加滤镜）。
- **备注**：与现有 `holo` 动作的「全息感」相近，可作为状态气泡的视觉升级；另一篇可参考 [Coherent Labs 的 Hologram UI 系列](http://assets.coherent-labs.com/blog/uitutorials/hologram-ui/hologram-ui-part-4/)。

### E09 · Liquid Displace：SVG 湍流置换让内容「从水波里凝结」

- **类型**：特效
- **链接**：[liquid-displace（vawe 的动效配方，固定 commit）](https://raw.githubusercontent.com/vawe-hq/vawe/a55be5a7f37acd876649bf0cd4fb693203734193/site/public/moves/liquid-displace.md)
- **一句说明**：用 `<feTurbulence>` 生成噪声 → `<feDisplacementMap>` 弯折图形/文字，并把 `scale` 从大动画到 0，让文字从液态扰动中稳定下来并保持清晰。
- **用到 Astra**：
  - **触发时机**：跃迁完成、CRT 唤醒的替代（或只在连招秀开始 / 结束时）；一次约 600ms 的转场，不做常驻。
  - **实现要点**：给气泡或「星穹终端」徽标加一个 `<filter id="astra-liquid">`，`baseFrequency` 很低（0.004–0.01）、`numOctaves=2`，用 rAF / attribute 动画把 `scale` 从 18 → 0；滤镜区域放宽避免裁切，`color-interpolation-filters="sRGB"`；只作用于短时元素，动画结束必须移除 `filter`（SVG 滤镜会栅格化并掉抗锯齿、耗性能）；不支持或降动效时直接显示静态内容。
  - **性能成本**：高（仅限 600ms 转场、限面积；这是全清单最贵的视觉项之一）。
- **备注**：务必做降级与限时。

### E10 · Matrix Rain 数字雨

- **类型**：特效
- **链接**：[Matrix rain animation using HTML5 canvas（CodePen）](https://codepen.io/Rizo/pen/oprarG)
- **一句说明**：经典 canvas 数字雨：每列维护一个下落 y 坐标，按列画随机字符；主循环淡出旧帧、控制速度 / 字号。
- **用到 Astra**：
  - **触发时机**：长工具调用 / 「思考中」时，在状态气泡顶部或背后开一条 120–160px 高的「数据雨」窄带；仅 `data-state="working"` 且页面可见时运行，完成即停。
  - **实现要点**：不要全屏！用小型 canvas（如 220×80，DPR 上限 2），14–16px 字号分列；每 2–3 帧推进一次而非每帧；字符集用 `0-9A-F` 与 `·`，避免渲染中文字符；颜色只有青 / 琥珀两档、低透明度；`visibilitychange` 时暂停；`prefers-reduced-motion` 关闭。
  - **性能成本**：中（小 canvas 为低–中；千万别全屏常驻）。
- **备注**：和现有「glitch 切片」气质一致但更持续；务必限时限区。

### E11 · Aceternity Spotlight：跟随指针的局部聚光

- **类型**：特效
- **链接**：[Spotlight · Aceternity UI](https://ui.aceternity.com/components/spotlight)
- **一句说明**：用 CSS 径向渐变 + 指针坐标在元素上打一束柔光，把注意力引向当前指针所在区域。
- **用到 Astra**：
  - **触发时机**：只用于首页 hero（星图徽记）或设置页大标题；不用于整个聊天流（会和内容阅读抢注意力）。
  - **实现要点**：一个 `pointer-events: none` 的绝对/固定层，`background: radial-gradient(600px at var(--x) var(--y), rgba(95,243,255,.10), transparent 60%)`；`pointermove` 用 rAF 合并写 CSS 变量；移出窗口 / hover 结束隐藏；移动端不启用；放在现有 `body[data-dsh-astra-skin]` 作用域内的装饰层。
  - **性能成本**：中（大面积的合成渐变会随指针重绘；rAF 节流并限制面积）。
- **备注**：如采用建议做成 opt-in 或仅首页。

---

## 三、音频 / 语音（10 套）

### S01 · microquack：程序化机器人 droid voice

- **类型**：音频
- **链接**：[microquack 在线演示](https://osolmaz.github.io/microquack/)
- **一句说明**：为 Microduck 做的程序化 droid-voice：Rust 核心在浏览器用 WebAssembly 实时合成，不采样、不联网，参数化生成带金属共鸣的「说话」声。
- **用到 Astra**：
  - **触发时机**：唤醒 / 开机（「Astra online」短句）、连招秀开场、点「完成」时的礼貌应答；替代或叠加现有 25 个动作啾鸣中的 1–2 个「关键词」。
  - **实现要点**：不引入 Rust / WASM；在现有 `createAstraSound()` 里用 2–3 个带通共振峰（formant）+ 锯齿震源 + 短包络做 60–100ms 的「droid syllable」；先做 2–3 个音节（hi / ok / yawn），靠音高轮廓表意而不是真实语音；复用现有 `AudioContext`、master 限压 / 回声链、静音偏好与首次手势解锁规则。
  - **性能成本**：中（少量振荡器 + BiquadFilter；主要成本在调共振峰参数）。
- **备注**：它本身是 Rust / WASM 参考实现；我们只学「共振峰 + 音高轮廓」的声音设计，不拷贝代码 / 音频。

### S02 · Web Audio SFX 合成参数参考

- **类型**：音频（调音手册）
- **链接**：[Web Audio API SFX Synthesis Reference（GitHub）](https://github.com/ai-workspace-lab/xworkspace-core-skills/blob/main/skills/audio-production/sound-fx-for-video/references/web-audio-synthesis.md)
- **一句说明**：一份 Web Audio 音效调参速查：波形性格（sine / square / saw）、包络形状（短促 / 中衰减 / 长淡出 / 起落）、频段感知、噪声与滤波用法。
- **用到 Astra**：
  - **触发时机**：不是触发时机而是「调音手册」——为新候选音（唤醒语音、错误、复制成功、连招收尾、轻提示）定包络与频段；也用于审计现有 25 音是否频段重叠。
  - **实现要点**：按表分级：点击 40–80ms 指数衰减、通知 200–400ms、whoosh 300–600ms 带通扫频；每个 cue 留 3–6dB 峰值余量（现有 limiter 已兜底）；同一动作保持同一音色家族；避免高频长期占空。
  - **性能成本**：低（仅设计参考，不增加运行时成本）。
- **备注**：知识参考，不是可视化特效。

### S03 · ZzFX：20 参数一行式音效合成

- **类型**：音频
- **链接**：[killedbyapixel/zzfx（GitHub）](https://github.com/killedbyapixel/zzfx)
- **一句说明**：一个 <1KB 的微型音效生成器，用 20 个数值参数（音高、波形、包络、噪声、滑音等）现场合成各种游戏音效。
- **用到 Astra**：
  - **触发时机**：把现有手写啾鸣重构为「参数化音效表」：每个动作 = 一组 preset，新动作加一行预设即可；也适合连招秀里的连击音。
  - **实现要点**：学「参数化」思想而非抄代码；参数映射到 `OscillatorNode` 频率 / 滑音、增益 ADSR、`BiquadFilter` 频率；共享 noise buffer；把 25 个 preset 写成 JS 数组，保留每个动作的专属音高走向。
  - **性能成本**：低。
- **备注**：ZzFX 本身 MIT（若直接复用代码需保留署名）；我们只用设计范式。

### S04 · jsfxr（sfxr 的 JS 移植）：8-bit 复古音色

- **类型**：音频
- **链接**：[chr15m/jsfxr（GitHub）](https://github.com/chr15m/jsfxr)
- **一句说明**：sfxr 的 JS 移植，从预设（pickup / laser / explosion / coin 等）或参数生成 8-bit 复古音效，用 Web Audio API 播放，也可导出 WAV。
- **用到 Astra**：
  - **触发时机**：错误 / 警告、任务失败或「跳闸」状态用 8-bit 复古警示音；或作为连招秀中的「retro」变体。
  - **实现要点**：不引入依赖；参考其方波 + 音高滑音的包络思路，用现有振荡器合成 1–2 个极短告警；只在 error 状态单独使用、音量低，避免和现有温柔提示音冲突；不引入双重音色体系。
  - **性能成本**：低。
- **备注**：sfxr / jsfxr 自身有开源许可；若复用预设参数需核对署名，不直接用其音频。

### S05 · Tone.js：Transport 时间线与音符调度

- **类型**：音频
- **链接**：[Tonejs/Tone.js（GitHub）](https://github.com/Tonejs/Tone.js)
- **一句说明**：Web Audio 之上的高层框架，提供 Transport、合成器与效果器，适合把多音符序列（琶音、和弦、节奏）按时间精确调度。
- **用到 Astra**：
  - **触发时机**：把「连招秀开场四音」「完成四音和弦」「跃迁三声星尘铃」做成真正的节拍序列，并与动作时长精确对齐；或给连招秀加一段低频节奏 bed（默认关闭）。
  - **实现要点**：不引入 Tone.js（体积大且与现有 engine 重复）。借其 Transport 思路：以 `audioCtx.currentTime` 为基准排时间表（lookahead scheduler），用 `setTimeout` 只做提前量唤醒；所有音符在 `currentTime + delta` 精确起播；连招秀每次动作开始复用同一基准；静音 / 页面隐藏时取消调度。
  - **性能成本**：低（纯调度很轻）；若引入 Tone.js 则为中–高，不建议。
- **备注**：只借调度模型。

### S06 · Web Speech API 的 SpeechSynthesis：可选「真实语音」

- **类型**：音频（语音合成）
- **链接**：[SpeechSynthesis · MDN](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis)
- **一句说明**：浏览器内置的文字转语音接口：用 `SpeechSynthesisUtterance` 设文案、音高、语速、音量与音色；`getVoices()` 异步可得，`voiceschanged` 事件会通知更新。
- **用到 Astra**：
  - **触发时机**：只做「用户显式开启」的可选彩蛋——唤醒时说一句「Astra 已上线」，任务完成时说「搞定啦」；默认**关闭**，在气泡静音开关旁加二级「语音」开关（localStorage 单独持久化）；不在每个状态自动播报。
  - **实现要点**：与静音偏好分开存 key（如 `astra-skin.voice`）；关闭 / 卸载 / 切页时 `speechSynthesis.cancel()`，避免队列堆积；`getVoices()` 可能为空，要监听 `voiceschanged`；按语言选 voice，音高略高（约 1.15）、语速略快（约 1.05）；遵守首次手势解锁；各平台可用性 / 音色差异大，必须静默降级。
  - **性能成本**：低（浏览器内建）；但语音可用性与延迟因环境而异。
- **备注**：把「语音」做成 opt-in 是控制预期与隐私风险的关键。

### S07 · Pink Trombone：声门脉冲 + 声道共振峰

- **类型**：音频（语音合成）
- **链接**：[Pink Trombone 在线演示](https://dood.al/pinktrombone/)（另见 [FAUST 的 Pink Trombone 库文档](https://faustlibraries.grame.fr/libs/pinktrombone/)）
- **一句说明**：一个「裸手」语音合成器：用声门脉冲驱动声道模型，通过改变声道形状连续发出元音 / 辅音——用很少的 DSP 就能做出「像在说话」的拟声。
- **用到 Astra**：
  - **触发时机**：给 `giggle`（咯咯笑）、`sleepy`（呵欠）加一点类人声的共振峰；或做 droid 语调的 hello / huh? / aha! 三连。
  - **实现要点**：借「源–滤波器」模型：锯齿 / 脉冲波作声门源，2–3 个 bandpass 共振峰（如 700 / 1200 / 2600Hz，随元音目标滑动），加轻微 vibrato 与包络；用 `BiquadFilterNode` 串 / 并联即可；不移植完整声道模型，不引入大代码。
  - **性能成本**：中（多个滤波节点 + 参数自动化；单次 <200ms，节点可复用）。
- **备注**：若走这条路，可与 A07 的简化口型同步：元音切换时张合嘴。

### S08 · PannerNode：把声音放到机器人所在方位

- **类型**：音频
- **链接**：[PannerNode · MDN](https://developer.mozilla.org/en-US/docs/Web/API/PannerNode)
- **一句说明**：Web Audio 的空间音频节点：用位置 / 朝向 / 距离模型决定声像与衰减，支持 HRTF。
- **用到 Astra**：
  - **触发时机**：当机器人从右下角游弋到窗口另一侧时，让动作音效的声像跟随它；或点击机器人时从它所在方位发声。
  - **实现要点**：不需要完整 3D —— 用机器人 DOM 的 `getBoundingClientRect()` 中心映射到 `-1..1`，在现有 `master` 后串一个 `StereoPannerNode`，`pan.setValueAtTime(…, currentTime)`；左右仅 ±0.25–0.4，避免刺耳；不支持 StereoPanner 时回退到不声像。
  - **性能成本**：低。
- **备注**：参考 PannerNode 的空间化概念，实现用 StereoPanner 更划算。

### S09 · Erie：把状态数据「唱」出来（数据声化）

- **类型**：音频
- **链接**：[Erie: A Declarative Grammar for Data Sonification（arXiv）](https://ar5iv.labs.arxiv.org/html/2402.00156)
- **一句说明**：一篇数据声化语法论文：把数据变量映射为音高 / 时长 / 音量 / 音色等听觉通道，用 Web Audio + Web Speech 编译播放，让人能用「听」感知趋势。
- **用到 Astra**：
  - **触发时机**：给「长任务进度 / 生成速度」一个可选听觉化——随等待时长或完成比例缓慢变化（很轻）；或把「空闲 → 运行 → 完成」做成固定三音动机而非随机 chirp。
  - **实现要点**：不做科研级声化；借其「变量 → 听觉通道」映射表：progress 0→1 映射音高上行，状态映射到固定音程序列；只在用户开启声音时播放且限速（最多约 1s 一次提示）；不得用语音读出令牌数等敏感信息；保持现有静音 / 音量规则。
  - **性能成本**：低。
- **备注**：更像产品策略灵感；若做，建议先只做「完成方式」的固定动机，最不容易吵。

### S10 · AudioWorklet：低延迟自定义 DSP 的入口

- **类型**：音频
- **链接**：[AudioWorklet · MDN](https://developer.mozilla.org/en-US/docs/Web/API/AudioWorklet)
- **一句说明**：允许在独立音频线程运行自定义处理脚本（AudioWorkletProcessor），实现主线程之外的低延迟合成 / 处理。
- **用到 Astra**：
  - **触发时机**：短中期不必上；当引入 S01 / S07 的连续 formant / 物理模型、或需要实时包络跟随（把音频映射到口型）时，再把「重型」音频迁到 worklet。
  - **实现要点**：`audioWorklet.addModule()` 需安全上下文，模块常用 Blob / URL 加载（要测 CSP）；重 DSP 放 worklet，主线程只发参数消息；保留不支持时的 oscillator 退化路径；现在 25 个啾鸣用普通节点已够。
  - **性能成本**：中（音频线程独立，但引入复杂度与 CSP / 打包约束）。
- **备注**：技术储备项，不是必须。

---

## 已实现（不再作为新候选）

以下为当前 `client.js` / README 已具备的能力，列此备查并避免重复设计；参考仅用于说明来源与边界。

| 已实现 | 形态 | 备注 |
| --- | --- | --- |
| 信号故障 glitch | SVG 切片 + 青 / 琥珀色散 + 抖动 | 已有 1.1s 动作 |
| 星环涟漪 ripple | 三圈错峰扩散的轨道环 | 已有 1.6s 动作 |
| 点击星尘 | 每次单击机器人炸开 10 颗星形粒子，约 0.9s 消散 | 与 E05 / E06 的「径向爆发」区分：不要叠加成噪音 |
| CRT 唤醒抖闪（CRT wake） | 从闲置中唤醒时约 0.5s 亮度闪烁 + 上扫荧光带 | 可参考 E09 做替代，但二者不要同帧叠用 |
| 情绪粒子 emote | `love` 飘爱心、`cheer` / `stargaze` 飘星星、`giggle` 飘音符、`sleepy` 飘 z 字（约 2.2s），`done` 飘星芒，约 1.6s | 与 E05 互补（飘浮 vs 爆发） |
| 天线信号弧 | `scan` / `telescope` 时用 `stroke-dashoffset` 画出三圈信号弧 | 与 E07 的扫描 / 回波有关联，落地前先评估差异化 |
| sleepy | 2.6s 睡眼 / 呵欠动作 | A01 的「深度睡眠 / 惊喜唤醒」可在此基础上加深 |
| holo | 1.5s 全息闪烁动作 | E08 是气泡视觉升级，不是重复 |
| 唤醒音效 wake | 首次手势解锁、点击 / 收起双音、静音 / 恢复、连招秀开场四音 / 收尾三音、跃迁呼啸 + 三声星尘铃、等待两声、完成四音和弦 | 另有 25 个动作专属啾鸣；全为 Web Audio 实时合成，无音频文件 / 网络请求 |

> 另：眼睛跟随指针、随机游弋、双击连招秀、12 套连招、`uiSession.sessionStatus` 四态气泡、闲置 6s 歇息与任意输入唤醒、`prefers-reduced-motion` 降级等均为现有基线，新条目应复用而非重写。

---

## 最值得下一轮加入的 5 个

1. **A01 · react-live-avatar 的自主情绪引擎 + 自停 rAF 指针跟随**
   - 理由：和现有「随机连招 + 闲置歇息 + 任意输入唤醒」天然咬合；把「随机播放动作」变成有情绪弧线的角色。增量成本低（一张权重表 + 45s 深睡 + `surprised` 唤醒 + CSS 变量瞳孔），并顺手把常驻 rAF 改成「静止即停」，性能不升反降。**这是个性收益 / 成本比最高的一项。**

2. **E03 · Magic UI Border Beam 边框光束**
   - 理由：全站最容易感知的「运行中 / 聚焦」信号，纯 CSS 一小段即可；只在 `:focus-visible` 与「流式输出 / 连招秀」时触发，和 idle 节能规则完全兼容；能给输入框和气泡带来「活着的指挥舱」感，且能直接用现有青色 / 香槟金主题 token 着色。

3. **E01 · caption-matrix-decode 状态文案解码**
   - 理由：状态气泡文案切换频繁，是最小成本的角色个性展示；只改 `textContent`，300–500ms 结束即停，不增加常驻负担。四个现有状态文案（随时待命 / 开心运行中 / 等你发号施令 / 搞定啦）是天然触发点；与 E02 共用同一个 text-scramble 工具。

4. **S01 · microquack 式程序化 droid voice**
   - 理由：现有 25 音全是啾鸣，缺一个「Astra 在说话」的声音记忆点。在现有 `createAstraSound()` 上加 2–3 个共振峰音节（上线 / 完成 / 哈欠）即可，无音频文件、无网络；成本中，但是音频线最高杠杆，且与现有 limiter / 回声 / 静音规则天然兼容。

5. **A07（+ S07）· 简化 viseme 口型 + 共振峰短音节**
   - 理由：让「声音」和「角色」真正对上：3–4 个嘴型 + 2–3 个元音即可，无需 TTS / 音素库；配合每次唤醒 / 完成的短语音，观感提升大于再做几个新动作。可分两步：先做纯视觉口型（低风险），再按需接 S07 共振峰（中风险）。

> 备选（第 6）：**E07 Sonar Echo** —— 如果 `scan` / `telescope` 要升级成「扫描」语义，声呐环 + ping 音是一组很搭的视听双人组；但与已实现 ripple 有相似风险，落地前需明确差异化。

---

## 统计

| 类型 | 编号范围 | 数量 |
| --- | --- | --- |
| 角色动作 | A01–A09 | 9 |
| 视觉特效 | E01–E11 | 11 |
| 音频 / 语音 | S01–S10 | 10 |
| **新候选合计** | | **30** |

性能成本分布（按每条标注的「性能成本」档位）：**低 21 / 中 8 / 高 1**（高为 E09，需限时 600ms 并降级）。另有已实现记录 9 项，不计入新候选。

---

## 检索与验证说明

- 检索方式：`web_search`，主题覆盖「HUD / 机器人吉祥物 / SVG 与关节动画 / 表情与口型 / 文本解码 / 边框光束 / 透镜切片 / 粒子 / 声呐 / 全息 / SVG 滤镜 / Web Audio 合成 / 语音合成 / 空间音频 / 数据声化」。
- 验证日期：2026-12-17。逐条用 HTTP 请求检查：大多数链接返回 200；CodePen、npm 对脚本访问返回 403（反爬），但浏览器可正常访问；`CSS-Tricks` 的旧版视频页已 404，A06 改用其**官方 CodePen demo**；E05 使用 CSS-Tricks 的同名文章；E08 / E09 使用**固定 commit / raw 链接**避免主分支变动导致 404；E07 的 Sonar Echo 指向公开的 blueprint 源码页。
- 链接为外部第三方内容，仅作参考；若发现失效，可在 `docs/inspiration.md` 内替换为同主题来源。**不复制**任何第三方代码、素材或角色造型；若需直接复用，先核对对应许可证与署名。

window.__ModuleLoader__.load({
  id: '@local/astra-skin',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const ATTR = 'data-dsh-astra-skin'
    const STYLE_ID = 'dsh-astra-skin-style'
    const LOCALE_NS = 'astra-skin'
    const M = (light, dark) => ({ light, dark })

    /*
     * Astra deliberately owns every semantic color consumed by the shell.
     * Both halves are complete palettes, so switching Appearance never mixes
     * our surfaces with the stock palette. Values are plain color strings:
     * ctx.theme.overrideTokens applies them to <body> in the active mode.
     */
    const TOKENS = {
      // Canvas, surfaces, masks and borders.
      '--dsw-alias-bg-base': M('rgba(238, 245, 251, 0.86)', 'rgba(5, 11, 21, 0.84)'),
      '--dsw-alias-bg-document-preview': M('#e6f1f9', '#081522'),
      '--dsw-alias-bg-document-selection': M('rgba(0, 143, 175, 0.28)', 'rgba(66, 201, 255, 0.30)'),
      '--dsw-alias-bg-presentation-stage': M('#04101c', '#01050a'),
      '--dsw-alias-label-document-preview': M('#36566e', '#9fbdd1'),
      '--dsw-alias-bg-layer-1': M('#f8fcff', '#0a1728'),
      '--dsw-alias-bg-layer-2': M('#edf5fb', '#0f2035'),
      '--dsw-alias-bg-layer-3': M('#e2eff8', '#16304b'),
      '--dsw-alias-bg-layer-4': M('#d7e9f4', '#1a3854'),
      '--dsw-alias-bg-l1': M('#f6fbff', '#0c1b2e'),
      '--dsw-alias-bg-l2': M('#edf5fb', '#10243a'),
      '--dsw-alias-bg-mask-1': M('rgba(2, 17, 29, 0.24)', 'rgba(0, 0, 0, 0.50)'),
      '--dsw-alias-bg-mask-2': M('rgba(2, 17, 29, 0.12)', 'rgba(0, 0, 0, 0.20)'),
      '--dsw-alias-bg-mask-3': M('rgba(2, 17, 29, 0.48)', 'rgba(0, 0, 0, 0.48)'),
      '--dsw-alias-bg-mask-photo': M('rgba(0, 0, 0, 0.88)', 'rgba(0, 0, 0, 0.88)'),
      '--dsw-alias-bg-mask-drop': M('rgba(239, 248, 253, 0.75)', 'rgba(9, 23, 40, 0.72)'),
      '--dsw-alias-bg-module-platform': M('#e2eff8', '#122740'),
      '--dsw-alias-bg-multi-select': M('#dfedf7', '#102338'),
      '--dsw-alias-bg-overlay': M('#f4fafe', '#172d47'),
      '--dsw-alias-bg-skeleton': M('rgba(0, 82, 110, 0.08)', 'rgba(141, 222, 255, 0.08)'),
      '--dsw-alias-fill-tsp-secondary': M('rgba(0, 111, 140, 0.08)', 'rgba(99, 222, 255, 0.10)'),
      '--dsw-alias-border-inverted2': M('rgba(0, 58, 83, 0.06)', 'rgba(127, 232, 255, 0.12)'),
      '--dsw-alias-border-inverted': M('rgba(0, 58, 83, 0.04)', 'rgba(127, 232, 255, 0.08)'),
      '--dsw-alias-border-l1': M('rgba(7, 62, 86, 0.08)', 'rgba(112, 222, 255, 0.09)'),
      '--dsw-alias-border-l2-darkmode-thin': M('rgba(7, 62, 86, 0.12)', 'rgba(112, 222, 255, 0.11)'),
      '--dsw-alias-border-l2': M('rgba(7, 62, 86, 0.15)', 'rgba(112, 222, 255, 0.15)'),
      '--dsw-alias-border-l3': M('rgba(7, 62, 86, 0.23)', 'rgba(112, 222, 255, 0.22)'),
      '--dsw-alias-border-l4': M('rgba(7, 62, 86, 0.33)', 'rgba(112, 222, 255, 0.32)'),
      '--dsw-alias-border-selected': M('#2598b3', '#76d9ef'),
      '--dsw-alias-separator-primary': M('#b3cbd9', '#31516b'),
      '--dsw-alias-settings-card-fill': M('#f8fcff', '#0c1a2d'),
      '--dsw-alias-settings-card-stroke': M('rgba(7, 62, 86, 0.17)', 'rgba(111, 231, 255, 0.20)'),

      // Brand and button families.
      '--dsw-alias-brand-primary': M('#08263b', '#e5f7ff'),
      '--dsw-alias-brand-primary-invert': M('#e7f7ff', '#071a2a'),
      '--dsw-alias-brand-primary-new-colorprimary-new-color': M('#007b98', '#5bdcff'),
      '--dsw-alias-brand-text': M('#08263b', '#e5f7ff'),
      '--dsw-alias-button-contrast-fill': M('#16475e', '#e5f7ff'),
      '--dsw-alias-button-elevated-fill': M('#f9fdff', '#10253d'),
      '--dsw-alias-button-floating-fill': M('#f7fbff', '#11253c'),
      '--dsw-alias-button-floating-hover': M('#e4f2fa', '#193552'),
      '--dsw-alias-button-ghost-active-border': M('#7ba4b8', 'rgba(125, 231, 255, 0.45)'),
      '--dsw-alias-button-ghost-active-fill': M('#dbeef7', 'rgba(93, 214, 248, 0.14)'),
      '--dsw-alias-button-ghost-active-hover': M('#c9e4f1', 'rgba(93, 214, 248, 0.22)'),
      '--dsw-alias-button-info-fill': M('#0a7a96', '#0d7897'),
      '--dsw-alias-button-info-hover': M('#0c8baa', '#1395b8'),
      '--dsw-alias-button-primary-dimmed': M('#dbeaf3', '#17334d'),
      '--dsw-alias-button-primary-fill': M('#08263b', '#e5f7ff'),
      '--dsw-alias-button-primary-hover': M('#16475e', '#b7f2ff'),
      '--dsw-alias-button-tool-bar-fill-invisible': M('rgba(4, 36, 52, 0.35)', 'rgba(0, 22, 38, 0.40)'),
      '--dsw-alias-button-tool-bar-fill': M('rgba(6, 42, 59, 0.55)', 'rgba(8, 37, 55, 0.62)'),
      '--dsw-alias-button-tool-bar-hover': M('rgba(6, 42, 59, 0.68)', 'rgba(12, 50, 72, 0.74)'),
      '--dsw-alias-card-fill': M('#f5fafd', '#0a1829'),
      '--dsw-alias-card-fill-hover': M('#e8f2f9', '#0f233a'),
      '--dsw-alias-card-tile-fill': M('rgba(255, 255, 255, 0.55)', 'rgba(158, 231, 255, 0.06)'),

      // Text, links and syntax.
      '--dsw-alias-label-primary': M('#071e31', '#e9f7ff'),
      '--dsw-alias-label-primary-bluish': M('#083a58', '#d6efff'),
      '--dsw-alias-label-primary-dimmed': M('#082a3e', '#d2ecfb'),
      '--dsw-alias-label-primary-foreground': M('#f4fcff', '#03121d'),
      '--dsw-alias-label-primary-inverted': M('#f4fcff', '#0c2135'),
      '--dsw-alias-label-secondary': M('#365670', '#acc5d8'),
      '--dsw-alias-label-tertiary': M('#4f6d84', '#829bb0'),
      '--dsw-alias-label-caption': M('#587387', '#66859c'),
      '--dsw-alias-label-quaternary': M('#567086', '#7593a9'),
      '--dsw-alias-label-dimmed': M('#bdd4e2', '#274766'),
      '--dsw-alias-label-error': M('#c0435e', '#ff8b9f'),
      '--dsw-alias-label-on-color': M('#f4fcff', '#f0fcff'),
      '--dsw-alias-label-shimmer': M('rgba(5, 36, 55, 0.26)', 'rgba(214, 246, 255, 0.40)'),
      '--dsw-alias-label-deep-diving': M('#006f89', '#67d9f4'),
      '--dsw-alias-label-deep-diving-shimmer': M('#3aafc9', '#9deeff'),
      '--dsw-alias-menu-icon': M('#133950', '#c5e4f5'),
      '--dsw-alias-link': M('#00748f', '#73e8ff'),
      '--dsw-alias-trajectory-accent': M('#007e9c', '#5fdfff'),
      '--dsw-alias-chart-messages': M('#0089a8', '#5bdaff'),
      '--dsw-alias-chart-system': M('#7894a8', '#8fa9bd'),
      '--dsw-alias-chart-tools': M('#8063cf', '#b9a6ff'),
      '--dsw-alias-json-tree-hover': M('rgba(0, 73, 96, 0.05)', 'rgba(136, 228, 255, 0.05)'),
      '--dsw-alias-json-tree-icon': M('#44677b', '#8fb6cb'),
      '--dsw-alias-json-tree-keyword': M('#005a91', '#7edaff'),
      '--dsw-alias-json-tree-number': M('#005a91', '#7edaff'),
      '--dsw-alias-json-tree-property': M('#614691', '#64bde0'),
      '--dsw-alias-json-tree-punctuation': M('#0a2a3d', '#e5f7ff'),
      '--dsw-alias-json-tree-string': M('#9b3b50', '#ffa8b1'),
      '--dsw-alias-markdown-citation': M('#dceaf3', '#142b42'),
      '--dsw-alias-markdown-code-block-banner': M('#e8f1f8', '#0b1c2f'),
      '--dsw-alias-markdown-code-block': M('#edf5fa', '#071423'),
      '--dsw-alias-markdown-code-segment-selected': M('#f8fcff', '#122e47'),
      '--dsw-alias-markdown-code-segment-unselected': M('#e5f0f8', '#0a1a2c'),
      '--dsw-alias-markdown-inline-code': M('#e2eef6', '#0e2237'),
      '--dsw-alias-markdown-placeholder': M('#eaf3f9', '#0a182a'),
      '--dsw-alias-markdown-tag': M('#e3eff8', '#10263e'),

      // States, transitions and semantic feedback.
      '--dsw-alias-state-business-primary': M('#00748f', '#61e0ff'),
      '--dsw-alias-state-business-tertiary': M('#c8eef6', '#0d3146'),
      '--dsw-alias-state-done-primary': M('#725bd0', '#c9b8ff'),
      '--dsw-alias-state-error-primary': M('#c9435c', '#ff8399'),
      '--dsw-alias-state-error-secondary': M('#e16d7f', '#ffa3b2'),
      '--dsw-alias-state-idle-primary': M('#8fa9ba', '#3e5f79'),
      '--dsw-alias-state-success-primary': M('#138f69', '#52e1aa'),
      '--dsw-alias-state-success-secondary': M('#2aa87e', '#72f2c2'),
      '--dsw-alias-state-success-tertiary': M('#ddf3ea', '#0f3a31'),
      '--dsw-alias-state-warn-label': M('#986116', '#ffbf77'),
      '--dsw-alias-state-warn-primary': M('#d79115', '#ffb454'),
      '--dsw-alias-state-warn-secondary': M('#eab34b', '#ffd186'),
      '--dsw-alias-state-warn-tertiary': M('#fbf0d6', '#3b2b16'),
      '--dsw-alias-interactive-bg-active': M('rgba(0, 104, 132, 0.13)', 'rgba(113, 230, 255, 0.16)'),
      '--dsw-alias-interactive-bg-hover-accent': M('rgba(0, 104, 132, 0.20)', 'rgba(113, 230, 255, 0.26)'),
      '--dsw-alias-interactive-bg-hover-danger': M('rgba(210, 48, 78, 0.08)', 'rgba(255, 103, 133, 0.14)'),
      '--dsw-alias-interactive-bg-hover-solid': M('#e4f0f8', '#10263f'),
      '--dsw-alias-interactive-bg-hover': M('rgba(0, 88, 114, 0.065)', 'rgba(99, 214, 255, 0.08)'),
      '--dsw-alias-turn-trigger-bg': M('#e7f2f9', 'rgba(97, 214, 255, 0.08)'),
      '--dsw-alias-turn-trigger-bg-hover': M('rgba(0, 96, 120, 0.09)', 'rgba(97, 214, 255, 0.14)'),
      '--dsw-alias-switch-thumb': M('#ffffff', '#c7f0ff'),
      '--dsw-alias-toast-action': M('#3fddff', '#71e7ff'),
      '--dsw-alias-toast-bg': M('#092132', '#102a42'),
      '--dsw-alias-toast-label': M('#eefaff', '#f2fcff'),
      '--dsw-alias-tooltip-bg': M('#071e30', '#0b2033'),
      '--dsw-alias-tooltip-key-bg': M('#1d3d52', '#1b3d54'),
      '--dsw-alias-tooltip-label': M('#ecfaff', '#f2fcff'),
      '--dsw-alias-hovercard-bg': M('#061726', '#061423'),
      '--dsw-alias-hovercard-label-primary': M('#eefaff', '#effaff'),
      '--dsw-alias-hovercard-label-secondary': M('#b8d2e4', '#b9d2e4'),
      '--dsw-alias-hovercard-label-tertiary': M('#87a6bc', '#89a9bf'),
      '--dsw-alias-hovercard-state-done': M('#b5a7ff', '#c4b5fd'),
      '--dsw-alias-hovercard-state-error': M('#ff8fa2', '#ff879b'),
      '--dsw-alias-code-diff-added': M('rgba(21, 154, 112, 0.13)', 'rgba(51, 216, 155, 0.13)'),
      '--dsw-alias-code-diff-deleted': M('rgba(218, 68, 90, 0.10)', 'rgba(255, 99, 128, 0.13)'),
      '--dsw-alias-file-diff-added-bg': M('#e5f4ec', '#0f2b23'),
      '--dsw-alias-file-diff-added-gutter': M('#eef9f3', '#0b211b'),
      '--dsw-alias-file-diff-added-marker': M('#168c62', '#52e3a8'),
      '--dsw-alias-file-diff-deleted-bg': M('#fbe9ec', '#2f1821'),
      '--dsw-alias-file-diff-deleted-gutter': M('#fdf1f3', '#26141b'),
      '--dsw-alias-file-diff-deleted-marker': M('#c8465a', '#ff7f95'),

      // Illustrations, panels and scroll chrome.
      '--dsw-alias-illustration-background': M('#e6f1f8', '#0b1a2c'),
      '--dsw-alias-illustration-backing': M('#bdd6e6', '#15314a'),
      '--dsw-alias-illustration-detail': M('#89aec3', '#466f88'),
      '--dsw-alias-illustration-inset': M('#d8eaf5', '#10263c'),
      '--dsw-alias-illustration-shadow': M('#c8dfec', '#0a1828'),
      '--dsw-alias-illustration-surface': M('#d5e8f3', '#1a3852'),
      '--dsw-alias-appearance-selected-fill': M('#d8eef7', 'rgba(93, 214, 248, 0.14)'),
      '--dsw-alias-appearance-selected-border': M('#007d9a', '#76d9ef'),
      '--dsw-alias-scrollbar-bg-l1': M('#b1c9d9', '#193750'),
      '--dsw-alias-scrollbar-bg-l2': M('#a3bfd1', '#214763'),
      '--dsw-alias-scrollbar-hover-l1': M('#8aafc4', '#2a5c7c'),
      '--dsw-alias-scrollbar-hover-l2': M('#7ea4bb', '#316d8f'),
      '--dsw-alias-menu-group-header-fill': M('rgba(240, 248, 253, 0.95)', 'rgba(8, 20, 35, 0.95)'),
      '--dsw-menu-surface-fill': M('rgba(245, 251, 255, 0.88)', 'rgba(9, 22, 39, 0.82)'),
      '--dsw-specific-menu': M('rgba(243, 250, 255, 0.95)', 'rgba(8, 19, 34, 0.96)'),
      '--dsw-specific-bubble': M('#d9eff8', '#0c2b42'),
      '--dsw-specific-bubble-highlight': M('#bfe7f2', '#14405a'),
      '--dsw-specific-file-upload-track': M('rgba(0, 49, 71, 0.08)', 'rgba(0, 0, 0, 0.08)'),
      '--dsw-specific-guide-hero': M('#d0e4f0', '#163c56'),
      '--dsw-specific-sidebar-right-flash': M('#0088a6', '#8eecff'),
      '--dsw-specific-input-major': M('#f8fcff', '#0a1a2d'),
      '--dsw-specific-login-input': M('#ebf5fb', '#0b1a2b'),
      '--dsw-specific-selector': M('#deecf6', '#10263e'),
      '--dsw-specific-sidebar-fill': M('#e8f2fa', '#071221'),
      '--dsw-specific-sidebar-nav-item-active-accent': M('#cbeaf4', '#0e2d42'),
      '--dsw-specific-sidebar-nav-item-active': M('#d4e8f3', '#112840'),
      '--dsw-specific-tip': M('#e5f1f9', '#0d2237'),
      '--dsw-specific-sidebar-tint': M('rgba(231, 243, 252, 0.72)', 'rgba(6, 16, 29, 0.88)'),
      '--dsw-specific-sidebar-glass-fill': M('rgba(255, 255, 255, 0.55)', 'rgba(255, 255, 255, 0.10)'),
      '--dsw-specific-sidebar-glass-hover': M('rgba(255, 255, 255, 0.30)', 'rgba(255, 255, 255, 0.16)'),
      '--dsw-specific-sidebar-glass-collapsed-fill': M('transparent', 'rgba(255, 255, 255, 0.10)'),
      '--dsw-specific-sidebar-glass-collapsed-hover': M('rgba(0, 88, 114, 0.065)', 'rgba(255, 255, 255, 0.18)'),
      '--dsw-specific-sidebar-wash-top': M('rgba(52, 161, 196, 0.10)', 'rgba(89, 225, 255, 0.10)'),
      '--dsw-specific-sidebar-wash-top-clear': M('rgba(52, 161, 196, 0)', 'rgba(89, 225, 255, 0)'),
      '--dsw-specific-sidebar-wash-bottom': M('rgba(73, 98, 190, 0.07)', 'rgba(78, 105, 255, 0.08)'),
      '--dsw-specific-sidebar-wash-bottom-clear': M('rgba(73, 98, 190, 0)', 'rgba(78, 105, 255, 0)'),

      // A few compatibility aliases used by newer client components.
      '--dsw-alias-onboarding-accent': M('#0085a5', '#5edfff'),
      '--dsw-alias-onboarding-card-fill': M('rgba(248, 252, 255, 0.88)', 'rgba(8, 20, 35, 0.90)'),
      '--dsw-alias-onboarding-checkbox-border': M('rgba(7, 62, 86, 0.35)', 'rgba(105, 225, 255, 0.40)'),
      '--dsw-alias-onboarding-secondary-fill': M('#eef7fc', '#10263f'),
      '--dsw-focus-ring-color': M('#0084a4', '#6fe7ff')
    }

    const LOCALES = {
      en: {
        badge: 'ASTRA SKIN',
        botName: 'Astra navigator',
        botIdle: 'Ready for launch!',
        botWorking: 'On it!',
        botWaiting: 'Waiting for you!',
        botDone: 'All done — nice!',
        botLaunch: 'Warp engaged!',
        botShowcase: 'Combo showcase',
        botHint: 'Play combo show',
        botStopShowcase: 'Stop combo show',
        botSound: 'Sound effects',
        botMute: 'Mute sound',
        botUnmute: 'Enable sound',
        botVolley: 'Fire the armory',
        voyage: 'Deep space event', stopVoyage: 'End event', fleet: 'Fleet',
        comboExplore: 'Curious exploration',
        comboLove: 'Heart-flutter party',
        comboStroll: 'Stargazing stroll',
        comboDream: 'Starlight slumber',
        comboFlight: 'Takeoff tour',
        comboGreet: 'Interstellar greeting',
        comboDiagnose: 'Holo diagnostic',
        comboDance: 'Space dance',
        comboWarp: 'Warp launch',
        comboPeek: 'Peek-a-boo goodnight',
        comboWarmup: 'Ripple warm-up',
        comboCheer: 'Cheerful wave'
      },
      zh: {
        badge: '星穹终端',
        botName: '星穹领航员',
        botIdle: '随时待命！',
        botWorking: '开心运行中！',
        botWaiting: '等你发号施令～',
        botDone: '搞定啦！',
        botLaunch: '跃迁启动！',
        botShowcase: '连招演出中',
        botHint: '播放连招秀',
        botStopShowcase: '停止连招秀',
        botSound: '音效',
        botMute: '关闭音效',
        botUnmute: '开启音效',
        botVolley: '武器库开火',
        voyage: '深空事件', stopVoyage: '结束事件', fleet: '舰队',
        comboExplore: '好奇探索',
        comboLove: '心动派对',
        comboStroll: '漫步观星',
        comboDream: '观星入梦',
        comboFlight: '起飞巡游',
        comboGreet: '星际问候',
        comboDiagnose: '全息自检',
        comboDance: '太空舞步',
        comboWarp: '跃迁启航',
        comboPeek: '探头晚安',
        comboWarmup: '涟漪热身',
        comboCheer: '招手欢呼'
      },
      ja: {
        badge: 'アストラ・スキン',
        botName: 'アストラ・ナビゲーター',
        botIdle: 'いつでも出発！',
        botWorking: '元気に実行中！',
        botWaiting: '返事を待ってるよ！',
        botDone: 'やったね、完了！',
        botLaunch: 'ワープ開始！',
        botShowcase: 'コンボショー中',
        botHint: 'コンボ演出を再生',
        botStopShowcase: 'コンボ演出を停止',
        botSound: 'サウンド効果',
        botMute: '音を消す',
        botUnmute: '音をオン',
        botVolley: '兵器庫を発射',
        voyage: '深宇宙イベント', stopVoyage: 'イベント終了', fleet: '艦隊',
        comboExplore: 'わくわく探検',
        comboLove: 'ときめきパーティー',
        comboStroll: 'よちよち星空散歩',
        comboDream: '星空のおやすみ',
        comboFlight: '離陸クルーズ',
        comboGreet: '星間のあいさつ',
        comboDiagnose: 'ホログラム点検',
        comboDance: '宇宙ダンス',
        comboWarp: 'ワープ発進',
        comboPeek: 'のぞいておやすみ',
        comboWarmup: 'さざなみウォームアップ',
        comboCheer: '手を振って応援'
      },
      es: {
        badge: 'TEMA ASTRA',
        botName: 'Navegante Astra',
        botIdle: '¡Listo para despegar!',
        botWorking: '¡Trabajando con ganas!',
        botWaiting: '¡Esperando tu respuesta!',
        botDone: '¡Listo, turno completado!',
        botLaunch: '¡Salto activado!',
        botShowcase: 'Combo en acción',
        botHint: 'Reproducir show de combos',
        botStopShowcase: 'Detener show de combos',
        botSound: 'Efectos de sonido',
        botMute: 'Silenciar sonido',
        botUnmute: 'Activar sonido',
        botVolley: 'Disparar el arsenal',
        voyage: 'Evento espacial', stopVoyage: 'Finalizar evento', fleet: 'Flota',
        comboExplore: 'Exploración curiosa',
        comboLove: 'Fiesta de ilusión',
        comboStroll: 'Paseo estelar',
        comboDream: 'Sueño bajo las estrellas',
        comboFlight: 'Gira de despegue',
        comboGreet: 'Saludo interestelar',
        comboDiagnose: 'Diagnóstico holográfico',
        comboDance: 'Baile espacial',
        comboWarp: 'Despegue warp',
        comboPeek: 'Buenas noches asomándose',
        comboWarmup: 'Calentamiento de ondas',
        comboCheer: 'Saludo y ovación'
      },
      fr: {
        badge: 'THÈME ASTRA',
        botName: 'Navigateur Astra',
        botIdle: 'Prêt au décollage !',
        botWorking: 'En pleine action !',
        botWaiting: 'En attente de ta réponse !',
        botDone: 'Tout est bon, tour terminé !',
        botLaunch: 'Saut activé !',
        botShowcase: 'Démo combo',
        botHint: 'Lancer le show de combos',
        botStopShowcase: 'Arrêter le show de combos',
        botSound: 'Effets sonores',
        botMute: 'Couper le son',
        botUnmute: 'Activer le son',
        botVolley: 'Tirer l’arsenal',
        voyage: 'Événement spatial', stopVoyage: 'Terminer', fleet: 'Flotte',
        comboExplore: 'Exploration curieuse',
        comboLove: 'Fête du cœur qui bat',
        comboStroll: 'Promenade sous les étoiles',
        comboDream: 'Sommeil étoilé',
        comboFlight: 'Tournée de décollage',
        comboGreet: 'Salut interstellaire',
        comboDiagnose: 'Diagnostic holographique',
        comboDance: 'Danse spatiale',
        comboWarp: 'Décollage warp',
        comboPeek: 'Bonne nuit en se penchant',
        comboWarmup: 'Échauffement ondulatoire',
        comboCheer: 'Salut et ovation'
      },
      de: {
        badge: 'ASTRA-DESIGN',
        botName: 'Astra-Navigator',
        botIdle: 'Bereit zum Abheben!',
        botWorking: 'Voll dabei!',
        botWaiting: 'Wartet auf deine Antwort!',
        botDone: 'Fertig – super!',
        botLaunch: 'Sprung aktiv!',
        botShowcase: 'Komboshow',
        botHint: 'Komboshow starten',
        botStopShowcase: 'Komboshow stoppen',
        botSound: 'Soundeffekte',
        botMute: 'Ton aus',
        botUnmute: 'Ton an',
        botVolley: 'Arsenal abfeuern',
        voyage: 'Weltraumereignis', stopVoyage: 'Ereignis beenden', fleet: 'Flotte',
        comboExplore: 'Neugierige Erkundung',
        comboLove: 'Herzklopfen-Party',
        comboStroll: 'Sternen-Spaziergang',
        comboDream: 'Sternen-Träumerei',
        comboFlight: 'Abflug-Rundflug',
        comboGreet: 'Sternengruß',
        comboDiagnose: 'Holo-Diagnose',
        comboDance: 'Weltraumtanz',
        comboWarp: 'Warp-Start',
        comboPeek: 'Gute-Nacht-Lug',
        comboWarmup: 'Wellen-Aufwärmen',
        comboCheer: 'Winken und Jubel'
      },
      ru: {
        badge: 'ТЕМА ASTRA',
        botName: 'Навигатор Astra',
        botIdle: 'Готов к старту!',
        botWorking: 'Работаю с огоньком!',
        botWaiting: 'Жду твой ответ!',
        botDone: 'Готово — отлично!',
        botLaunch: 'Прыжок активен!',
        botShowcase: 'Шоу комбо',
        botHint: 'Запустить шоу комбо',
        botStopShowcase: 'Остановить шоу комбо',
        botSound: 'Звуковые эффекты',
        botMute: 'Выключить звук',
        botUnmute: 'Включить звук',
        botVolley: 'Огонь из арсенала',
        voyage: 'Космическое событие', stopVoyage: 'Завершить', fleet: 'Флот',
        comboExplore: 'Любопытное исследование',
        comboLove: 'Вечеринка влюблённых',
        comboStroll: 'Прогулка под звёздами',
        comboDream: 'Звёздный сон',
        comboFlight: 'Тур перед взлётом',
        comboGreet: 'Звёздный привет',
        comboDiagnose: 'Голодиагностика',
        comboDance: 'Космический танец',
        comboWarp: 'Варп-старт',
        comboPeek: 'Спокойной ночи, выглядываю',
        comboWarmup: 'Разминка с рябью',
        comboCheer: 'Привет и овации'
      },
      pt: {
        badge: 'TEMA ASTRA',
        botName: 'Navegador Astra',
        botIdle: 'Pronto para decolar!',
        botWorking: 'Trabalhando com tudo!',
        botWaiting: 'Aguardando sua resposta!',
        botDone: 'Pronto — turno concluído!',
        botLaunch: 'Salto ativado!',
        botShowcase: 'Show de combos',
        botHint: 'Iniciar show de combos',
        botStopShowcase: 'Parar show de combos',
        botSound: 'Efeitos sonoros',
        botMute: 'Silenciar som',
        botUnmute: 'Ativar som',
        botVolley: 'Disparar o arsenal',
        voyage: 'Evento espacial', stopVoyage: 'Encerrar evento', fleet: 'Frota',
        comboExplore: 'Exploração curiosa',
        comboLove: 'Festa do coração',
        comboStroll: 'Passeio estelar',
        comboDream: 'Sono sob as estrelas',
        comboFlight: 'Passeio de decolagem',
        comboGreet: 'Saudação interestelar',
        comboDiagnose: 'Diagnóstico holográfico',
        comboDance: 'Dança espacial',
        comboWarp: 'Decolagem warp',
        comboPeek: 'Boa noite, espiando',
        comboWarmup: 'Aquecimento de ondas',
        comboCheer: 'Saudação e aplausos'
      }
    }

    /* The composer slot detects a real submit; the frame-wide robot listens. */
    const launchListeners = new Set()
    function emitLaunch() {
      for (const listener of launchListeners) listener()
    }

    /* The composer slot also notices edits; that turns A7's head toward it. */
    const typingListeners = new Set()
    function emitTyping() {
      for (const listener of typingListeners) listener()
    }

    const BOT_ACTIONS = [
      ['wave', 1250],
      ['fly', 2300],
      ['peek', 1250],
      ['spin', 1100],
      ['bounce', 1100],
      ['wink', 1000],
      ['stretch', 1300],
      ['dance', 1800],
      ['scan', 1400],
      ['power', 1500],
      ['warp', 1200],
      ['orbit', 1300],
      ['glance', 1300],
      ['flip', 1100],
      ['cheer', 1300],
      ['curious', 1500],
      ['telescope', 1800],
      ['love', 1600],
      ['giggle', 1400],
      ['waddle', 1800],
      ['stargaze', 2200],
      ['glitch', 1100],
      ['ripple', 1600],
      ['sleepy', 2600],
      ['holo', 1500]
    ]

    const BOT_ACTION_TIMES = Object.fromEntries(BOT_ACTIONS)
    /* 联合动作: named routines that chain several actions into one short scene.
       Keep every action represented here, and keep the first two routines in
       this order: the showcase starts from index 0 and walks the list. */
    const BOT_COMBOS = [
      { label: 'comboExplore', steps: ['curious', 'telescope', 'glance', 'giggle'] },
      { label: 'comboLove', steps: ['love', 'giggle', 'bounce', 'cheer'] },
      { label: 'comboStroll', steps: ['waddle', 'curious', 'telescope', 'stargaze'] },
      { label: 'comboDream', steps: ['stargaze', 'glance', 'wink', 'love', 'sleepy'] },
      { label: 'comboFlight', steps: ['stretch', 'fly', 'ripple', 'spin', 'orbit'] },
      { label: 'comboGreet', steps: ['wave', 'wink', 'cheer', 'bounce'] },
      { label: 'comboDiagnose', steps: ['scan', 'holo', 'glitch', 'glance', 'peek', 'power'] },
      { label: 'comboDance', steps: ['dance', 'flip', 'spin', 'bounce'] },
      { label: 'comboWarp', steps: ['power', 'warp', 'holo', 'glitch', 'fly', 'orbit'] },
      { label: 'comboPeek', steps: ['glance', 'peek', 'wink', 'cheer', 'sleepy'] },
      { label: 'comboWarmup', steps: ['stretch', 'ripple', 'bounce', 'flip', 'dance'] },
      { label: 'comboCheer', steps: ['wave', 'glance', 'wink', 'bounce', 'cheer'] }
    ]

    /* Playful little gestures A7 sneaks in while someone is typing. */
    const BOT_TYPING_ACTIONS = ['peek', 'curious', 'wink', 'giggle', 'glance', 'bounce']

    /* Boredom escalates while the screen is quiet after the six-second calm:
       doze off, try to sneak past the invisible safe box, then run a little
       skill / armory showcase. Pauses are measured from the end of the last
       scene, and the list loops. */
    const BOT_BORED_SCENES = [
      { id: 'doze', pause: 5000, steps: ['sleepy'] },
      { id: 'escape', pause: 8000, steps: ['glance', 'peek', 'escape', 'glitch', 'wink'] },
      { id: 'arsenal', pause: 10000, steps: ['scan', 'power', 'orbit', 'holo', 'glitch', 'warp'] },
      { id: 'weapons', pause: 8000, steps: [] }
    ]

    /* A 28-piece space-battle armory. Each entry is a tiny visual episode A7
       fires off during the bored weapons scene. Names are also listed in the
       README; `kind` picks the shared effect rig and `hue` shifts its light. */
    const BOT_ARSENAL = [
      { id: 'photon', name: '光子长矛', kind: 'beam', hue: 190, ms: 1200, aim: 205 },
      { id: 'ion', name: '离子炮', kind: 'beam', hue: 205, ms: 1300, aim: 215 },
      { id: 'rail', name: '轨道炮', kind: 'beam', hue: 180, ms: 1400, aim: 195 },
      { id: 'phase', name: '相位射线', kind: 'beam', hue: 275, ms: 1250, aim: 232 },
      { id: 'cross', name: '交叉火力', kind: 'beam', hue: 195, ms: 1500, aim: 200 },
      { id: 'orbital', name: '轨道打击', kind: 'beam', hue: 50, ms: 1600, aim: 248 },
      { id: 'barrage', name: '等离子弹幕', kind: 'missile', hue: 195, ms: 1500 },
      { id: 'swarm', name: '蜂群导弹', kind: 'missile', hue: 35, ms: 1500 },
      { id: 'torpedo', name: '反物质鱼雷', kind: 'missile', hue: 275, ms: 1600 },
      { id: 'scatter', name: '星尘霰弹', kind: 'missile', hue: 175, ms: 1400 },
      { id: 'nova', name: '超新星闪光', kind: 'burst', hue: 190, ms: 1200 },
      { id: 'gamma', name: '伽马爆', kind: 'burst', hue: 285, ms: 1200 },
      { id: 'flare', name: '恒星耀斑', kind: 'burst', hue: 245, ms: 1400 },
      { id: 'meteor', name: '陨石召唤', kind: 'burst', hue: 25, ms: 1400 },
      { id: 'emp', name: '电磁脉冲', kind: 'ring', hue: 200, ms: 1300 },
      { id: 'curve', name: '曲率冲击波', kind: 'ring', hue: 185, ms: 1300 },
      { id: 'blackhole', name: '黑洞发生器', kind: 'void', hue: 265, ms: 1600 },
      { id: 'singularity', name: '奇点炸弹', kind: 'void', hue: 290, ms: 1600 },
      { id: 'shield', name: '光子护盾', kind: 'ward', hue: 190, ms: 1200 },
      { id: 'field', name: '相位力场', kind: 'ward', hue: 270, ms: 1200 },
      { id: 'freeze', name: '时间冻结', kind: 'ward', hue: 205, ms: 1300 },
      { id: 'zero', name: '绝对零度', kind: 'ward', hue: 185, ms: 1300 },
      { id: 'decoy', name: '全息诱饵', kind: 'ghost', hue: 185, ms: 1200 },
      { id: 'cloak', name: '量子隐形', kind: 'ghost', hue: 270, ms: 1200 },
      { id: 'drone', name: '无人机蜂群', kind: 'drone', hue: 190, ms: 1400 },
      { id: 'nanite', name: '纳米修复云', kind: 'drone', hue: 130, ms: 1300 },
      { id: 'cannon', name: '虫洞炮', kind: 'void', hue: 265, ms: 1500 },
      { id: 'rift', name: '空间撕裂', kind: 'void', hue: 280, ms: 1400 }
    ]
    const BOT_WEAPON_CUES = {
      beam: 'weaponBeam',
      missile: 'weaponMissile',
      burst: 'weaponBurst',
      ring: 'weaponRing',
      void: 'weaponVoid',
      ward: 'weaponWard',
      ghost: 'weaponGhost',
      drone: 'weaponDrone'
    }

    /* Every far hop rolls a travel style. Duplicates are weights; jet is the
       everyday hop, sputter is the rare empty-tank gag. */
    const BOT_TRAVELS = [
      'jet', 'jet', 'jet', 'sputter', 'wormhole', 'wormhole',
      'ship', 'ship', 'blink', 'warp'
    ]
    const BOT_TRAVEL_TIMES = {
      jet: 1300, sputter: 980, wormhole: 1500, ship: 1700, blink: 560, warp: 1900
    }
    const BOT_TRAVEL_CUES = {
      jet: 'travelJet',
      sputter: 'travelSputter',
      wormhole: 'travelWormhole',
      ship: 'travelShip',
      blink: 'travelBlink',
      warp: 'travelWarp'
    }

    /* ------------------------------------------------------------------
     * Astra voice — a small Web Audio synth for the navigator.
     *
     * Every cue is generated in the browser from oscillators, filtered
     * noise and a short feedback echo: no audio files, no network, and no
     * change to session content. Browsers only allow audio after a
     * gesture, so the engine unlocks on the first pointer or key input.
     * The mute switch in the navigator bubble is remembered per browser.
     * ------------------------------------------------------------------ */
    const SOUND_PREF_KEY = 'astra-skin.sound'
    const SOUND_MASTER = 0.72

    // Start Hz, end Hz, pulse count, oscillator shape. Each weapon has a
    // different attack. The target's animation starts the second sound.
    const WEAPON_VOICES = {
      photon: [1120, 2260, 1, 'sine'], ion: [740, 250, 2, 'triangle'],
      rail: [188, 56, 1, 'sawtooth'], phase: [528, 1520, 3, 'sine'],
      cross: [1480, 660, 2, 'sine'], orbital: [196, 980, 1, 'triangle'],
      barrage: [670, 230, 5, 'triangle'], swarm: [320, 940, 5, 'sine'],
      torpedo: [110, 320, 1, 'triangle'], scatter: [1280, 490, 4, 'sawtooth'],
      nova: [390, 1046, 2, 'sine'], gamma: [1540, 265, 3, 'triangle'],
      flare: [440, 1320, 1, 'sawtooth'], meteor: [260, 82, 3, 'triangle'],
      emp: [990, 125, 2, 'square'], curve: [210, 630, 2, 'sine'],
      blackhole: [118, 43, 1, 'sine'], singularity: [185, 740, 2, 'triangle'],
      shield: [523, 784, 3, 'sine'], field: [880, 443, 2, 'triangle'],
      freeze: [1760, 1750, 3, 'sine'], zero: [2100, 1100, 1, 'sine'],
      decoy: [650, 1300, 4, 'triangle'], cloak: [932, 180, 1, 'sine'],
      drone: [384, 515, 5, 'triangle'], nanite: [1047, 1568, 4, 'sine'],
      cannon: [145, 783, 1, 'sawtooth'], rift: [824, 74, 3, 'sawtooth']
    }

    function createAstraSound() {
      let audio = null
      let master = null
      let echo = null
      let noiseBuffer = null
      let enabled = true
      let unlocked = false
      let installed = false
      let voiceScale = 1
      const subscribers = new Set()
      const lastPlayed = new Map()

      function notify() {
        for (const listener of subscribers) {
          try {
            listener(enabled)
          } catch (error) {
            /* a listener must never break the sound switch */
          }
        }
      }

      function readPreference() {
        try {
          return window.localStorage.getItem(SOUND_PREF_KEY) !== 'off'
        } catch (error) {
          return true
        }
      }

      function savePreference() {
        try {
          window.localStorage.setItem(SOUND_PREF_KEY, enabled ? 'on' : 'off')
        } catch (error) {
          /* storage may be unavailable; the switch still works this page */
        }
      }

      /* After a page reload or plugin code reload the browser still remembers
       * earlier user activation (sticky activation), so sound may resume
       * without waiting for one more click or key press. */
      function hasStickyActivation() {
        return typeof navigator !== 'undefined' &&
          navigator.userActivation !== undefined &&
          navigator.userActivation.hasBeenActive === true
      }

      function build() {
        if (audio !== null) return audio
        if (typeof window === 'undefined') return null
        const Ctor = window.AudioContext || window.webkitAudioContext
        if (typeof Ctor !== 'function') return null
        try {
          audio = new Ctor()
        } catch (error) {
          return null
        }
        master = audio.createGain()
        master.gain.value = enabled ? SOUND_MASTER : 0.0001

        const limiter = audio.createDynamicsCompressor()
        limiter.threshold.value = -15
        limiter.knee.value = 20
        limiter.ratio.value = 5
        limiter.attack.value = 0.004
        limiter.release.value = 0.24
        master.connect(limiter)
        limiter.connect(audio.destination)

        /* A softly damped echo adds a little space-station air. */
        echo = audio.createGain()
        echo.gain.value = 0.45
        const delay = audio.createDelay(1)
        delay.delayTime.value = 0.16
        const feedback = audio.createGain()
        feedback.gain.value = 0.18
        const damp = audio.createBiquadFilter()
        damp.type = 'lowpass'
        damp.frequency.value = 2800
        echo.connect(delay)
        delay.connect(damp)
        damp.connect(feedback)
        feedback.connect(delay)
        damp.connect(master)

        noiseBuffer = audio.createBuffer(1, Math.floor(audio.sampleRate * 1.2), audio.sampleRate)
        const samples = noiseBuffer.getChannelData(0)
        for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1
        return audio
      }

      function route(node, send, pan) {
        let tail = node
        if (pan !== 0 && typeof audio.createStereoPanner === 'function') {
          const panner = audio.createStereoPanner()
          panner.pan.value = Math.max(-1, Math.min(1, pan))
          tail.connect(panner)
          tail = panner
        }
        tail.connect(master)
        if (send > 0) {
          const wet = audio.createGain()
          wet.gain.value = send
          tail.connect(wet)
          wet.connect(echo)
        }
      }

      /* One enveloped oscillator; `to` adds an exponential glide. */
      function tone(options) {
        const {
          at = 0, freq = 660, to = 0, dur = 0.16, type = 'sine',
          gain = 0.08, attack = 0.01, send = 0.28, pan = 0
        } = options || {}
        if (audio === null) return
        const start = audio.currentTime + 0.04 + Math.max(0, at)
        const end = start + Math.max(0.02, dur)
        const osc = audio.createOscillator()
        osc.type = type
        osc.frequency.setValueAtTime(Math.max(24, freq), start)
        if (to > 0) osc.frequency.exponentialRampToValueAtTime(Math.max(24, to), end)
        const level = audio.createGain()
        level.gain.setValueAtTime(0.0001, start)
        level.gain.linearRampToValueAtTime(Math.max(0.0002, gain * voiceScale), start + Math.min(attack, dur * 0.45))
        level.gain.exponentialRampToValueAtTime(0.0001, end)
        osc.connect(level)
        route(level, send, pan)
        osc.start(start)
        osc.stop(end + 0.03)
        return () => {
          const now = level.context.currentTime
          if (now >= end) return
          if (now < start) {
            osc.stop(now)
            return
          }
          level.gain.cancelAndHoldAtTime(now)
          level.gain.linearRampToValueAtTime(.0001, now + .012)
          osc.stop(now + .015)
        }
      }

      /* Filtered white noise for whooshes and air. */
      function noise(options) {
        const {
          at = 0, dur = 0.3, gain = 0.05, from = 500, to = 1600,
          q = 1.2, type = 'bandpass', attack = 0.02, send = 0.1
        } = options || {}
        if (audio === null || noiseBuffer === null) return
        const start = audio.currentTime + 0.04 + Math.max(0, at)
        const end = start + Math.max(0.03, dur)
        const source = audio.createBufferSource()
        source.buffer = noiseBuffer
        source.loop = true
        const filter = audio.createBiquadFilter()
        filter.type = type
        filter.Q.value = q
        filter.frequency.setValueAtTime(Math.max(40, from), start)
        filter.frequency.exponentialRampToValueAtTime(Math.max(40, to), end)
        const level = audio.createGain()
        level.gain.setValueAtTime(0.0001, start)
        level.gain.linearRampToValueAtTime(Math.max(0.0002, gain * voiceScale), start + Math.min(attack, dur * 0.3))
        level.gain.exponentialRampToValueAtTime(0.0001, end)
        source.connect(filter)
        filter.connect(level)
        route(level, send, 0)
        source.start(start, Math.random() * 0.6)
        source.stop(end + 0.03)
      }

      function say(at, freq, to, dur, extra) {
        tone(Object.assign({
          at, freq, to, dur, type: 'triangle', gain: 0.125, attack: 0.012, send: 0.3
        }, extra || {}))
      }

      function ping(at, freq, dur, gain, send) {
        tone({
          at, freq, dur: dur || 0.45, gain: gain || 0.045,
          type: 'sine', attack: 0.005, send: send === undefined ? 0.5 : send
        })
      }

      function bell(at, freq, dur, gain) {
        const level = gain || 0.05
        tone({ at, freq, dur, gain: level, type: 'sine', attack: 0.006, send: 0.55 })
        tone({ at, freq: freq * 2.004, dur: dur * 0.62, gain: level * 0.24, type: 'sine', attack: 0.005, send: 0.6 })
      }

      function whisk(at, dur, from, to, gain, q) {
        noise({
          at, dur, from, to, gain: gain || 0.05,
          q: q === undefined ? 1.3 : q, send: 0.12
        })
      }

      // @embed mixer

      function scene(name, pan, distance, duration) {
        if (!installed || !enabled || !unlocked || !audio || document.hidden) return
        try { return sceneAudio(name, pan, distance, duration) } catch { /* optional spatial audio */ }
      }

      const CUES = {
        open() {
          say(0, 587, 660, 0.09, { gain: 0.1 })
          say(0.08, 784, 880, 0.12, { gain: 0.11 })
        },
        close() {
          say(0, 784, 700, 0.08, { gain: 0.09 })
          say(0.07, 587, 520, 0.1, { gain: 0.085 })
        },
        mute() {
          tone({ freq: 660, to: 420, dur: 0.14, gain: 0.09, type: 'sine' })
        },
        unmute() {
          tone({ freq: 440, to: 880, dur: 0.15, gain: 0.1, type: 'sine' })
          ping(0.1, 1175, 0.3, 0.035)
        },
        showcaseStop() {
          say(0, 880, 820, 0.07, { gain: 0.075 })
          say(0.07, 659, 620, 0.09, { gain: 0.07 })
          say(0.15, 440, 400, 0.14, { gain: 0.065 })
        },
        warp() {
          tone({ freq: 130, to: 56, dur: 0.32, gain: 0.11, type: 'sine', send: 0.1 })
          tone({ at: 0.04, freq: 170, to: 760, dur: 0.62, gain: 0.07, type: 'triangle', send: 0.3 })
          tone({ at: 0.04, freq: 340, to: 1520, dur: 0.62, gain: 0.045, type: 'sine', send: 0.35 })
          whisk(0, 0.78, 180, 3200, 0.06, 0.9)
          whisk(0.34, 0.52, 700, 3800, 0.045, 1.1)
          bell(0.5, 1319, 0.5, 0.045)
          bell(0.63, 1760, 0.45, 0.035)
          bell(0.76, 2093, 0.4, 0.028)
        },
        waiting() {
          ping(0, 880, 0.4, 0.05)
          ping(0.17, 1175, 0.45, 0.045)
        },
        wake() {
          tone({ freq: 196, to: 392, dur: 0.24, gain: 0.05, type: 'sine', attack: 0.03, send: 0.3 })
          say(0.04, 523.25, 659.25, 0.12, { gain: 0.055 })
          ping(0.16, 1046.5, 0.35, 0.03)
        },
        done() {
          bell(0, 523.25, 0.55, 0.05)
          bell(0.11, 659.25, 0.55, 0.05)
          bell(0.22, 783.99, 0.6, 0.05)
          bell(0.35, 1046.5, 0.7, 0.055)
          ping(0.5, 1568, 0.4, 0.03)
          ping(0.6, 2093, 0.35, 0.022)
        },
        'action:wave'() {
          say(0, 587, 880, 0.12)
          say(0.13, 784, 1175, 0.16, { gain: 0.12 })
          ping(0.05, 1319, 0.25, 0.025)
        },
        'action:fly'() {
          whisk(0, 0.6, 180, 2600, 0.065, 1.0)
          tone({ freq: 180, to: 760, dur: 0.6, gain: 0.075, type: 'triangle', send: 0.3 })
          tone({ at: 0.42, freq: 880, dur: 0.18, gain: 0.045, type: 'sine', send: 0.4 })
          bell(0.52, 1568, 0.35, 0.035)
        },
        'action:peek'() {
          say(0, 880, 900, 0.06, { gain: 0.11, send: 0.25 })
          say(0.09, 1175, 1175, 0.09, { gain: 0.1 })
        },
        'action:spin'() {
          const notes = [659, 784, 988, 1175]
          notes.forEach((freq, index) => {
            say(index * 0.07, freq, freq * 1.02, 0.09, {
              gain: 0.095,
              pan: -0.42 + index * 0.28,
              send: 0.35
            })
          })
          ping(0.28, 1568, 0.22, 0.03)
        },
        'action:bounce'() {
          tone({ freq: 240, to: 520, dur: 0.11, gain: 0.115, type: 'sine' })
          tone({ at: 0.12, freq: 320, to: 660, dur: 0.12, gain: 0.105, type: 'sine' })
          ping(0.25, 1046, 0.3, 0.04)
        },
        'action:wink'() {
          ping(0, 1568, 0.09, 0.06, 0.45)
          ping(0.09, 2093, 0.18, 0.04, 0.55)
        },
        'action:stretch'() {
          tone({ freq: 260, to: 740, dur: 0.55, gain: 0.08, type: 'triangle', send: 0.3 })
          tone({ at: 0.12, freq: 390, to: 1110, dur: 0.5, gain: 0.04, type: 'sine', send: 0.35 })
          ping(0.55, 1175, 0.3, 0.03)
        },
        'action:dance'() {
          const notes = [523.25, 659.25, 783.99, 659.25, 523.25, 659.25, 880, 1046.5]
          notes.forEach((freq, index) => {
            const at = index * 0.16
            say(at, freq, 0, 0.13, {
              gain: 0.085,
              pan: index % 2 === 0 ? -0.25 : 0.25
            })
            if (index % 2 === 1) {
              noise({ at, dur: 0.045, from: 5200, to: 3400, gain: 0.022, q: 2.4, send: 0.05 })
            }
          })
        },
        'action:scan'() {
          whisk(0, 0.5, 700, 2600, 0.045, 1.6)
          tone({ freq: 500, to: 1500, dur: 0.42, gain: 0.055, type: 'sine', send: 0.35 })
          tone({ at: 0.44, freq: 1500, to: 640, dur: 0.28, gain: 0.055, type: 'sine', send: 0.35 })
          ping(0.74, 1175, 0.25, 0.025)
        },
        'action:power'() {
          tone({ freq: 165, to: 330, dur: 0.32, gain: 0.075, type: 'triangle' })
          tone({ at: 0.18, freq: 220, to: 440, dur: 0.32, gain: 0.075, type: 'triangle' })
          tone({ at: 0.36, freq: 330, to: 660, dur: 0.34, gain: 0.075, type: 'triangle' })
          whisk(0.3, 0.55, 220, 1600, 0.03, 1.0)
          bell(0.66, 1046.5, 0.45, 0.04)
        },
        'action:warp'() {
          whisk(0, 0.5, 300, 2400, 0.055, 1.1)
          tone({ freq: 240, to: 1200, dur: 0.5, gain: 0.075, type: 'triangle', send: 0.3 })
          bell(0.4, 1319, 0.4, 0.04)
          bell(0.52, 1760, 0.35, 0.032)
        },
        'action:orbit'() {
          const notes = [587.33, 783.99, 987.77, 1174.66]
          notes.forEach((freq, index) => {
            tone({
              at: index * 0.12, freq, dur: 0.34, gain: 0.055,
              type: 'triangle', attack: 0.02, send: 0.5,
              pan: -0.4 + index * 0.26
            })
          })
          ping(0.5, 1568, 0.3, 0.025)
        },
        'action:glance'() {
          say(0, 740, 940, 0.1, { gain: 0.085 })
          say(0.12, 880, 720, 0.13, { gain: 0.08 })
        },
        'action:flip'() {
          say(0, 480, 1150, 0.26, { gain: 0.075 })
          say(0.26, 1150, 440, 0.26, { gain: 0.075 })
          whisk(0.02, 0.5, 500, 1800, 0.03, 1.2)
        },
        'action:cheer'() {
          const chord = [523.25, 659.25, 783.99]
          chord.forEach((freq, index) => {
            tone({ at: 0, freq, dur: 0.5, gain: 0.05, type: 'triangle', attack: 0.015, send: 0.35, pan: -0.3 + index * 0.3 })
          })
          tone({ at: 0.12, freq: 1046.5, dur: 0.4, gain: 0.05, type: 'triangle', attack: 0.01, send: 0.4 })
          ping(0.18, 1568, 0.35, 0.03)
          ping(0.28, 2093, 0.3, 0.022)
        },
        'action:curious'() {
          say(0, 440, 660, 0.16, { gain: 0.085 })
          say(0.18, 660, 520, 0.22, { gain: 0.08 })
          ping(0.34, 880, 0.2, 0.02)
        },
        'action:telescope'() {
          bell(0, 880, 0.7, 0.045)
          bell(0.14, 1319, 0.6, 0.032)
          tone({ at: 0.05, freq: 440, to: 660, dur: 0.5, gain: 0.03, type: 'sine', send: 0.55 })
        },
        'action:love'() {
          say(0, 523.25, 0, 0.3, { gain: 0.07, attack: 0.03, send: 0.4 })
          say(0.14, 659.25, 0, 0.35, { gain: 0.07, attack: 0.03, send: 0.4 })
          say(0.28, 783.99, 0, 0.42, { gain: 0.06, attack: 0.03, send: 0.45 })
          ping(0.45, 1568, 0.35, 0.025)
        },
        'action:giggle'() {
          const notes = [1319, 1175, 1046, 988, 880, 784]
          notes.forEach((freq, index) => {
            say(index * 0.07, freq, 0, 0.055, { gain: 0.055, send: 0.3 })
          })
        },
        'action:waddle'() {
          tone({ freq: 260, to: 190, dur: 0.13, gain: 0.1, type: 'triangle' })
          tone({ at: 0.2, freq: 300, to: 220, dur: 0.13, gain: 0.095, type: 'triangle' })
          tone({ at: 0.4, freq: 260, to: 190, dur: 0.13, gain: 0.1, type: 'triangle' })
          tone({ at: 0.6, freq: 300, to: 220, dur: 0.13, gain: 0.095, type: 'triangle' })
        },
        'action:stargaze'() {
          const notes = [659.25, 880, 1174.66, 1568]
          notes.forEach((freq, index) => {
            bell(index * 0.16, freq, 0.7, 0.035)
          })
          ping(0.5, 2093, 0.6, 0.022)
          tone({ at: 0.05, freq: 220, dur: 0.8, gain: 0.035, type: 'sine', attack: 0.15, send: 0.45 })
        },
        'action:glitch'() {
          whisk(0, 0.14, 1800, 420, 0.05, 2.2)
          say(0.02, 880, 420, 0.08, { gain: 0.065, send: 0.15 })
          say(0.13, 440, 932, 0.07, { gain: 0.06, send: 0.15 })
          whisk(0.2, 0.18, 2600, 900, 0.045, 2.0)
          say(0.24, 700, 350, 0.12, { gain: 0.06, send: 0.15 })
          bell(0.42, 1319, 0.22, 0.025)
        },
        'action:ripple'() {
          tone({ freq: 165, to: 120, dur: 0.45, gain: 0.06, type: 'sine', send: 0.15 })
          ping(0, 660, 0.75, 0.05)
          ping(0.16, 880, 0.75, 0.045)
          ping(0.32, 1319, 0.8, 0.04)
        },
        'action:sleepy'() {
          tone({ freq: 330, to: 220, dur: 0.8, gain: 0.055, type: 'sine', attack: 0.08, send: 0.35 })
          tone({ at: 0.5, freq: 220, to: 165, dur: 0.7, gain: 0.045, type: 'sine', attack: 0.1, send: 0.35 })
          whisk(0.3, 0.5, 500, 220, 0.012, 0.8)
          ping(0.95, 880, 0.45, 0.018)
        },
        'action:holo'() {
          tone({ freq: 330, to: 1319, dur: 0.45, gain: 0.06, type: 'triangle', send: 0.35 })
          whisk(0, 0.45, 500, 2800, 0.045, 1.2)
          ping(0.22, 1046.5, 0.5, 0.04)
          ping(0.34, 1568, 0.5, 0.035)
          say(0.5, 660, 1320, 0.12, { gain: 0.055 })
        },
        escape() {
          tone({ freq: 150, to: 380, dur: .83, attack: .2, gain: .042 })
          say(.88, 690, 170, .19, { gain: .065 })
          ping(1.09, 784, .32, .028)
        },
        comet() {
          whisk(0, .65, 2400, 440, .042, 1.8)
          tone({ freq: 1175, to: 392, pan: .38, dur: .58, gain: .028, attack: .1 })
          tone({ at: .22, freq: 740, to: 330, pan: -.42, dur: .68, gain: .024, attack: .12 })
        },
        travelWarp() {
          tone({ freq: 92, to: 620, dur: .52, gain: .065, attack: .08 })
          whisk(.18, .78, 175, 2800, .05, .85)
          bell(.87, 987, .47, .026)
        },
        travelJet() {
          whisk(0, 0.42, 260, 2500, 0.055, 0.95)
          tone({ freq: 155, to: 340, dur: 0.32, gain: 0.05, type: 'triangle', send: 0.22 })
          ping(0.26, 880, 0.18, 0.02)
        },
        travelSputter() {
          whisk(0, 0.16, 900, 320, 0.055, 1.5)
          tone({ freq: 190, to: 110, dur: 0.16, gain: 0.065, type: 'square', send: 0.1 })
          whisk(0.24, 0.11, 700, 260, 0.045, 1.6)
          say(0.3, 300, 180, 0.12, { gain: 0.045, send: 0.1 })
          whisk(0.46, 0.1, 520, 210, 0.035, 1.7)
          ping(0.64, 293.66, 0.32, 0.03)
        },
        travelWormhole() {
          whisk(0, 0.82, 170, 2900, 0.06, 0.85)
          tone({ freq: 170, to: 880, dur: 0.6, gain: 0.055, type: 'sine', send: 0.5 })
          tone({ at: 0.08, freq: 880, to: 180, dur: 0.72, gain: 0.04, type: 'triangle', send: 0.45 })
          tone({ at: 0.4, freq: 330, to: 1320, dur: 0.36, gain: 0.04, type: 'sine', send: 0.45 })
          bell(0.7, 1046.5, 0.45, 0.03)
        },
        travelShip() {
          tone({ freq: 180, dur: 0.65, gain: 0.05, type: 'sine', attack: 0.12, send: 0.4 })
          tone({ freq: 270, dur: 0.65, gain: 0.028, type: 'triangle', attack: 0.12, send: 0.35 })
          say(0.12, 660, 520, 0.1, { gain: 0.05 })
          say(0.27, 520, 780, 0.1, { gain: 0.05 })
          ping(0.5, 1320, 0.25, 0.022)
        },
        travelBlink() {
          tone({ freq: 1800, to: 3000, dur: 0.08, gain: 0.06, type: 'sine', send: 0.38 })
          whisk(0.01, 0.13, 1800, 3000, 0.03, 1.4)
          ping(0.09, 2093, 0.25, 0.028)
          bell(0.15, 1568, 0.28, 0.022)
        },
        weaponBeam() {
          tone({ freq: 2400, to: 420, dur: 0.2, gain: 0.055, type: 'sawtooth', send: 0.28 })
          tone({ at: 0.04, freq: 480, to: 1800, dur: 0.18, gain: 0.04, type: 'triangle', send: 0.3 })
          whisk(0, 0.2, 3000, 700, 0.03, 1.6)
          ping(0.2, 1760, 0.18, 0.02)
        },
        weaponMissile() {
          whisk(0, 0.4, 600, 1800, 0.045, 1.2)
          tone({ freq: 330, to: 880, dur: 0.22, gain: 0.05, type: 'triangle' })
          ping(0.18, 1320, 0.15, 0.025)
          ping(0.26, 1568, 0.15, 0.022)
        },
        weaponBurst() {
          tone({ freq: 140, to: 42, dur: 0.5, gain: 0.1, type: 'sine', send: 0.15 })
          whisk(0, 0.45, 1400, 180, 0.075, 0.7)
          bell(0.05, 523.25, 0.35, 0.025)
        },
        weaponRing() {
          tone({ freq: 880, to: 220, dur: 0.32, gain: 0.05, type: 'sine', send: 0.5 })
          ping(0, 1320, 0.5, 0.04)
          ping(0.14, 880, 0.5, 0.035)
        },
        weaponVoid() {
          tone({ freq: 90, to: 34, dur: 0.75, gain: 0.09, type: 'sine', attack: 0.08, send: 0.2 })
          tone({ at: 0.12, freq: 600, to: 80, dur: 0.55, gain: 0.035, type: 'triangle', send: 0.5 })
          whisk(0.05, 0.6, 700, 90, 0.035, 0.9)
        },
        weaponWard() {
          bell(0, 660, 0.4, 0.035)
          bell(0.08, 990, 0.45, 0.03)
          tone({ freq: 220, to: 330, dur: 0.35, gain: 0.035, type: 'sine', send: 0.4 })
        },
        weaponGhost() {
          whisk(0, 0.34, 2600, 600, 0.04, 2)
          tone({ freq: 1200, to: 480, dur: 0.28, gain: 0.035, type: 'sine', send: 0.5 })
        },
        weaponDrone() {
          say(0, 660, 880, 0.08, { gain: 0.045 })
          say(0.14, 880, 660, 0.08, { gain: 0.045 })
          ping(0.25, 1320, 0.3, 0.025)
          whisk(0, 0.3, 900, 2200, 0.025, 1.3)
        },
        crewJoin() {
          say(0, 588, 880, .12, { gain: .048 })
          ping(.12, 1320, .32, .025)
        },
        crewDock() {
          say(0, 784, 392, .21, { gain: .045 })
          ping(.2, 523, .38, .028)
        },
        crewDeploy() {
          tone({ freq: 62, to: 118, dur: 1.65, gain: 0.065, type: 'sine', attack: 0.2, send: 0.25 })
          whisk(0, 1.15, 90, 950, 0.042, 0.75)
          tone({ at: 0.12, freq: 196, to: 392, dur: 0.95, gain: 0.04, type: 'triangle', send: 0.3 })
          say(0.56, 523.25, 659.25, 0.12, { gain: 0.055 })
          say(0.78, 659.25, 880, 0.12, { gain: 0.055 })
          say(1, 880, 1174.66, 0.12, { gain: 0.055 })
          say(1.22, 1174.66, 1568, 0.18, { gain: 0.06 })
          bell(1.48, 1568, 0.55, 0.04)
          ping(1.72, 2093, 0.45, 0.03)
          tone({ at: 1.55, freq: 300, to: 900, dur: 0.65, gain: 0.03, type: 'sine', send: 0.35 })
        },
        crewReturn() {
          whisk(0, 0.85, 1500, 220, 0.05, 0.9)
          tone({ freq: 880, to: 330, dur: 0.8, gain: 0.05, type: 'triangle', send: 0.45 })
          say(0.35, 660, 523.25, 0.12, { gain: 0.055 })
          say(0.52, 523.25, 392, 0.12, { gain: 0.05 })
          tone({ at: 1.1, freq: 72, to: 44, dur: 1.05, gain: 0.085, type: 'sine', attack: 0.1 })
          whisk(0.95, 0.8, 800, 120, 0.035, 0.8)
          bell(1.55, 523.25, 0.55, 0.035)
          ping(1.75, 784, 0.5, 0.025)
          tone({ at: 1.6, freq: 440, to: 220, dur: 0.6, gain: 0.03, type: 'sine', send: 0.4 })
        },
        showcaseStart() {
          say(0, 523.25, 523.25, 0.08, { gain: 0.085 })
          say(0.08, 659.25, 659.25, 0.08, { gain: 0.085 })
          say(0.16, 783.99, 783.99, 0.09, { gain: 0.085 })
          say(0.26, 1046.5, 1046.5, 0.16, { gain: 0.09 })
          ping(0.24, 1568, 0.35, 0.03)
        }
      }

      /* `scale` lets ambient combo chirps stay softer than direct feedback. */
      function play(name, scale, shot) {
        if (!installed || !enabled) return
        if (!unlocked) {
          if (!hasStickyActivation()) return
          unlocked = true
        }
        if (typeof document !== 'undefined' && document.hidden === true) return
        let context = null
        try {
          context = build()
        } catch (error) {
          return
        }
        if (context === null || context.state === 'closed') return
        if (context.state === 'suspended') {
          context.resume().catch(() => {})
        }
        const now = Date.now()
        if (now - (lastPlayed.get(name) || 0) < 60) return
        lastPlayed.set(name, now)
        const cue = CUES[name]
        if (typeof cue !== 'function' && !(name === 'fire' && shot)) return
        try {
          voiceScale = typeof scale === 'number' && scale > 0 && scale <= 1 ? scale : 1
          if (shot || ['waiting','done','warp','open','close'].includes(name)) duckScene()
          if (shot) {
            const [freq, to, pulses, type] = WEAPON_VOICES[shot.id]
            const pan = Math.max(-.65, Math.min(.65, shot.dx / 1000))
            if (name === 'fire') {
              const beat = shot.hit / (1000 * pulses)
              const stops = []
              for (let i = 0; i < pulses; i++) {
                stops.push(tone({ at: i * beat, freq: freq * (1 + i * .065), to, type,
                  dur: Math.min(.38, beat * 1.16), gain: type === 'sine' ? .072 : .036,
                  pan: pan * i / pulses, send: .18 }))
              }
              return () => stops.forEach(stop => stop())
            }
            tone({ freq: to, to: freq * .5, dur: .21, gain: .035, pan, send: .38 })
          }
          cue()
        } catch (error) {
          /* an audio failure must never disturb the interface */
        } finally {
          voiceScale = 1
        }
      }

      function setEnabled(next) {
        const value = next === true
        if (value === enabled) return
        enabled = value
        if (!value) stopScene()
        savePreference()
        if (value && installed && unlocked && audio === null) {
          const context = build()
          if (context !== null && context.state === 'suspended') context.resume().catch(() => {})
        }
        if (audio !== null) {
          const now = audio.currentTime
          if (value) {
            if (audio.state === 'suspended') audio.resume().catch(() => {})
            if (typeof master.gain.cancelAndHoldAtTime === 'function') {
              master.gain.cancelAndHoldAtTime(now)
            } else {
              master.gain.cancelScheduledValues(now)
              master.gain.setValueAtTime(0.0001, now)
            }
            master.gain.linearRampToValueAtTime(SOUND_MASTER, now + 0.05)
          } else {
            if (typeof master.gain.cancelAndHoldAtTime === 'function') {
              master.gain.cancelAndHoldAtTime(now)
            } else {
              master.gain.cancelScheduledValues(now)
              master.gain.setValueAtTime(SOUND_MASTER, now)
            }
            master.gain.setValueAtTime(SOUND_MASTER, now + 0.12)
            master.gain.linearRampToValueAtTime(0.0001, now + 0.2)
          }
        }
        notify()
      }

      function isEnabled() {
        return enabled
      }

      function subscribe(listener) {
        subscribers.add(listener)
        return () => subscribers.delete(listener)
      }

      function install() {
        if (installed) return undefined
        installed = true
        enabled = readPreference()
        unlocked = false
        const unlock = () => {
          if (!installed) return
          if (unlocked) {
            if (audio !== null && audio.state === 'suspended') audio.resume().catch(() => {})
            return
          }
          unlocked = true
          if (!enabled) return
          let context = null
          try {
            context = build()
          } catch (error) {
            context = null
          }
          if (context !== null && context.state === 'suspended') {
            context.resume().catch(() => { unlocked = false })
          }
        }
        const events = ['pointerdown', 'keydown', 'touchstart']
        for (const name of events) window.addEventListener(name, unlock, { capture: true, passive: true })
        if (hasStickyActivation()) unlock()
        const quiet = () => { if (document.hidden) stopScene() }
        document.addEventListener?.('visibilitychange', quiet)
        notify()
        return () => {
          document.removeEventListener?.('visibilitychange', quiet)
          stopScene()
          installed = false
          unlocked = false
          for (const name of events) window.removeEventListener(name, unlock, { capture: true })
          if (audio !== null) {
            try {
              const closing = audio.close()
              if (closing !== undefined && typeof closing.catch === 'function') closing.catch(() => {})
            } catch (error) {
              /* already closed */
            }
          }
          audio = null
          master = null
          echo = null
          noiseBuffer = null
          lastPlayed.clear()
        }
      }

      return { play, scene, setEnabled, isEnabled, subscribe, install }
    }

    const astraSound = createAstraSound()

    // @embed sky
    // @embed ships
    // @embed events
    // @embed weapons
    // @embed expedition

    // The two atlas images have independent timelines, with no React frame updates.
    function chartImage(width, height, artwork) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" fill="none">${artwork}</svg>`
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
    }

    const stars = chartImage(647, 503, Array.from({ length: 192 }, (_, i) => {
      const x = 4 + (i * 137 + i * i * 13) % 639
      const y = 4 + (i * 251 + i * i * 23) % 495
      return `<circle cx="${x}" cy="${y}" r="${i % 11 ? 0.55 : 1}" fill="${i % 7 ? '#9edfff' : '#ffcd93'}" opacity="${0.12 + (i % 5) * 0.075}"/>`
    }).join(''))

    // Project turbulent cloud belts onto a sphere once at load. The light is
    // behind its upper right limb, with blue scattering along the terminator.
    function renderSky() {
      const canvas = document.createElement('canvas')
      const size = 384
      canvas.width = canvas.height = size
      const ctx = canvas.getContext?.('2d')
      if (!ctx) return { world: '', nebula: '' }
      const pixels = ctx.createImageData(size, size)
      const data = pixels.data
      let seed = 71423
      const table = Float32Array.from({ length: 256 * 256 }, () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
        return seed / 4294967296 - .5
      })
      const sample = (x, y) => table[(x & 255) + ((y & 255) << 8)]
      const smooth = t => t * t * (3 - 2 * t)
      const mix = (a, b, t) => a + (b - a) * t
      function noise(x, y) {
        const i = Math.floor(x), j = Math.floor(y)
        const u = smooth(x - i), v = smooth(y - j)
        return mix(mix(sample(i,j), sample(i+1,j), u), mix(sample(i,j+1), sample(i+1,j+1), u), v)
      }
      for (let row = 0; row < size; row++) {
        const y = (2 * row + 1) / size - 1
        for (let col = 0; col < size; col++) {
          const x = (2 * col + 1) / size - 1
          const z2 = 1 - x*x - y*y
          if (z2 <= 0) continue
          const z = Math.sqrt(z2)
          const u = Math.atan2(x, z), v = Math.asin(.97*y + .243*z)
          const bend = noise(5*u, 8*v) + .25*noise(17*u, 23*v) + .08*noise(50*u, 58*v)
          const latitude = v + bend*.082
          const bands = noise(u*2, latitude*24) + .5*noise(5*u, latitude*84) + .3*noise(30*u, latitude*190)
          const light = Math.max(0, .37*x - .81*y - .44*z)
          const rim = Math.pow(1-z, 4)
          const sun = Math.pow(light, .65) * (1 + bands*.68 + .14*bend)
          const haze = rim * (.2 + light) + .08*Math.max(0,-y)
          const dusk = Math.max(0, light-.37) * 2
          const i = (row*size + col)*4
          data[i] = 4 + 32*sun + 184*haze + 147*dusk
          data[i+1] = 10 + 108*sun + 203*haze + 71*dusk
          data[i+2] = 26 + 176*sun + 238*haze + 12*bands
          data[i+3] = 255
        }
      }
      ctx.putImageData(pixels, 0, 0)
      const world = canvas.toDataURL('image/webp', .94)

      // Fold noise over itself to build a filament of gas separated by dust lanes.
      canvas.width = 832
      canvas.height = 448
      const sky = ctx.createImageData(canvas.width, canvas.height)
      for (let j = 0; j < sky.height; j++) {
        for (let i = 0; i < sky.width; i++) {
          const x = i/sky.width, y = j/sky.height
          const u = x*8, v = y*5
          const warp = noise(u,v) + .38*noise(u*3,v*3) + .14*noise(u*9,v*9)
          const lane = y - .91 + .62*x + .12*Math.sin(7*x) + warp*.27
          const dust = noise(15*u, 22*lane) + .48*noise(36*u, 66*lane)
          const density = Math.exp(-Math.abs(lane)*10) * Math.min(1, Math.abs(warp+.18*dust)*2.7)
          const glow = density * (.13 + 1.85*Math.abs(x-.5)) * Math.sin(y*Math.PI)
          const k = (j*sky.width+i)*4
          sky.data[k] = 6 + glow*mix(24, 64, smooth(x))
          sky.data[k+1] = 12 + glow*(38 + 48*Math.abs(dust))
          sky.data[k+2] = 24 + glow*(110 + 28*dust)
          sky.data[k+3] = 255
        }
      }
      ctx.putImageData(sky, 0, 0)
      // Concentrate tiny hot and cool stars in the gas, away from the text column.
      for (let i = 0; i < 2400; i++) {
        const x = table[i] + .5
        const y = .91 - .62*x - .12*Math.sin(7*x) + table[i+3200]*.33 + table[i+6200]*.12
        const size = i%47 === 0 ? 1.05 : .55
        ctx.globalAlpha = (.35 + table[i+9000]*.55) * Math.abs(x-.5)*2
        ctx.fillStyle = i%8 === 0 ? '#ffd6ac' : '#b5deff'
        ctx.fillRect(x*sky.width, y*sky.height, size, size)
      }
      return { world, nebula: canvas.toDataURL('image/webp', .93) }
    }

    function atlas(moving, opacity) {
      const loop = (tag, attrs) => moving ? `<${tag} ${attrs} repeatCount="indefinite"/>` : ''
      const spin = seconds => loop('animateTransform', `attributeName="transform" type="rotate" from="0" to="${Math.sign(seconds) * 360}" dur="${Math.abs(seconds)}s"`)
      const pulse = seconds => loop('animate', `attributeName="opacity" values=".32;1;.32" dur="${seconds}s"`)
      // Local traffic stays in the illustrated margins. Heading follows the tangent.
      const traffic = (path, seconds, offset, type) => {
        if (!moving) return ''
        const craft = type === 'freighter' ? `
          <path fill="#7292b1" d="M-20-4H7L18 0 7 4H-20Z"/>
          <path fill="#203445" stroke="#93bccf" stroke-width=".6" d="M-16-6h7V6h-7ZM-6-6h7V6h-7Z"/>
          <path stroke="#ffc388" stroke-width="2" d="M-21-3v6M6 0h6"/>` : `
          <path fill="#7794b2" d="M14 0-8-7-5-2-10 0-5 2-8 7Z"/>
          <path fill="#d1faff" d="M14 0-6-2-2 0Z"/><path fill="#0a1e39" d="M14 0-6 2-2 0Z"/>`
        const fleet = type === 'wing' ? [[0,0,.72],[-23,-13,.52],[-24,13,.52]] : [[0,0,1]]
        return `<g stroke="none">${loop('animateMotion', `path="${path}" rotate="auto" dur="${seconds}s" begin="-${offset}s"`)}
          ${loop('animate', `attributeName="opacity" values="0;.9;.9;0" keyTimes="0;.14;.86;1" dur="${seconds}s" begin="-${offset}s"`)}
          ${fleet.map(([x,y,s]) => `<g transform="translate(${x} ${y}) scale(${s})">
            <path fill="${type === 'freighter' ? '#ffbd75' : '#76e5ff'}" opacity=".48" d="M-69 0-7-1.6V1.6Z"/>
            ${craft}<ellipse cx="${type === 'freighter' ? -22 : -9}" rx="4" ry="1.25" fill="#e8fdff">${pulse(.8)}</ellipse>
          </g>`).join('')}</g>`
      }
      const beacons = Array.from({length: 20}, (_, i) => {
        const x = 18 + i*193 % 360, y = 24 + i*i*43 % 427
        return `<g transform="translate(${x} ${y}) scale(${.32 + i%4*.19})" fill="${i%3 ? '#86cbff' : '#ffcb92'}" stroke="none">
          ${pulse(2.3 + i%6)}<circle r="5" opacity=".1"/><path d="M0-6 1-1 7 0 1 1 0 6-1 1-7 0-1-1Z"/></g>`
      }).join('')
      const planet = chartImage(400, 480, `
      <defs>
        <clipPath id="disk"><circle r="94"/></clipPath>
        <radialGradient id="sun"><stop stop-color="white"/><stop offset=".09" stop-color="#fff1cf" stop-opacity=".95"/><stop offset=".28" stop-color="#ffb778" stop-opacity=".33"/><stop offset="1" stop-color="#fa7956" stop-opacity="0"/></radialGradient>
        <g id="rings" fill="none" stroke="url(#dust)">
          ${Array.from({length: 32}, (_, i) => {
            const r = 115 + i*2.55
            return `<ellipse rx="${r}" ry="${r*.229}" stroke-width="${i%4===0 ? 2.4 : .85}" opacity="${i===17 || i===18 ? 0 : .14 + .56*Math.sin(i*3.8)**2}"/>`
          }).join('')}
        </g>
        <clipPath id="front"><rect x="-200" y="0" width="400" height="60"/></clipPath>
        <radialGradient id="air">
          <stop offset=".35" stop-color="#38c8ff" stop-opacity=".32"/>
          <stop offset=".63" stop-color="#217ced" stop-opacity=".09"/>
          <stop offset="1" stop-color="#453ee5" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="night" cx=".32" cy=".69" r=".75">
          <stop stop-color="#040b19"/><stop offset=".65" stop-color="#091b34"/>
          <stop offset=".85" stop-color="#103c67"/><stop offset=".96" stop-color="#328ebb"/>
          <stop offset="1" stop-color="#bcfcff"/>
        </radialGradient>
        <linearGradient id="dust">
          <stop stop-color="#6478dc" stop-opacity=".22"/><stop offset=".21" stop-color="#97cfff"/>
          <stop offset=".4" stop-color="#406496"/><stop offset=".72" stop-color="#ffd7ae"/><stop offset=".91" stop-color="#fdba91"/><stop offset="1" stop-color="#acfaff" stop-opacity=".42"/>
        </linearGradient>
      </defs>
      ${beacons}
      ${traffic('M-40 158Q186 -14 460 182', 17, 6, 'wing')}
      <g transform="translate(200 232)" stroke="#74dafa" opacity="${opacity}">
        <circle r="196" fill="url(#air)" stroke="none">${pulse(7)}</circle>
        <circle r="149" stroke-opacity=".36" stroke-width=".7" stroke-dasharray="154 12 25 60">${spin(54)}</circle>
        <circle r="166" stroke-opacity=".39" stroke-width="4" stroke-dasharray=".75 13.74 1 13.5 1 13.5 1 102">${spin(-78)}</circle>
        <g transform="rotate(-28)" stroke="url(#dust)">
          <use href="#rings"/>
          <ellipse rx="166" ry="38" stroke="#ccfbff" stroke-width="2" stroke-linecap="round" pathLength="100" stroke-dasharray="3 47">
            ${loop('animate', 'attributeName="stroke-dashoffset" from="0" to="-100" dur="6s"')}
          </ellipse>
          <circle r="94" fill="url(#night)"/>
          <g clip-path="url(#disk)">
            <image href="ASTRA_WORLD_TEXTURE" x="-94" y="-94" width="188" height="188">
              ${loop('animateTransform','attributeName="transform" type="rotate" values="-3;3;-3" dur="24s"')}
            </image>
            <path d="M-100 47Q0 77 100 47" stroke="#000513" stroke-width="12" opacity=".55"/>
          </g>
          <use href="#rings" clip-path="url(#front)"/>
          <g transform="translate(42 -84) rotate(28)" stroke="none">
            <circle r="42" fill="url(#sun)">${pulse(6)}</circle>
            <ellipse rx="82" ry="1.7" fill="url(#sun)"/>
            <circle r="2.6" fill="#fff9ef"/>
          </g>
        </g>
        <g>${spin(25)}<circle cx="94" cy="-116" r="8" fill="url(#night)"/>
          <path d="M54-139A149 149 0 0 1 86-122" stroke="url(#dust)"/></g>
        <g>${spin(-16)}<circle cx="-105" cy="0" r="3" fill="#ffdaa5" stroke="none"/>
          <path d="M-105 5A105 105 0 0 0-87 59" stroke="url(#dust)"/></g>
        <path d="M-85 69l-53 54h-41" stroke-width=".7" opacity=".55"/>
        <circle cx="-85" cy="69" r="2" fill="#ffcb85" stroke="none"/>
      </g>
      ${traffic('M430 300C320 448 116 450 -44 367', 23, 17, 'freighter')}
      ${traffic('M-55 405Q198 330 443 116', 9, 2, 'interceptor')}`)

      const route = 'M36 337L97 312 160 218 235 239 302 139 355 111'
      const constellation = chartImage(400, 480, `
      <g transform="translate(400 0) scale(-1 1)">${beacons}</g>
      ${traffic('M440 75Q268 48 -44 310', 12, 4, 'interceptor')}
      ${traffic('M-45 396Q210 399 455 256', 16, 11, 'wing')}
      ${traffic('M338 512Q185 247 344 -46', 29, 3, 'freighter')}
      <g stroke="#59bddd" stroke-width=".85">
        <path d="${route}M160 218L144 156 207 118 302 139M235 239L278 321 356 374" opacity=".48"/>
        <path d="${route}" pathLength="100" stroke="#a1f7ff" stroke-width="1.6" stroke-dasharray="7 93">
          ${loop('animate', 'attributeName="stroke-dashoffset" from="7" to="-93" dur="5s"')}
        </path>
        ${moving ? `<g>${loop('animateMotion', `path="${route}" dur="5s"`)}<circle r="8" fill="#5aefff" opacity=".18"/><circle r="2.4" fill="white"/></g>` : ''}
        <path d="M15 410Q280 345 384 44" stroke-dasharray="2 6" opacity=".48"/>
        <g transform="translate(235 239)">
          <circle r="25" stroke-dasharray="15 5">${spin(10)}</circle>
          <circle r="34" stroke-dasharray="1 8">${spin(-18)}</circle>
          <circle r="16" stroke="#ffc07a" opacity="0">${loop('animate','attributeName="r" from="9" to="68" dur="2.5s"')}${loop('animate','attributeName="opacity" values="0;.85;0" dur="2.5s"')}</circle>
        </g>
        <path d="M235 221v36m-18-18h36"/>
      </g>
      <path fill="#ffcd88" d="M235 231l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z">${pulse(2.5)}</path>
      <path stroke="#91e8ff" stroke-linecap="round" stroke-width="4" d="M36 337h.1M97 312h.1M160 218h.1M302 139h.1M355 111h.1M144 156h.1M207 118h.1M278 321h.1M356 374h.1"/>`)

      return `--astra-planet: ${planet}; --astra-route: ${constellation};`
    }

    const CSS = `
.astra-sky, .astra-traffic, .astra-shot {
  position: fixed;
  inset: 0;
  width: 100%; height: 100%;
  pointer-events: none;
  user-select: none;
}
.astra-sky { z-index: -1; }
.astra-sky, .astra-traffic {
  /* Separate the two windows so the mission panel and editor stay clear. */
  --port: max(0px, 50vw - 572px);
  mask-repeat: no-repeat;
  mask-image: linear-gradient(transparent 76px, black 140px),
    linear-gradient(90deg,transparent,#000 10% 88%,transparent),
    linear-gradient(transparent, #000 19%, #000 86%, transparent),
    linear-gradient(90deg,transparent,#000 12% 100%);
  mask-position: center, 264px center, right bottom, right bottom;
  mask-size: 100% 100%, var(--port) 100%, var(--port) 46%, var(--port) 46%;
  mask-composite: intersect, add, intersect, add;
}
.astra-traffic[data-manual='true'] { mask: none; opacity: 1; }
.astra-sky[hidden] { display: none; }
.astra-traffic { z-index: 0; }
.astra-shot { z-index: 3; }
body[data-dsh-astra-skin]:has(.astra-sky:not([hidden]))::before { display: none; }
body[data-dsh-astra-skin]:has(.astra-sky:not([hidden])) .kiGsTW_root { background: transparent !important; }
body[data-dsh-astra-skin]:has(.astra-sky:not([hidden])) .astra-stardust::before,
body[data-dsh-astra-skin]:has(.astra-sky:not([hidden])) .astra-stardust::after { display: none; }
.astra-manifest { display:grid; max-width: 198px; gap:4px; font: 11px/1.5 var(--ds-font-family-code,monospace); border-top:1px solid var(--astra-line); padding-top:6px; }
.astra-manifest strong { color:var(--astra-accent); }
.astra-manifest span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.astra-bot__bubble button:disabled { opacity:.5; cursor:default; }
.astra-bot[data-watch='true'] .astra-bot__eyeball { translate: calc(var(--astra-look-x, 0) * 2px) calc(var(--astra-look-y, 0) * 1.5px); }
.astra-console {
  position: absolute; left: 10%; top: 68%; width: 80%; height: 30%;
  z-index: 1; pointer-events: none; color: var(--astra-bot-state);
  transform: perspective(90px) rotateX(47deg); border: 1px solid currentColor;
  background: repeating-linear-gradient(90deg,#68ecff26 0 1px, transparent 1px 9px),
    linear-gradient(140deg,#173c58cc,#041b30cc); clip-path: polygon(10% 0,100% 0,100% 76%,90% 100%,0 100%,0 24%);
}
.astra-console path { stroke: currentColor; stroke-dasharray: 42 6; animation: astra-readout 2s linear infinite; }
@keyframes astra-readout { to { stroke-dashoffset: -96; } }
.astra-bot[data-state='working'][data-action='none'] .astra-bot__arm--left { rotate: -24deg; }
.astra-bot[data-state='working'][data-action='none'] .astra-bot__arm--right { rotate: 24deg; }
.astra-bot[data-weapon-kind]:not([data-weapon-kind='false']) .astra-bot__rig { animation: astra-kick .48s ease-out both; }
@keyframes astra-kick { 30% { transform: translate(calc(-6px * var(--astra-look-x, 0)),calc(-6px * var(--astra-look-y, 0))) rotate(-4deg); } }
@media (max-width: 1359px) { .astra-sky { display:none; } }
@media (prefers-reduced-motion: reduce) { .astra-sky,.astra-traffic,.astra-shot { display:none; } }
/* The light that laps the composer rim is a registered angle so the gradient
   can interpolate smoothly; without @property it simply stays still. */
@property --astra-sweep {
  syntax: '<percentage>';
  inherits: false;
  initial-value: 0%;
}
@property --astra-composer-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

/* Astra Terminal. Everything is scoped to the marker we own on <body>. */
body[data-dsh-astra-skin] {
  --astra-accent: #007b98;
  --astra-accent-bright: #00a1c2;
  --astra-line: rgba(0, 99, 128, 0.17);
  --astra-line-strong: rgba(0, 108, 141, 0.32);
  --astra-grid: rgba(0, 108, 138, 0.055);
  --astra-grid-major: rgba(0, 108, 138, 0.085);
  --astra-glow-a: rgba(55, 177, 218, 0.20);
  --astra-glow-b: rgba(92, 105, 220, 0.09);
  --astra-sidebar-top: #f8fcff;
  --astra-sidebar-bottom: #eaf4fb;
  --astra-shadow: rgba(0, 50, 74, 0.24);
  --astra-highlight: rgba(255, 255, 255, 0.7);
  --astra-dock-bg: rgba(255, 255, 255, 0.48);
  --astra-vignette: rgba(0, 39, 57, 0.08);
  --astra-ring: rgba(0, 112, 144, 0.20);
  --astra-ring-soft: rgba(0, 112, 144, 0.09);
  --astra-ring-bright: rgba(0, 125, 159, 0.52);
  --astra-mark-core: #0a293e;
  --astra-mark-glow: rgba(11, 137, 174, 0.28);

  /* A little more compact geometry keeps the shell crisp and instrument-like. */
  --dsw-radius-xs: 3px;
  --dsw-radius-sm: 6px;
  --dsw-radius-md: 9px;
  --dsw-radius-lg: 12px;
  --dsw-radius-xl: 16px;
  --dsw-radius-panel: 18px;
}

body[data-ds-dark-theme][data-dsh-astra-skin] {
  --astra-accent: #61e0ff;
  --astra-accent-bright: #8cf1ff;
  --astra-line: rgba(105, 222, 255, 0.16);
  --astra-line-strong: rgba(105, 222, 255, 0.30);
  --astra-grid: rgba(99, 214, 255, 0.022);
  --astra-grid-major: rgba(99, 214, 255, 0.042);
  --astra-glow-a: rgba(43, 160, 230, 0.16);
  --astra-glow-b: rgba(76, 75, 205, 0.11);
  --astra-sidebar-top: #0a1a2c;
  --astra-sidebar-bottom: #06111f;
  --astra-shadow: rgba(0, 4, 12, 0.62);
  --astra-highlight: rgba(203, 245, 255, 0.07);
  --astra-dock-bg: rgba(8, 22, 38, 0.52);
  --astra-vignette: rgba(0, 3, 12, 0.21);
  --astra-ring: rgba(99, 224, 255, 0.19);
  --astra-ring-soft: rgba(99, 224, 255, 0.08);
  --astra-ring-bright: rgba(140, 240, 255, 0.55);
  --astra-mark-core: #061423;
  --astra-mark-glow: rgba(80, 225, 255, 0.38);
}

html[data-platform='darwin'] body[data-dsh-astra-skin]:not([data-ds-dark-theme]),
body[data-dsh-astra-skin]:not([data-ds-dark-theme]) {
  background-color: #eef5fb;
  background-image:
    radial-gradient(ellipse 85% 58% at 88% -8%, var(--astra-glow-a), transparent 64%),
    radial-gradient(ellipse 70% 62% at 4% 108%, var(--astra-glow-b), transparent 64%),
    linear-gradient(var(--astra-grid-major) 1px, transparent 1px),
    linear-gradient(90deg, var(--astra-grid-major) 1px, transparent 1px),
    linear-gradient(var(--astra-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--astra-grid) 1px, transparent 1px);
  background-size: auto, auto, 220px 220px, 220px 220px, 44px 44px, 44px 44px;
  background-attachment: fixed;
  background-position: center, center, center, center, center, center;
}

body[data-ds-dark-theme][data-dsh-astra-skin] {
  background-color: #050b15;
  background-image:
    radial-gradient(ellipse 85% 58% at 88% -8%, var(--astra-glow-a), transparent 64%),
    radial-gradient(ellipse 70% 62% at 4% 108%, var(--astra-glow-b), transparent 64%),
    linear-gradient(var(--astra-grid-major) 1px, transparent 1px),
    linear-gradient(90deg, var(--astra-grid-major) 1px, transparent 1px),
    linear-gradient(var(--astra-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--astra-grid) 1px, transparent 1px);
  background-size: auto, auto, 220px 220px, 220px 220px, 44px 44px, 44px 44px;
  background-attachment: fixed;
  background-position: center;
}

body[data-ds-dark-theme][data-dsh-astra-skin]::before {
  content: '';
  position: fixed;
  inset: -4%;
  z-index: -1;
  pointer-events: none;
  background: var(--astra-nebula, none) center / 100% 100% no-repeat;
  opacity: .72;
}

body[data-dsh-astra-skin] ::selection {
  background: color-mix(in srgb, var(--astra-accent) 32%, transparent);
  color: var(--dsw-alias-label-primary);
}

/* Let the atmosphere sit behind the conversation instead of hiding under an
   opaque stock canvas. These are the layout classes of the 0.3 shell; the
   semantic tokens above keep working even if a later shell renames them. */
body[data-dsh-astra-skin] .PIRFFq_frame {
  background: transparent !important;
}

body[data-dsh-astra-skin] .PIRFFq_centerCol {
  background: transparent !important;
  border-left-color: transparent !important;
}

body[data-dsh-astra-skin] .PIRFFq_rightbarCol {
  background: transparent !important;
}

body[data-dsh-astra-skin] .PIRFFq_sidebarCol {
  background:
    linear-gradient(transparent, var(--astra-accent-bright), transparent) right var(--astra-sweep) / 2px 23% no-repeat,
    radial-gradient(ellipse at 0 50%, var(--astra-glow-a), transparent 72%) left var(--astra-sweep) / 100% 40% no-repeat,
    linear-gradient(180deg, var(--astra-sidebar-top), var(--astra-sidebar-bottom)) !important;
  border-right: 1px solid var(--astra-line-strong) !important;
  box-shadow: 1px 0 30px rgba(0, 42, 64, 0.08);
}

body[data-dsh-astra-skin] .PIRFFq_frame[data-sidebar-collapsed] .PIRFFq_sidebarCol {
  border-right-color: transparent !important;
  box-shadow: none;
}

body[data-dsh-astra-skin] .kB3qhq_root {
  background: transparent !important;
}

body[data-dsh-astra-skin] .kiGsTW_root {
  /* Collapse the illustrations as soon as the text column needs the space. */
  --atlas-width: clamp(0px, 50% - 468px, 400px);
  ${atlas(false, .24)}
  background:
    var(--astra-planet) left 14px top 32% / var(--atlas-width) auto no-repeat,
    var(--astra-route) right 14px bottom 11% / var(--atlas-width) auto no-repeat !important;
}

body[data-dsh-astra-skin][data-ds-dark-theme] .kiGsTW_root {
  ${atlas(false, .9)}
}

/* Sidebar instrumentation. */
body[data-dsh-astra-skin] .kB3qhq_newSession {
  border-color: var(--astra-line-strong) !important;
  box-shadow: inset 0 1px 0 var(--astra-highlight), 0 0 22px -12px var(--astra-accent);
}

body[data-dsh-astra-skin] .kB3qhq_newSession:hover {
  box-shadow: inset 0 1px 0 var(--astra-highlight), 0 0 26px -10px var(--astra-accent);
}

body[data-dsh-astra-skin] .kiGsTW_header {
  border-bottom-color: var(--astra-line);
  background:
    linear-gradient(90deg, transparent, var(--astra-accent), transparent) 76% bottom / 22% 1px no-repeat,
    repeating-linear-gradient(110deg, var(--astra-line-strong) 0 2px, transparent 2px 6px) 80% bottom / 48px 4px no-repeat,
    linear-gradient(180deg, var(--dsw-alias-bg-base), transparent);
}

/* The composer becomes the brightest instrument on the deck: a crisp cyan
   outline with a slow comet of light lapping the rim and a soft local halo.
   Two HUD brackets hug the rounded corners instead of stopping short of the
   arc; ::after is skipped in the no-workspace state where the shell paints
   its own dashed outline through that pseudo element. */
body[data-dsh-astra-skin] .JZLxKW_card {
  --astra-composer-angle: 0deg;
  border: 1px solid transparent;
  background-image:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--dsw-specific-input-major) 94%, var(--astra-accent-bright)),
      var(--dsw-specific-input-major)
    ),
    conic-gradient(
      from var(--astra-composer-angle),
      var(--astra-line-strong) 0deg 46deg,
      color-mix(in srgb, var(--astra-accent-bright) 28%, transparent) 62deg,
      var(--astra-accent-bright) 76deg,
      color-mix(in srgb, var(--astra-accent-bright) 28%, transparent) 90deg,
      var(--astra-line-strong) 106deg 212deg,
      color-mix(in srgb, var(--astra-accent) 65%, #9689ff) 256deg,
      var(--astra-line-strong) 278deg 360deg
    );
  background-origin: border-box;
  background-clip: padding-box, border-box;
  box-shadow:
    inset 0 1px 0 var(--astra-highlight),
    0 18px 55px -26px var(--astra-shadow),
    0 0 32px -16px var(--astra-accent);
  animation: astra-composer-flow 7.2s linear infinite;
  transition: box-shadow 240ms ease;
}

body[data-dsh-astra-skin] .JZLxKW_card:focus-within {
  box-shadow: inset 0 1px var(--astra-highlight), inset 0 -12px 32px -22px var(--astra-glow-a),
    0 12px 38px -14px var(--astra-shadow), 0 0 24px var(--astra-glow-a);
}

body[data-dsh-astra-skin] .JZLxKW_card::before,
body[data-dsh-astra-skin] .JZLxKW_card:not(.JZLxKW_cardWorkspaceTrigger)::after {
  content: '';
  position: absolute;
  width: 42px;
  height: 42px;
  z-index: 2;
  box-sizing: border-box;
  pointer-events: none;
  border: 0 solid var(--astra-accent-bright);
  opacity: 0.8;
  mask-image: radial-gradient(circle at var(--corner), black 18px, transparent 42px);
}

body[data-dsh-astra-skin] .JZLxKW_card::before {
  --corner: top left;
  top: -1px;
  left: -1px;
  border-top-width: 1.5px;
  border-left-width: 1.5px;
  border-top-left-radius: inherit;
}

body[data-dsh-astra-skin] .JZLxKW_card:not(.JZLxKW_cardWorkspaceTrigger)::after {
  --corner: bottom right;
  right: -1px;
  bottom: -1px;
  border-right-width: 1.5px;
  border-bottom-width: 1.5px;
  border-bottom-right-radius: inherit;
}

body[data-dsh-astra-skin] .JZLxKW_primary {
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--astra-accent-bright) 45%, transparent),
    0 0 18px -4px var(--astra-accent);
}

body[data-dsh-astra-skin] [data-message-bubble] {
  border-radius: 4px 16px 4px 16px;
  box-shadow:
    inset 0 0 0 1px var(--astra-line),
    0 10px 26px -20px var(--astra-accent);
}

/* Hero phase: an orbital scan behind the star-chart emblem. The host gives
   the hero root its own stacking context, so the negative layer paints above
   the page atmosphere and below all interactive content. */
body[data-dsh-astra-skin] .kiGsTW_root[data-phase='hero']::before {
  content: '';
  position: absolute;
  z-index: -1;
  left: 50%;
  top: 43%;
  width: min(88vw, 860px);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  pointer-events: none;
  background:
    radial-gradient(circle, transparent 0 33.8%, var(--astra-ring) 33.85% 34%, transparent 34.08% 47.8%, var(--astra-ring-soft) 47.85% 48%, transparent 48.08% 63.8%, var(--astra-ring-soft) 63.85% 64%, transparent 64.08%);
  opacity: 0.82;
}

/* One bright, short arc rides the middle orbit. The mask keeps the conic
   gradient on the ring instead of letting it paint a wedge through the hero. */
body[data-dsh-astra-skin] .kiGsTW_root[data-phase='hero']::after {
  content: '';
  position: absolute;
  z-index: -1;
  left: 50%;
  top: 43%;
  width: min(88vw, 860px);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  pointer-events: none;
  background: repeating-conic-gradient(var(--astra-ring-bright) 0deg .22deg, transparent .22deg 3deg), conic-gradient(
    from 208deg,
    transparent 0 12%,
    color-mix(in srgb, var(--astra-ring-bright) 30%, transparent) 12.7% 14%,
    var(--astra-ring-bright) 15% 20%,
    transparent 21% 100%
  );
  -webkit-mask-image: radial-gradient(circle, transparent 0 47.75%, #000 47.85% 48%, transparent 48.1%);
  mask-image: radial-gradient(circle, transparent 0 47.75%, #000 47.85% 48%, transparent 48.1% 62.6%, #000 62.7% 63.6%, transparent 63.7%);
  opacity: 0.8;
}

/* Decorations contributed by this plugin. */
.astra-vignette {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 56%, var(--astra-vignette) 100%);
}

/* Tile by a complete period so the two depths never jump at a loop boundary. */
.astra-stardust {
  position: absolute;
  inset: 0;
  overflow: hidden;
  mask-image: linear-gradient(transparent, #000 15%, #000 65%, transparent calc(100% - 144px));
}
.astra-stardust::before, .astra-stardust::after {
  content: '';
  position: absolute;
  inset: 0 -647px -503px 0;
  background: ${stars} 0 0 / 647px 503px;
  opacity: .68;
}
.astra-stardust::after {
  inset: -320px 0 0 -412px;
  background-size: 412px 320px;
  opacity: .34;
}
.astra-vignette[data-signal='working'] { --signal: #5bddff; }
.astra-vignette[data-signal='waiting'] { --signal: #ffb960; }
.astra-vignette[data-signal='done'] { --signal: #66ffc1; }
.astra-vignette::after {
  content: '';
  position: absolute;
  inset: 0;
  color: var(--signal, var(--astra-accent));
  background: radial-gradient(ellipse 45% 15% at 55% 106%, currentColor, transparent 95%);
  opacity: .12;
  transition: color .6s ease;
}
.astra-comet {
  position: absolute;
  left: 90%;
  top: 12%;
  width: min(12vw, 176px);
  height: 1px;
  transform-origin: left center;
  opacity: 0;
  background: linear-gradient(90deg, white, #86ddff 9%, #7f8fff66 42%, transparent);
}
.astra-comet::before {
  content: '';
  position: absolute;
  inset: -1px auto auto -1px;
  width: 4px;
  height: 3px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 0 6px 1px #8ff5ff, 0 0 18px 4px #529aff;
}
body[data-dsh-astra-skin]:not([data-ds-dark-theme]) .astra-stardust { filter: brightness(.58); }

@media (prefers-reduced-motion: no-preference) {
  body[data-dsh-astra-skin] .kiGsTW_root { ${atlas(true, .24)} }
  body[data-dsh-astra-skin][data-ds-dark-theme] .kiGsTW_root { ${atlas(true, .9)} }
  .astra-stardust::before { animation: astra-near 74s linear infinite; }
  .astra-stardust::after { animation: astra-far 116s linear infinite; }
  .astra-comet { animation: astra-pass 16s 2.8s linear infinite; }
  .astra-comet:nth-child(2) { left: 43%; top: 21%; width: 86px; animation: astra-pass 11s 7s linear infinite; }
  .astra-comet:nth-child(3) { left: 39%; top: 45%; width: 125px; animation: astra-pass 19s 10s linear infinite; }
  .astra-comet:nth-child(4) { left: 92%; top: 35%; width: 74px; animation: astra-pass 13s 14s linear infinite; }
  body[data-ds-dark-theme][data-dsh-astra-skin]::before { animation: astra-drift 38s ease-in-out alternate infinite; }
  .astra-vignette[data-signal='working']::after { animation: astra-engine 4s ease-in-out infinite; }
  .astra-vignette[data-signal='waiting']::after { animation: astra-engine 2s ease-in-out infinite; }
  .astra-vignette[data-signal='done']::after { animation: astra-engine 2.4s ease-out; }
  body[data-dsh-astra-skin] .PIRFFq_sidebarCol { animation: astra-sidebar 9s ease-in-out infinite alternate; }
  body[data-dsh-astra-skin] .kiGsTW_header { animation: astra-heading 13s ease-in-out infinite alternate; }
  body[data-dsh-astra-skin] .kiGsTW_root[data-phase='hero']::after {
    animation: astra-scope 46s linear infinite;
  }
  body[data-dsh-astra-skin] .astra-badge__star { animation: astra-orbit 9s linear infinite; }
  .astra-carrier__light { animation: astra-beacon 2.4s ease-in-out infinite; }
  .astra-carrier__light:nth-of-type(even) { animation-delay: -1.2s; }
  .astra-carrier__engine { animation: astra-beacon 1.2s ease-in-out infinite; }
}
@keyframes astra-drift {
  from { transform: translate(-2%, 2%); opacity: .58; }
  to { transform: translate(2%, -2%); opacity: .82; }
}
@keyframes astra-engine { 0%,100% { opacity: .12; } 45% { opacity: .38; } }
@keyframes astra-pass {
  0% { opacity: 0; transform: rotate(-26deg) translateX(8vw) scaleX(.1); }
  2% { opacity: .88; }
  6% { opacity: .46; transform: rotate(-26deg) translateX(-18vw) scaleX(1); }
  10%,100% { opacity: 0; transform: rotate(-26deg) translateX(-35vw) scaleX(.25); }
}
@keyframes astra-sidebar { to { --astra-sweep: 100%; } }
@keyframes astra-near {
  0%,100% { opacity: .64; }
  25%,75% { opacity: .92; }
  50% { opacity: .5; }
  to { transform: translate(-647px,-503px); }
}
@keyframes astra-far { to { transform: translate(412px,320px); } }
@keyframes astra-heading {
  from { background-position: 4% bottom, 8% bottom, center; }
  to { background-position: 96% bottom, 92% bottom, center; }
}
@keyframes astra-scope { to { transform: translate(-50%, -50%) rotate(360deg); } }
@keyframes astra-beacon { 0%,100% { opacity: .32; } 50% { opacity: 1; } }

/* Astra-7, the holographic navigator who lives in the corner. */
.astra-bot {
  --astra-bot-state: var(--astra-accent-bright);
  --astra-flight-height: clamp(110px, 22vh, 210px);
  position: fixed;
  right: max(10px, env(safe-area-inset-right));
  bottom: max(10px, env(safe-area-inset-bottom));
  z-index: 4;
  width: clamp(66px, 5.6vw, 86px);
  aspect-ratio: 110 / 128;
  transition: right 1.7s cubic-bezier(0.2, 0.75, 0.2, 1), bottom 1.7s cubic-bezier(0.2, 0.75, 0.2, 1);
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
  font-family: var(--dsw-font-family);
  line-height: 1.35;
  color: var(--dsw-alias-label-primary);
}

.astra-bot[data-typing='true'] { transition-duration: 0.55s; }
.astra-bot[data-bored]:not([data-bored='false']) { transition-duration: 0.8s; }

.astra-bot[data-state='waiting'] { --astra-bot-state: var(--dsw-alias-state-warn-secondary); }
.astra-bot[data-state='done'] { --astra-bot-state: var(--dsw-alias-state-success-secondary); }

.astra-bot__button {
  display: block;
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 22px;
  background: transparent;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  pointer-events: auto;
  color: inherit;
  font: inherit;
  -webkit-tap-highlight-color: transparent;
}

.astra-bot__button:focus-visible {
  outline: 2px solid var(--astra-accent-bright);
  outline-offset: 4px;
}

.astra-bot__svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  transform: translateY(0) scale(1);
  transition: transform 240ms var(--ds-ease-in-out);
  filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a));
}

.astra-bot__button:hover .astra-bot__svg,
.astra-bot__button:focus-visible .astra-bot__svg,
.astra-bot[data-open='true'] .astra-bot__svg {
  transform: translateY(-5px) scale(1.05);
}

.astra-bot__button:active .astra-bot__svg {
  transform: translateY(-1px) scale(0.96);
}

.astra-bot__aura {
  fill: var(--astra-bot-state);
  opacity: .23;
  filter: blur(7px);
}
.astra-bot[data-crew='true'] :is(.astra-bot__aura,.astra-bot__pad) { visibility: hidden; }

.astra-bot__pad {
  fill: none;
  stroke: var(--astra-bot-state);
  stroke-width: 1;
  stroke-linecap: round;
  stroke-dasharray: 1 6;
  opacity: .48;
  animation: astra-bot-dash 3.6s linear infinite;
}

.astra-bot__pad--inner {
  stroke-dasharray: none;
  opacity: .24;
}

.astra-bot__beam {
  opacity: 0.52;
  animation: astra-bot-beam 2.6s ease-in-out infinite;
}

.astra-bot__orbit {
  transform-box: view-box;
  transform-origin: 55px 59px;
  animation: astra-bot-orbit 10s linear infinite;
}

.astra-bot__orbit ellipse {
  fill: none;
  stroke: var(--astra-bot-state);
  stroke-width: 1;
  stroke-linecap: round;
  stroke-dasharray: 2 9;
  opacity: 0.28;
}

.astra-bot__orbit circle {
  fill: var(--astra-bot-state);
  filter: drop-shadow(0 0 4px var(--astra-bot-state));
}

.astra-bot__rig {
  transform-box: fill-box;
  transform-origin: center;
  animation: astra-bot-float 3.8s ease-in-out infinite;
}

.astra-bot__antenna-line {
  fill: none;
  stroke: color-mix(in srgb, var(--astra-bot-state) 60%, var(--dsw-alias-label-tertiary));
  stroke-width: 1.5;
  stroke-linecap: round;
}

.astra-bot__antenna-diamond {
  fill: var(--astra-bot-state);
  filter: drop-shadow(0 0 4px var(--astra-bot-state));
  animation: astra-bot-glint 3.2s ease-in-out infinite;
}

.astra-bot__ear,
.astra-bot__arm {
  stroke: color-mix(in srgb, var(--astra-bot-state) 30%, transparent);
  stroke-width: 0.9;
}

.astra-bot__arm {
  transform-box: fill-box;
  transform-origin: 50% 12%;
}

.astra-bot__arm--left { animation: astra-bot-arm-left 3.4s ease-in-out infinite; }
.astra-bot__arm--right { animation: astra-bot-arm-right 3.4s ease-in-out infinite; }

.astra-bot__ear-line {
  fill: none;
  stroke: var(--astra-bot-state);
  stroke-width: 1.5;
  stroke-linecap: round;
  opacity: 0.58;
}

.astra-bot__shell,
.astra-bot__body {
  stroke: color-mix(in srgb, var(--astra-bot-state) 32%, transparent);
  stroke-width: 0.9;
}

.astra-bot__shell-rim {
  fill: none;
  stroke: rgba(196, 243, 255, 0.42);
  stroke-width: 0.85;
  stroke-linecap: round;
}

.astra-bot__collar {
  fill: #071725;
  stroke: color-mix(in srgb, var(--astra-bot-state) 25%, transparent);
  stroke-width: 0.8;
}

.astra-bot__chest-plate {
  stroke: color-mix(in srgb, var(--astra-bot-state) 30%, transparent);
  stroke-width: 0.6;
}

.astra-bot__visor {
  stroke: color-mix(in srgb, var(--astra-bot-state) 48%, transparent);
  stroke-width: 0.9;
}

.astra-bot__visor-shine {
  fill: none;
  stroke: rgba(187, 241, 255, 0.32);
  stroke-width: 0.8;
  stroke-linecap: round;
}

.astra-bot__glass-sheen {
  fill: #c8f6ff;
  opacity: 0.055;
}

.astra-bot__visor-grid {
  fill: none;
  stroke: var(--astra-bot-state);
  stroke-width: 0.55;
  opacity: 0.11;
}

.astra-bot__face-glow {
  opacity: .62;
}

.astra-bot__head {
  transform: translate(calc(var(--astra-look-x, 0) * 1px), calc(var(--astra-look-y, 0) * 0.6px));
  transform-origin: 55px 70px;
  transition: transform 240ms var(--ds-ease-in-out);
}

.astra-bot__eyeball {
  transform: translate(calc(var(--astra-look-x, 0) * 2px), calc(var(--astra-look-y, 0) * 1.4px));
  transition: transform 220ms ease-out;
}

.astra-bot[data-typing='true'] .astra-bot__head {
  transform: translate(calc(var(--astra-look-x, 0) * 1.7px), calc(var(--astra-look-y, 0) * 1px))
    rotate(calc(var(--astra-look-x, 0) * 2.5deg));
}

.astra-bot[data-typing='true'] .astra-bot__eyeball {
  transform: translate(calc(var(--astra-look-x, 0) * 3.2px), calc(var(--astra-look-y, 0) * 2.2px));
}

.astra-bot__eye {
  fill: var(--astra-bot-state);
  filter: drop-shadow(0 0 3px var(--astra-bot-state));
  transform-box: fill-box;
  transform-origin: center;
  animation: astra-bot-blink 4.6s ease-in-out infinite;
}

.astra-bot__eye-spark {
  fill: #f3fcff;
  opacity: 0.94;
}

.astra-bot__eye-arcs,
.astra-bot__heart-eyes {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
}

.astra-bot__eye-arcs path {
  fill: none;
  stroke: var(--astra-bot-state);
  stroke-width: 2.5;
  stroke-linecap: round;
  filter: drop-shadow(0 0 3px var(--astra-bot-state));
}

.astra-bot__heart-eyes {
  fill: var(--astra-bot-state);
  filter: drop-shadow(0 0 4px var(--astra-bot-state));
}

.astra-bot__cheeks ellipse {
  fill: #ffb36f;
  opacity: 0.22;
  transition: opacity 220ms ease;
}

.astra-bot:hover .astra-bot__cheeks ellipse,
.astra-bot[data-open='true'] .astra-bot__cheeks ellipse,
.astra-bot[data-action='wave'] .astra-bot__cheeks ellipse,
.astra-bot[data-action='bounce'] .astra-bot__cheeks ellipse {
  opacity: 0.46;
}

.astra-bot__mouth {
  fill: none;
  stroke: color-mix(in srgb, var(--astra-bot-state) 58%, transparent);
  stroke-width: 1.5;
  stroke-linecap: round;
}

.astra-bot__done-mark {
  fill: none;
  stroke: var(--astra-bot-state);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  transform: scale(0.7);
}

.astra-bot__scan {
  fill: var(--astra-bot-state);
  opacity: 0;
}

.astra-bot__chest-ring {
  fill: none;
  stroke: var(--astra-bot-state);
  stroke-width: 1.2;
  opacity: 0.66;
  stroke-dasharray: 2 3;
}

.astra-bot__chest-core {
  fill: var(--astra-bot-state);
  filter: drop-shadow(0 0 4px var(--astra-bot-state));
  animation: astra-bot-core 2.8s ease-in-out infinite;
}

.astra-bot__chest-detail {
  fill: none;
  stroke: color-mix(in srgb, var(--astra-bot-state) 50%, transparent);
  stroke-width: 1.2;
  stroke-linecap: round;
}

/* The rear shell only appears mid-spin, when the card is edge-on and turns
   away. It hides the face and gives the turn-around an actual back side. */
.astra-bot__back { opacity: 0; }

.astra-bot__back-shell,
.astra-bot__back-body {
  stroke: color-mix(in srgb, var(--astra-bot-state) 32%, transparent);
  stroke-width: 0.9;
}

.astra-bot__back-ridge,
.astra-bot__back-vent,
.astra-bot__back-badge,
.astra-bot__back-panel {
  fill: none;
  stroke: color-mix(in srgb, var(--astra-bot-state) 38%, transparent);
  stroke-width: 0.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.astra-bot__back-rim {
  fill: none;
  stroke: rgba(196, 243, 255, 0.3);
  stroke-width: 0.85;
  stroke-linecap: round;
}

.astra-bot__back-badge { stroke-width: 0.9; }

.astra-bot__back-bolt {
  fill: color-mix(in srgb, var(--astra-bot-state) 48%, transparent);
}

.astra-bot__back-led {
  fill: var(--astra-bot-state);
  filter: drop-shadow(0 0 4px var(--astra-bot-state));
  opacity: 0.85;
}

.astra-bot__antenna-ember {
  fill: #ffc27a;
  filter: drop-shadow(0 0 3px #ffc27a);
  opacity: 0.9;
}

.astra-bot__sparkles path {
  fill: var(--astra-bot-state);
  opacity: 0.6;
  transform-box: fill-box;
  transform-origin: center;
  animation: astra-bot-twinkle 3.6s ease-in-out infinite;
}

.astra-bot__sparkles path:nth-child(2) { animation-delay: -2.3s; }

.astra-bot__attention {
  opacity: 0;
}

.astra-bot__attention-disc { fill: var(--astra-bot-state); }

.astra-bot__attention-bang {
  fill: none;
  stroke: #061725;
  stroke-width: 1.8;
  stroke-linecap: round;
}

.astra-bot__attention-dot { fill: #061725; }

.astra-bot[data-state='working'] .astra-bot__orbit { animation-duration: 2.6s; }
.astra-bot[data-state='working'] .astra-bot__rig { animation-duration: 2.3s; }
.astra-bot[data-state='working'] .astra-bot__antenna-diamond { animation-duration: 1.1s; }
.astra-bot[data-state='working'] .astra-bot__arm--left { animation-duration: 1.9s; }
.astra-bot[data-state='working'] .astra-bot__arm--right { animation-duration: 1.9s; }

.astra-bot[data-state='working'] .astra-bot__scan {
  opacity: 0.26;
  animation: astra-bot-scan 1.5s linear infinite;
}

.astra-bot[data-state='working'] .astra-bot__sparkles path { animation-duration: 1.8s; }

.astra-bot[data-state='waiting'] .astra-bot__orbit { animation-duration: 6s; }
.astra-bot[data-state='waiting'] .astra-bot__rig { animation-duration: 4.8s; }
.astra-bot[data-state='waiting'] .astra-bot__attention { opacity: 1; animation: astra-bot-attention 1.4s ease-in-out infinite; }
.astra-bot[data-state='waiting'] .astra-bot__eye { animation: none; }

.astra-bot[data-state='done'] .astra-bot__rig { animation-duration: 2.6s; }
.astra-bot[data-state='done'] .astra-bot__eyes { opacity: 0; }
.astra-bot[data-state='done'] .astra-bot__mouth { opacity: 0; }

.astra-bot[data-state='done'] .astra-bot__done-mark {
  opacity: 1;
  transform: scale(1);
  transition: opacity 180ms ease, transform 300ms cubic-bezier(0.2, 0.9, 0.2, 1.2);
}

.astra-bot[data-action='wave'] .astra-bot__rig { animation: astra-bot-wave 1.2s ease-in-out both; }
.astra-bot[data-action='peek'] .astra-bot__rig { animation: astra-bot-peek 1.25s ease-in-out both; }
.astra-bot[data-action='bounce'] .astra-bot__rig { animation: astra-bot-bounce 1.1s ease-in-out both; }
.astra-bot[data-action='spin'] .astra-bot__rig { animation: none; }
.astra-bot[data-action='spin'] .astra-bot__svg {
  animation: astra-bot-spin 1.05s linear both;
  transform-origin: 50% 50%;
  will-change: transform, filter;
}
.astra-bot[data-action='spin'] .astra-bot__back {
  animation: astra-bot-back-face 1.05s linear both;
}
.astra-bot[data-action='escape'] .astra-bot__rig {
  animation: astra-bot-escape 2s cubic-bezier(0.25, 0.6, 0.3, 1) both;
}
.astra-bot[data-action='escape'] .astra-bot__barrier {
  animation: astra-bot-escape-field 2s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.astra-bot[data-action='wave'] .astra-bot__arm--right { animation: astra-bot-wave-arm 1.2s ease-in-out both; }
.astra-bot[data-action='wink'] .astra-bot__rig { animation: astra-bot-wink 1s ease-in-out both; }
.astra-bot[data-action='wink'] .astra-bot__eye:nth-child(2) { animation: astra-bot-wink-eye 0.9s ease-in-out both; }
.astra-bot[data-action='stretch'] .astra-bot__rig { animation: astra-bot-stretch 1.3s ease-in-out both; }
.astra-bot[data-action='dance'] .astra-bot__rig { animation: astra-bot-dance 1.8s ease-in-out both; }
.astra-bot[data-action='dance'] .astra-bot__arm--left { animation-duration: 0.55s; }
.astra-bot[data-action='dance'] .astra-bot__arm--right { animation-duration: 0.55s; }
.astra-bot[data-action='scan'] .astra-bot__rig { animation: astra-bot-scan-hover 1.4s ease-in-out both; }
.astra-bot[data-action='scan'] .astra-bot__scan { opacity: 0.3; animation: astra-bot-scan 0.6s linear infinite; }
.astra-bot[data-action='scan'] .astra-bot__orbit { animation-duration: 1.1s; }
.astra-bot[data-action='power'] .astra-bot__rig { animation: astra-bot-charge 1.5s ease-in-out both; }
.astra-bot[data-action='power'] .astra-bot__orbit { animation-duration: 1.3s; }
.astra-bot[data-action='power'] .astra-bot__sparkles path { animation-duration: 1.15s; }
.astra-bot[data-action='warp'] { animation: astra-bot-warp 1.2s ease-in-out both; }
.astra-bot[data-action='orbit'] .astra-bot__orbit { animation: astra-bot-ring-burst 1.3s ease-in-out both; }
.astra-bot[data-action='glance'] .astra-bot__eyeball { animation: astra-bot-glance 1.3s ease-in-out both; }
.astra-bot[data-action='glance'] .astra-bot__head { animation: astra-bot-glance-head 1.3s ease-in-out both; }
.astra-bot[data-action='flip'] .astra-bot__rig { animation: astra-bot-flip 1.1s ease-in-out both; }
.astra-bot[data-action='cheer'] .astra-bot__rig { animation: astra-bot-cheer 1.3s ease-in-out both; }
.astra-bot[data-action='cheer'] .astra-bot__arm--left { animation: astra-bot-cheer-left 1.3s ease-in-out both; }
.astra-bot[data-action='cheer'] .astra-bot__arm--right { animation: astra-bot-cheer-right 1.3s ease-in-out both; }
.astra-bot[data-action='curious'] .astra-bot__rig { animation: astra-bot-curious-rig 1.5s ease-in-out both; }
.astra-bot[data-action='curious'] .astra-bot__head { animation: astra-bot-curious-head 1.5s cubic-bezier(0.3, 0.8, 0.3, 1) both; }
.astra-bot[data-action='curious'] .astra-bot__eye:nth-child(1) { animation: astra-bot-curious-eye 1.5s ease-in-out both; }
.astra-bot[data-action='curious'] .astra-bot__eye:nth-child(2) { animation: astra-bot-curious-eye-wide 1.5s ease-in-out both; }
.astra-bot[data-action='curious'] .astra-bot__antenna { transform-origin: 55px 21px; animation: astra-bot-curious-antenna 1.5s ease-in-out both; }
.astra-bot[data-action='telescope'] .astra-bot__head { animation: astra-bot-telescope-head 1.8s cubic-bezier(0.3, 0.8, 0.3, 1) both; }
.astra-bot[data-action='telescope'] .astra-bot__antenna { transform-origin: 55px 21px; animation: astra-bot-telescope-antenna 1.8s ease-in-out both; }
.astra-bot[data-action='telescope'] .astra-bot__eyeball { animation: astra-bot-telescope-eyes 1.8s ease-in-out both; }
.astra-bot[data-action='telescope'] .astra-bot__eye { animation: astra-bot-telescope-wide 1.8s ease-in-out both; }
.astra-bot[data-action='love'] .astra-bot__rig { animation: astra-bot-love-rig 1.6s ease-in-out both; }
.astra-bot[data-action='love'] .astra-bot__head { animation: astra-bot-love-head 1.6s ease-in-out both; }
.astra-bot[data-action='love'] .astra-bot__eyeball { opacity: 0; }
.astra-bot[data-action='love'] .astra-bot__heart-eyes { opacity: 1; animation: astra-bot-heart-eyes 1.6s cubic-bezier(0.2, 0.9, 0.2, 1.1) both; }
.astra-bot[data-action='love'] .astra-bot__cheeks ellipse { opacity: 0.62; }
.astra-bot[data-action='love'] .astra-bot__sparkles path { animation-duration: 1.2s; opacity: 1; }
.astra-bot[data-action='love'] .astra-bot__antenna-ember { opacity: 1; filter: drop-shadow(0 0 5px #ffc27a); }
.astra-bot[data-action='giggle'] .astra-bot__rig { animation: astra-bot-giggle-rig 1.4s ease-in-out both; }
.astra-bot[data-action='giggle'] .astra-bot__eyeball { opacity: 0; }
.astra-bot[data-action='giggle'] .astra-bot__eye-arcs { opacity: 1; animation: astra-bot-giggle-arcs 1.4s ease-in-out both; }
.astra-bot[data-action='giggle'] .astra-bot__mouth { transform-box: fill-box; transform-origin: center; animation: astra-bot-giggle-mouth 1.4s ease-in-out both; }
.astra-bot[data-action='giggle'] .astra-bot__cheeks ellipse { opacity: 0.68; }
.astra-bot[data-action='giggle'] .astra-bot__sparkles path { animation-duration: 0.9s; }
.astra-bot[data-action='waddle'] .astra-bot__rig { animation: astra-bot-waddle 1.8s ease-in-out both; }
.astra-bot[data-action='waddle'] .astra-bot__head { animation: astra-bot-waddle-head 1.8s ease-in-out both; }
.astra-bot[data-action='waddle'] .astra-bot__arm--left { animation-duration: 0.8s; }
.astra-bot[data-action='waddle'] .astra-bot__arm--right { animation-duration: 0.8s; }
.astra-bot[data-action='stargaze'] .astra-bot__rig { animation: astra-bot-stargaze-rig 2.2s ease-in-out both; }
.astra-bot[data-action='stargaze'] .astra-bot__head { animation: astra-bot-stargaze-head 2.2s ease-in-out both; }
.astra-bot[data-action='stargaze'] .astra-bot__eyeball { animation: astra-bot-stargaze-eyes 2.2s ease-in-out both; }
.astra-bot[data-action='stargaze'] .astra-bot__eye { animation: astra-bot-stargaze-wide 2.2s ease-in-out both; }
.astra-bot[data-action='stargaze'] .astra-bot__sparkles path { animation-duration: 1.4s; opacity: 1; }
.astra-bot[data-action='stargaze'] .astra-bot__antenna-ember { opacity: 1; filter: drop-shadow(0 0 5px #ffc27a); }

.astra-bot[data-action='sleepy'] .astra-bot__rig { animation: astra-bot-sleepy-rig 2.6s ease-in-out both; }
.astra-bot[data-action='sleepy'] .astra-bot__head { animation: astra-bot-sleepy-head 2.6s ease-in-out both; }
.astra-bot[data-action='sleepy'] .astra-bot__eye { animation: astra-bot-sleepy-eye 2.6s ease-in-out both; }
.astra-bot[data-action='sleepy'] .astra-bot__eye-spark { opacity: 0.15; }
.astra-bot[data-action='sleepy'] .astra-bot__mouth {
  transform-box: fill-box;
  transform-origin: center;
  animation: astra-bot-sleepy-mouth 2.6s ease-in-out both;
}
.astra-bot[data-action='sleepy'] .astra-bot__cheeks ellipse { opacity: 0.55; }
.astra-bot[data-action='sleepy'] .astra-bot__antenna-ember { opacity: 0.45; }

.astra-bot[data-action='holo'] .astra-bot__svg { animation: astra-bot-holo 1.5s steps(1, end) both; }
.astra-bot[data-action='holo'] .astra-bot__scan { opacity: 0.26; animation: astra-bot-scan 0.7s linear infinite; }

/* Signal-glitch, ripple rings and click sparks. */
.astra-bot[data-action='glitch'] .astra-bot__svg {
  animation: astra-bot-glitch 1.05s steps(1, end) both;
}

.astra-bot__holo {
  position: absolute;
  left: 8%;
  right: 8%;
  top: 8%;
  bottom: 6%;
  z-index: 1;
  border-radius: 18px;
  pointer-events: none;
  opacity: 0;
  background: repeating-linear-gradient(
    0deg,
    color-mix(in srgb, var(--astra-accent-bright) 30%, transparent) 0 1px,
    transparent 1px 5px
  );
}

.astra-bot[data-action='holo'] .astra-bot__holo {
  animation: astra-bot-holo-lines 1.5s steps(1, end) both;
}

.astra-bot__barrier {
  position: absolute;
  left: 50%;
  top: 46%;
  width: 148px;
  height: 148px;
  margin: -74px 0 0 -74px;
  border: 1px dashed color-mix(in srgb, var(--astra-bot-state) 55%, transparent);
  border-radius: 50%;
  box-shadow:
    0 0 20px -8px var(--astra-bot-state),
    inset 0 0 18px -10px var(--astra-bot-state);
  opacity: 0;
  pointer-events: none;
  z-index: 1;
}

.astra-bot__ripple {
  position: absolute;
  left: 50%;
  top: 56%;
  width: 100%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: -1;
}

.astra-bot__ring {
  position: absolute;
  inset: 0;
  border: 1px solid color-mix(in srgb, var(--astra-accent-bright) 76%, transparent);
  border-radius: 50%;
  box-shadow: 0 0 12px color-mix(in srgb, var(--astra-accent-bright) 30%, transparent);
  opacity: 0;
}

.astra-bot[data-action='ripple'] .astra-bot__ring {
  animation: astra-bot-ripple 1.25s cubic-bezier(0.2, 0.7, 0.25, 1) both;
}

.astra-bot[data-action='ripple'] .astra-bot__ring:nth-child(2) { animation-delay: 0.14s; }
.astra-bot[data-action='ripple'] .astra-bot__ring:nth-child(3) { animation-delay: 0.28s; }

.astra-bot__burst {
  position: absolute;
  left: 50%;
  top: 46%;
  width: 0;
  height: 0;
  pointer-events: none;
}

.astra-bot__spark {
  position: absolute;
  left: 0;
  top: 0;
  width: var(--astra-spark-size, 7px);
  height: var(--astra-spark-size, 7px);
  background: var(--astra-accent-bright);
  clip-path: polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%);
  animation: astra-bot-spark 740ms cubic-bezier(0.16, 0.74, 0.3, 1) var(--astra-spark-delay, 0ms) both;
  filter: drop-shadow(0 0 4px var(--astra-accent-bright));
}

.astra-bot__signal-arc {
  fill: none;
  stroke: var(--astra-bot-state);
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-dasharray: 80;
  stroke-dashoffset: 80;
  opacity: 0;
}

.astra-bot[data-action='scan'] .astra-bot__signal-arc,
.astra-bot[data-action='telescope'] .astra-bot__signal-arc {
  animation: astra-bot-signal 1.05s ease-out both;
}

.astra-bot[data-action='scan'] .astra-bot__signal-arc:nth-child(2),
.astra-bot[data-action='telescope'] .astra-bot__signal-arc:nth-child(2) { animation-delay: 0.09s; }

.astra-bot[data-action='scan'] .astra-bot__signal-arc:nth-child(3),
.astra-bot[data-action='telescope'] .astra-bot__signal-arc:nth-child(3) { animation-delay: 0.18s; }

.astra-bot__emotes {
  position: absolute;
  left: 50%;
  top: 44%;
  width: 0;
  height: 0;
  pointer-events: none;
}

.astra-bot__emote-item {
  position: absolute;
  left: 0;
  top: 0;
  font-family: var(--ds-font-family-code);
  font-size: var(--astra-emote-size, 12px);
  line-height: 1;
  white-space: nowrap;
  user-select: none;
  text-shadow: 0 0 8px currentColor;
  animation: astra-bot-emote 1.25s cubic-bezier(0.18, 0.8, 0.3, 1) var(--astra-emote-delay, 0ms) both;
}

.astra-bot__emote-item--heart { color: #ffb36f; }
.astra-bot__emote-item--star { color: var(--astra-accent-bright); }
.astra-bot__emote-item--note { color: #9ff1ff; }
.astra-bot__emote-item--z {
  color: var(--astra-accent-bright);
  font-weight: 700;
  animation-duration: 1.6s;
}

.astra-bot[data-wake='true'] .astra-bot__svg {
  animation: astra-bot-wake 520ms steps(1, end) both;
}

.astra-bot::after {
  content: '';
  position: absolute;
  left: 12%;
  right: 12%;
  top: 22%;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, transparent, var(--astra-accent-bright), transparent);
  box-shadow: 0 0 10px var(--astra-accent-bright);
  opacity: 0;
  pointer-events: none;
}

.astra-bot[data-wake='true']::after {
  animation: astra-bot-wake-scan 520ms linear both;
}

.astra-bot[data-hop='true'] .astra-bot__rig {
  animation: astra-bot-hop 620ms cubic-bezier(0.3, 0.9, 0.2, 1) both;
}

.astra-bot::before {
  content: '';
  position: absolute;
  left: 12%;
  right: 12%;
  top: 30%;
  bottom: 4%;
  border: 0.8px solid color-mix(in srgb, var(--astra-bot-state) 62%, transparent);
  border-radius: 50%;
  opacity: 0;
  transform: scale(0.55);
  transform-origin: center;
  box-shadow:
    0 0 18px color-mix(in srgb, var(--astra-bot-state) 10%, transparent),
    inset 0 0 14px color-mix(in srgb, var(--astra-bot-state) 8%, transparent);
  pointer-events: none;
}

.astra-bot[data-launch='true']::before {
  animation: astra-bot-impulse 1.05s cubic-bezier(0.16, 0.76, 0.36, 1) both;
}

.astra-bot[data-launch='true'] .astra-bot__rig {
  animation: astra-bot-launch 1.9s cubic-bezier(0.22, 0.9, 0.25, 1) both;
}

.astra-bot[data-launch='true'] .astra-bot__orbit { animation-duration: 0.55s; }
.astra-bot[data-launch='true'] .astra-bot__beam { animation-duration: 0.36s; }

.astra-bot[data-launch='true'],
.astra-bot[data-action='fly'] {
  animation: astra-bot-takeoff 1.9s cubic-bezier(0.3, 0.05, 0.2, 1) both;
}

.astra-bot[data-action='fly'] {
  animation-duration: 2.3s;
}

.astra-bot[data-action='fly'] .astra-bot__orbit { animation-duration: 0.7s; }
.astra-bot[data-action='fly'] .astra-bot__beam { animation-duration: 0.42s; }

.astra-bot__warpfield {
  position: absolute;
  z-index: -1;
  left: 50%;
  top: 50%;
  width: min(400px, 76vw);
  aspect-ratio: 1.16;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.58) rotate(-5deg);
  transform-origin: center;
  background:
    radial-gradient(
      ellipse closest-side at center,
      transparent 0 31%,
      color-mix(in srgb, var(--astra-bot-state) 22%, transparent) 38%,
      transparent 47%
    ),
    radial-gradient(
      ellipse closest-side at center,
      transparent 0 55%,
      color-mix(in srgb, var(--astra-bot-state) 14%, transparent) 58% 60%,
      transparent 64%
    );
  -webkit-mask-image: radial-gradient(ellipse closest-side at center, transparent 0 28%, #000 40% 82%, transparent 93%);
  mask-image: radial-gradient(ellipse closest-side at center, transparent 0 28%, #000 40% 82%, transparent 93%);
  -webkit-backdrop-filter: blur(4px) saturate(128%) brightness(1.05);
  backdrop-filter: blur(4px) saturate(128%) brightness(1.05);
}

.astra-bot__warpfield::before,
.astra-bot__warpfield::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  pointer-events: none;
}

.astra-bot__warpfield::before {
  background: conic-gradient(
    from 22deg,
    transparent 0 15%,
    rgba(204, 249, 255, 0.62) 19% 21%,
    transparent 24% 66%,
    rgba(125, 232, 255, 0.36) 69% 73%,
    transparent 76% 100%
  );
  -webkit-mask-image: radial-gradient(ellipse closest-side at center, transparent 0 72%, #000 73% 75.5%, transparent 76.5%);
  mask-image: radial-gradient(ellipse closest-side at center, transparent 0 72%, #000 73% 75.5%, transparent 76.5%);
  opacity: 0.8;
}

.astra-bot__warpfield::after {
  background: conic-gradient(
    from 164deg,
    transparent 0 10%,
    rgba(255, 191, 125, 0.34) 13% 15%,
    transparent 18% 45%,
    rgba(165, 241, 255, 0.56) 49% 53%,
    transparent 56% 100%
  );
  -webkit-mask-image: radial-gradient(ellipse closest-side at center, transparent 0 53%, #000 54% 55.5%, transparent 56.3%);
  mask-image: radial-gradient(ellipse closest-side at center, transparent 0 53%, #000 54% 55.5%, transparent 56.3%);
  opacity: 0.75;
}

.astra-bot[data-launch='true'] .astra-bot__warpfield,
.astra-bot[data-action='fly'] .astra-bot__warpfield,
.astra-bot[data-travel='warp'] .astra-bot__warpfield {
  animation: astra-bot-warpfield 1.9s cubic-bezier(0.16, 0.76, 0.36, 1) both;
}

.astra-bot[data-action='fly'] .astra-bot__warpfield { animation-duration: 2.3s; }

.astra-bot__flames {
  opacity: 0;
  transition: opacity 120ms ease;
}

.astra-bot__flame {
  transform-box: fill-box;
  transform-origin: 50% 0%;
  filter: drop-shadow(0 0 5px var(--astra-bot-state));
}

.astra-bot[data-launch='true'] .astra-bot__flames,
.astra-bot[data-action='fly'] .astra-bot__flames {
  opacity: 1;
}

.astra-bot[data-launch='true'] .astra-bot__flames .astra-bot__flame,
.astra-bot[data-action='fly'] .astra-bot__flames .astra-bot__flame {
  animation: astra-bot-flame 240ms ease-in-out infinite alternate;
}

.astra-bot__flames .astra-bot__flame:nth-child(1) { animation-delay: -70ms; }
.astra-bot__flames .astra-bot__flame:nth-child(2) { animation-duration: 190ms; }
.astra-bot__flames .astra-bot__flame:nth-child(3) { animation-delay: -110ms; }

/* A far hop picks a travel style: afterburner, a rare empty-tank sputter,
   a wormhole, a little saucer, a blink or a warp jump. */
.astra-bot[data-travel='jet'] .astra-bot__flames,
.astra-bot[data-travel='sputter'] .astra-bot__flames { opacity: 1; }

.astra-bot[data-travel='jet'] .astra-bot__flames .astra-bot__flame {
  animation: astra-bot-flame 240ms ease-in-out infinite alternate;
}

.astra-bot[data-travel='sputter'] .astra-bot__flames .astra-bot__flame {
  animation: astra-bot-sputter 980ms steps(1, end) both;
}

.astra-bot[data-travel='sputter'] .astra-bot__attention {
  opacity: 1;
  animation: astra-bot-sputter-alert 980ms steps(1, end) both;
}

.astra-bot__wormhole {
  position: absolute;
  left: 50%;
  top: 45%;
  width: 156px;
  height: 156px;
  margin: -78px 0 0 -78px;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  background: conic-gradient(
    from 0deg,
    transparent 0 8%,
    color-mix(in srgb, var(--astra-accent-bright) 26%, transparent) 18%,
    var(--astra-accent-bright) 26%,
    color-mix(in srgb, #9b8bff 55%, transparent) 33%,
    transparent 42% 56%,
    color-mix(in srgb, var(--astra-accent-bright) 22%, transparent) 65%,
    #9b8bff 72%,
    transparent 80% 100%
  );
  -webkit-mask-image: radial-gradient(circle, transparent 0 28%, #000 34% 60%, transparent 68%);
  mask-image: radial-gradient(circle, transparent 0 28%, #000 34% 60%, transparent 68%);
  transform: scale(0.25) rotate(0deg);
}

.astra-bot[data-travel='wormhole'] .astra-bot__wormhole {
  animation: astra-bot-wormhole 1500ms cubic-bezier(0.3, 0.2, 0.2, 1) both;
}

.astra-bot[data-travel='wormhole'] .astra-bot__button {
  animation: astra-bot-wormhole-dive 1500ms cubic-bezier(0.3, 0.2, 0.2, 1) both;
}

.astra-bot__ship {
  position: absolute;
  left: 50%;
  top: 64%;
  width: 154px;
  height: 66px;
  margin-left: -77px;
  pointer-events: none;
  opacity: 0;
  transform-origin: 50% 62%;
}

.astra-bot__ship::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 28px;
  height: 26px;
  border: 1px solid color-mix(in srgb, var(--astra-accent-bright) 42%, transparent);
  border-radius: 50%;
  background: linear-gradient(180deg, color-mix(in srgb, var(--astra-accent-bright) 25%, #0b2238), #04101b 72%);
  box-shadow: 0 0 18px -5px var(--astra-accent-bright), inset 0 1px 0 rgba(240, 254, 255, 0.28);
}

.astra-bot__ship::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 2px;
  width: 64px;
  height: 38px;
  margin-left: -32px;
  border: 1px solid color-mix(in srgb, var(--astra-accent-bright) 42%, transparent);
  border-radius: 50% 50% 42% 42%;
  background: radial-gradient(ellipse at 46% 30%, rgba(240, 255, 255, 0.55) 0 4%, rgba(140, 230, 255, 0.24) 15%, rgba(20, 56, 82, 0.55) 55%, rgba(4, 14, 24, 0.9));
  box-shadow: inset 0 1px 0 rgba(240, 255, 255, 0.35), 0 0 12px color-mix(in srgb, var(--astra-accent-bright) 26%, transparent);
}

.astra-bot[data-travel='ship'] .astra-bot__ship {
  animation: astra-bot-ship 1700ms cubic-bezier(0.25, 0.7, 0.3, 1) both;
}

.astra-bot[data-travel='ship'] .astra-bot__button {
  animation: astra-bot-ship-ride 1700ms ease-in-out both;
}

.astra-bot[data-travel='blink'] { transition: none !important; }

.astra-bot[data-travel='blink'] .astra-bot__button {
  animation: astra-bot-blink-appear 520ms cubic-bezier(0.2, 0.9, 0.25, 1) both;
}

.astra-bot[data-travel='blink'] .astra-bot__ring {
  animation: astra-bot-blink-ring 520ms ease-out both;
}

.astra-bot[data-travel='blink'] .astra-bot__ring:nth-child(2) { animation-delay: 80ms; }
.astra-bot[data-travel='blink'] .astra-bot__ring:nth-child(3) { animation-delay: 160ms; }

/* The 28-piece space-battle armory. Each weapon kind reuses a small effect
   rig; --weapon-hue gives every piece its own light. */
.astra-bot__weapon {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  --weapon-light: hsl(var(--weapon-hue, 190) 95% 72%);
  --weapon-aim: 205deg;
  --weapon-dx: 0px;
  --weapon-dy: 0px;
  --weapon-ndx: 0px;
  --weapon-ndy: 0px;
  --weapon-dist: 176px;
}

.astra-bot__weapon > span {
  position: absolute;
  pointer-events: none;
  opacity: 0;
}

.astra-bot__weapon-reticle {
  left: calc(50% + var(--weapon-dx, 0px));
  top: calc(43% + var(--weapon-dy, 0px));
  width: 54px;
  height: 54px;
  margin: -27px 0 0 -27px;
  box-sizing: border-box;
  border: 1px solid color-mix(in srgb, var(--weapon-light) 58%, transparent);
  border-radius: 50%;
  box-shadow: 0 0 12px -2px var(--weapon-light), inset 0 0 10px -5px var(--weapon-light);
  animation: astra-bot-weapon-reticle 1.05s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.astra-bot__weapon-reticle::before {
  content: '';
  position: absolute;
  left: 50%;
  top: -5px;
  bottom: -5px;
  width: 1px;
  transform: translateX(-50%);
  background: linear-gradient(180deg, transparent, var(--weapon-light) 28% 72%, transparent);
  opacity: 0.85;
}

.astra-bot__weapon-reticle::after {
  content: '';
  position: absolute;
  top: 50%;
  left: -5px;
  right: -5px;
  height: 1px;
  transform: translateY(-50%);
  background: linear-gradient(90deg, transparent, var(--weapon-light) 28% 72%, transparent);
  opacity: 0.85;
}

.astra-bot__weapon-impact {
  left: calc(50% + var(--weapon-dx, 0px));
  top: calc(43% + var(--weapon-dy, 0px));
  width: 70px;
  height: 70px;
  margin: -35px 0 0 -35px;
  background:
    linear-gradient(90deg, transparent 0 12%, #fff 42% 58%, transparent 88%) center / 100% 2px no-repeat,
    linear-gradient(0deg, transparent 0 12%, #fff 42% 58%, transparent 88%) center / 2px 100% no-repeat,
    radial-gradient(circle, #fff 0 5%, var(--weapon-light) 13% 25%, transparent 56%);
  filter: drop-shadow(0 0 8px var(--weapon-light)) drop-shadow(0 0 22px var(--weapon-light));
  mix-blend-mode: screen;
  animation: astra-bot-weapon-impact .52s var(--weapon-hit) cubic-bezier(0.15, 0.75, 0.25, 1) both;
}

.astra-bot__weapon--ring .astra-bot__weapon-beam,
.astra-bot__weapon--ghost .astra-bot__weapon-beam,
.astra-bot__weapon--ward .astra-bot__weapon-beam {
  left: 50%; top: 43%; width: 28px; height: 3px; margin-left: -28px;
  transform-origin: right center;
  background: linear-gradient(90deg, transparent, var(--weapon-light), white);
  animation: astra-shot var(--weapon-hit) linear both;
}
@keyframes astra-shot {
  from { opacity: 1; transform: rotate(var(--weapon-aim)); }
  95% { opacity: 1; }
  to { opacity: 0; transform: translate(var(--weapon-dx),var(--weapon-dy)) rotate(var(--weapon-aim)); }
}

.astra-bot__weapon--burst .astra-bot__weapon-shards,
.astra-bot__weapon--ring .astra-bot__weapon-shards,
.astra-bot__weapon--missile .astra-bot__weapon-shards {
  left: calc(50% + var(--weapon-dx, 0px));
  top: calc(43% + var(--weapon-dy, 0px));
  width: 0;
  height: 0;
  opacity: 1;
}

.astra-bot__weapon--burst .astra-bot__weapon-shards i,
.astra-bot__weapon--ring .astra-bot__weapon-shards i,
.astra-bot__weapon--missile .astra-bot__weapon-shards i {
  position: absolute;
  left: -1.5px;
  top: -1.5px;
  display: block;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 6px var(--weapon-light);
  animation: astra-bot-weapon-shard .44s cubic-bezier(0.2, 0.7, 0.3, 1) calc(var(--weapon-hit) + var(--shard-delay)) both;
}

.astra-bot__weapon--beam .astra-bot__weapon-beam {
  left: 50%;
  top: 43%;
  width: var(--weapon-dist, 176px);
  height: 3px;
  margin-top: -1.5px;
  border-radius: 99px;
  transform-origin: 0 50%;
  background: linear-gradient(90deg, #fff 0 6%, var(--weapon-light) 12% 64%, color-mix(in srgb, var(--weapon-light) 72%, #fff 12%) 84%, #fff 100%);
  filter: drop-shadow(0 0 4px var(--weapon-light)) drop-shadow(0 0 12px var(--weapon-light));
  animation: astra-bot-weapon-beam 0.66s ease-out both;
}

.astra-bot__weapon--beam .astra-bot__weapon-beam::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: -7px;
  bottom: -7px;
  border-radius: 99px;
  background: linear-gradient(90deg, transparent, var(--weapon-light) 12% 88%, transparent);
  filter: blur(5px);
  opacity: 0.55;
}

.astra-bot__weapon--beam .astra-bot__weapon-beam::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  transform: translateY(-50%);
  background: linear-gradient(90deg, transparent, #fff 12% 88%, transparent);
  mix-blend-mode: screen;
}

.astra-bot__weapon--beam .astra-bot__weapon-core {
  left: 50%;
  top: 43%;
  width: 24px;
  height: 24px;
  margin: -12px 0 0 -12px;
  border-radius: 50%;
  background: radial-gradient(circle, #fff 0 15%, var(--weapon-light) 30%, transparent 68%);
  filter: drop-shadow(0 0 8px var(--weapon-light));
  animation: astra-bot-weapon-muzzle 0.45s ease-out both;
}

.astra-bot__weapon--missile .astra-bot__weapon-missiles {
  left: 50%;
  top: 43%;
  width: 0;
  height: 0;
  opacity: 1;
}

.astra-bot__weapon--missile .astra-bot__weapon-missiles i {
  position: absolute;
  left: 0;
  top: -1px;
  display: block;
  width: 18px;
  height: 3px;
  border-radius: 99px;
  background: linear-gradient(90deg, transparent, var(--weapon-light) 45%, #fff 100%);
  box-shadow: 0 0 6px var(--weapon-light);
  transform-origin: 0 50%;
  animation: astra-bot-weapon-missile calc(var(--weapon-hit) - var(--missile-delay)) linear var(--missile-delay) both;
}

.astra-bot__weapon--missile .astra-bot__weapon-missiles i::before {
  content: '';
  position: absolute;
  right: 100%;
  top: 1px;
  width: 34px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--weapon-light));
  opacity: 0.55;
}

.astra-bot__weapon--missile .astra-bot__weapon-missiles i::after {
  content: '';
  position: absolute;
  right: -2px;
  top: -2px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 8px var(--weapon-light);
}

.astra-bot__weapon--missile .astra-bot__weapon-missiles i:nth-child(1) { --missile-delta: -8deg; --missile-delay: 0ms; }
.astra-bot__weapon--missile .astra-bot__weapon-missiles i:nth-child(2) { --missile-delta: 4deg; --missile-delay: 70ms; }
.astra-bot__weapon--missile .astra-bot__weapon-missiles i:nth-child(3) { --missile-delta: -4deg; --missile-delay: 140ms; }
.astra-bot__weapon--missile .astra-bot__weapon-missiles i:nth-child(4) { --missile-delta: 9deg; --missile-delay: 40ms; }
.astra-bot__weapon--missile .astra-bot__weapon-missiles i:nth-child(5) { --missile-delta: -13deg; --missile-delay: 120ms; }

.astra-bot__weapon--burst .astra-bot__weapon-core {
  left: calc(50% + var(--weapon-dx, 0px));
  top: calc(43% + var(--weapon-dy, 0px));
  width: 44px;
  height: 44px;
  margin: -22px 0 0 -22px;
  border-radius: 50%;
  background: radial-gradient(circle, #fff 0 12%, var(--weapon-light) 22% 36%, transparent 60%);
  box-shadow: 0 0 30px var(--weapon-light);
  animation: astra-bot-weapon-burst 0.85s ease-out both;
}

.astra-bot__weapon--burst .astra-bot__weapon-ring {
  left: calc(50% + var(--weapon-dx, 0px));
  top: calc(43% + var(--weapon-dy, 0px));
  width: 90px;
  height: 90px;
  margin: -45px 0 0 -45px;
  border: 1px solid var(--weapon-light);
  border-radius: 50%;
  box-shadow: 0 0 18px var(--weapon-light);
  animation: astra-bot-weapon-burst-ring 0.85s ease-out both;
}

.astra-bot__weapon--ring .astra-bot__weapon-ring {
  left: calc(50% + var(--weapon-dx, 0px));
  top: calc(43% + var(--weapon-dy, 0px));
  width: 96px;
  height: 96px;
  margin: -48px 0 0 -48px;
  border: 2px solid var(--weapon-light);
  border-radius: 50%;
  box-shadow: 0 0 20px var(--weapon-light), inset 0 0 18px color-mix(in srgb, var(--weapon-light) 34%, transparent);
  animation: astra-bot-weapon-ring 1s cubic-bezier(0.2, 0.7, 0.3, 1) both;
}

.astra-bot__weapon--burst .astra-bot__weapon-ring,
.astra-bot__weapon--ring .astra-bot__weapon-ring { animation-delay: var(--weapon-hit); }

.astra-bot__weapon--void .astra-bot__weapon-orb {
  left: calc(50% + var(--weapon-dx, 0px));
  top: calc(43% + var(--weapon-dy, 0px));
  width: 70px;
  height: 70px;
  margin: -35px 0 0 -35px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 50%, #000 0 28%, color-mix(in srgb, var(--weapon-light) 70%, #000) 34%, var(--weapon-light) 39%, transparent 57%);
  box-shadow: 0 0 24px var(--weapon-light);
  animation: astra-bot-weapon-void 1.05s cubic-bezier(0.3, 0.2, 0.3, 1) both;
}

.astra-bot__weapon--void .astra-bot__weapon-orb::before {
  content: '';
  position: absolute;
  inset: -16px;
  border-radius: 50%;
  background: conic-gradient(from 0deg, transparent 0 12%, var(--weapon-light) 22%, transparent 32% 48%, color-mix(in srgb, var(--weapon-light) 70%, #fff) 56%, transparent 68% 100%);
  -webkit-mask-image: radial-gradient(circle, transparent 0 55%, #000 56% 68%, transparent 70%);
  mask-image: radial-gradient(circle, transparent 0 55%, #000 56% 68%, transparent 70%);
  animation: astra-bot-weapon-swirl 0.9s linear both;
  opacity: 0.85;
}

.astra-bot__weapon--ward .astra-bot__weapon-ward {
  left: calc(50% + var(--weapon-dx, 0px));
  top: calc(44% + var(--weapon-dy, 0px));
  width: 104px;
  height: 104px;
  margin: -52px 0 0 -52px;
  border: 1px solid var(--weapon-light);
  border-radius: 50%;
  background: radial-gradient(circle, transparent 44%, color-mix(in srgb, var(--weapon-light) 22%, transparent) 53%, transparent 66%);
  box-shadow: 0 0 20px var(--weapon-light), inset 0 0 20px color-mix(in srgb, var(--weapon-light) 35%, transparent);
  animation: astra-bot-weapon-ward .85s var(--weapon-hit) ease-out both;
}

.astra-bot__weapon--ward .astra-bot__weapon-ward::before {
  content: '';
  position: absolute;
  inset: 13px;
  border: 1px dashed color-mix(in srgb, var(--weapon-light) 64%, transparent);
  border-radius: 50%;
  animation: astra-bot-weapon-swirl 1.05s linear both;
}

.astra-bot__weapon--ghost .astra-bot__weapon-ring {
  left: calc(50% + var(--weapon-dx, 0px));
  top: calc(43% + var(--weapon-dy, 0px));
  width: 104px;
  height: 104px;
  margin: -52px 0 0 -52px;
  border: 1px dashed var(--weapon-light);
  border-radius: 50%;
  box-shadow: 0 0 20px var(--weapon-light);
  animation: astra-bot-weapon-ghost .85s var(--weapon-hit) steps(2, end) both;
}

.astra-bot__weapon--drone .astra-bot__weapon-missiles {
  left: 50%;
  top: 43%;
  width: 0;
  height: 0;
  opacity: 1;
}

.astra-bot__weapon--drone .astra-bot__weapon-missiles i {
  position: absolute;
  left: -4px;
  top: -4px;
  display: block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--weapon-light);
  box-shadow: 0 0 8px var(--weapon-light);
  animation: astra-bot-weapon-drone var(--weapon-hit) ease-in both;
}

.astra-bot__weapon--drone .astra-bot__weapon-missiles i:nth-child(1) { --drone-dx: 12px; --drone-dy: -10px; }
.astra-bot__weapon--drone .astra-bot__weapon-missiles i:nth-child(2) { --drone-dx: 20px; --drone-dy: -2px; }
.astra-bot__weapon--drone .astra-bot__weapon-missiles i:nth-child(3) { --drone-dx: 14px; --drone-dy: 16px; }
.astra-bot__weapon--drone .astra-bot__weapon-missiles i:nth-child(4) { --drone-dx: -6px; --drone-dy: 12px; }
.astra-bot__weapon--drone .astra-bot__weapon-missiles i:nth-child(5) { --drone-dx: -12px; --drone-dy: -8px; }

/* ── A7 crew: one small navigator per live subagent, launched by a carrier ── */
.astra-bot[data-crew='true'] {
  right: clamp(104px, 10vw - 42px, 180px);
  bottom: clamp(80px, 26vh, 100vh - 215px);
  transition-duration: 780ms;
}

.astra-crew {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
}

.astra-crew__more {
  position: absolute;
  left: calc(50% + 62px);
  top: calc(45% + 24px);
  padding: 2px 6px;
  border: 1px solid var(--astra-line-strong);
  border-radius: 6px;
  background: var(--dsw-alias-bg-overlay);
  color: var(--astra-accent);
  font: 600 11px/1.4 var(--ds-font-family-code, monospace);
}

.astra-crew__link {
  position: absolute;
  left: 50%;
  top: 45%;
  width: var(--crew-reach, 44px);
  height: 1px;
  transform-origin: 0 50%;
  transform: rotate(var(--crew-angle, -90deg));
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--astra-accent-bright) 55%, transparent) 20%, color-mix(in srgb, var(--astra-accent-bright) 22%, transparent) 82%, transparent);
  filter: drop-shadow(0 0 3px var(--astra-accent-bright));
  opacity: 0.45;
}

.astra-crew__link::after {
  content: '';
  position: absolute;
  top: -1px;
  width: 8px;
  height: 3px;
  border-radius: 50%;
  background: linear-gradient(90deg, transparent, var(--astra-accent-bright));
  animation: astra-crew-link 1.65s ease-in-out var(--crew-delay) infinite alternate both;
}

.astra-mini {
  --mini-color: var(--astra-accent-bright);
  position: absolute;
  left: calc(50% + var(--crew-x, 0px));
  top: calc(45% + var(--crew-y, 0px));
  width: 42px;
  height: 42px;
  margin: -21px 0 0 -21px;
  box-sizing: border-box;
  color: var(--mini-color);
  pointer-events: auto;
  animation: astra-mini-pop 0.62s cubic-bezier(0.16, 0.89, 0.3, 1.25) var(--crew-delay, 0ms) both;
}

.astra-mini[data-state='waiting'] { --mini-color: var(--dsw-alias-state-warn-secondary, #ffb86c); }
.astra-mini[data-state='done'] { --mini-color: var(--dsw-alias-state-success-secondary, #7dffbf); }
.astra-mini[data-state='error'] { --mini-color: var(--dsw-alias-state-error-secondary, #ff7d7d); }

.astra-mini[data-ghost='true'] {
  pointer-events: none;
  animation: astra-mini-ghost 2.05s cubic-bezier(0.25, 0.7, 0.25, 1) both;
}

.astra-mini__halo {
  position: absolute;
  inset: -4px;
  corner-shape: round;
  border: 1px solid color-mix(in srgb, var(--mini-color) 52%, transparent);
  border-radius: 50%;
  box-shadow: 0 0 16px -4px var(--mini-color), inset 0 0 10px -5px var(--mini-color);
  opacity: 0.5;
  animation: astra-mini-halo 2.4s ease-in-out infinite;
}

.astra-mini[data-state='waiting'] .astra-mini__halo {
  animation: astra-mini-halo-wait 0.85s ease-in-out infinite;
}

.astra-mini[data-ghost='true'] .astra-mini__halo { opacity: 0; animation: none; }

.astra-mini__body {
  position: absolute;
  inset: 0;
  filter: drop-shadow(0 3px 4px rgba(0, 8, 18, .52));
}

.astra-mini__svg { display: block; width: 100%; height: 100%; overflow: visible; }

.astra-mini__antenna-line {
  fill: none;
  stroke: color-mix(in srgb, var(--mini-color) 65%, #d7f8ff);
  stroke-width: 1.3;
  stroke-linecap: round;
}

.astra-mini__antenna {
  fill: var(--mini-color);
  filter: drop-shadow(0 0 4px var(--mini-color));
  animation: astra-mini-antenna 2.4s ease-in-out infinite;
}

.astra-mini__ear {
  fill: color-mix(in srgb, var(--mini-color) 18%, #061626);
  stroke: color-mix(in srgb, var(--mini-color) 36%, transparent);
  stroke-width: 0.7;
}

.astra-mini__shell {
  stroke: color-mix(in srgb, var(--mini-color) 35%, transparent);
  stroke-width: 1.1;
}

.astra-mini__shell-rim {
  fill: none;
  stroke: rgba(200, 246, 255, 0.37);
  stroke-width: 0.85;
  stroke-linecap: round;
}

.astra-mini__visor {
  fill: #03111d;
  stroke: color-mix(in srgb, var(--mini-color) 20%, transparent);
  stroke-width: 0.8;
}

.astra-mini__eye {
  fill: var(--mini-color);
  filter: drop-shadow(0 0 4px var(--mini-color));
  transform-box: fill-box;
  transform-origin: center;
  animation: astra-mini-blink 4.8s ease-in-out infinite;
}

.astra-mini__mouth {
  fill: none;
  stroke: color-mix(in srgb, var(--mini-color) 62%, transparent);
  stroke-width: 1.2;
  stroke-linecap: round;
}

.astra-mini__badge {
  position: absolute;
  right: -5px;
  top: -5px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--mini-color);
  color: #03111c;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  box-shadow: 0 0 10px -2px var(--mini-color);
}

.astra-mini[data-state='working'] .astra-mini__badge {
  width: 13px;
  height: 13px;
  color: transparent;
  background: transparent;
  border: 1.5px solid color-mix(in srgb, var(--mini-color) 28%, transparent);
  border-top-color: var(--mini-color);
  box-shadow: 0 0 8px -2px var(--mini-color);
  animation: astra-mini-spin 1.1s linear infinite;
}

.astra-carrier {
  position: absolute;
  left: 50%;
  top: calc(100% + 23px);
  width: clamp(204px, 15vw, 276px);
  aspect-ratio: 3;
  translate: -50% -50%;
  pointer-events: none;
  z-index: 0;
  opacity: 0;
  transform-origin: 50% 50%;
  filter: drop-shadow(0 0 20px rgba(80, 220, 255, 0.18));
}

.astra-carrier__svg { display: block; width: 100%; height: 100%; overflow: visible; transform: rotate(-7deg); }
.astra-carrier__plume { transform-box: fill-box; transform-origin: right center; animation: astra-plume .48s ease-in-out infinite alternate; }
.astra-carrier__bay { stroke-dasharray: 6 11; animation: astra-runway 1.6s linear infinite; }
@keyframes astra-plume { to { transform: scale(.74, 1.13); opacity: .76; } }
@keyframes astra-runway { to { stroke-dashoffset: -34; } }

.astra-carrier__engine { filter: drop-shadow(0 0 3px #36baff); }

.astra-carrier__light {
  fill: var(--astra-accent-bright);
  filter: drop-shadow(0 0 4px var(--astra-accent-bright));
}

.astra-crew[data-phase='deploy'] .astra-carrier {
  animation: astra-carrier-deploy 2.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.astra-crew[data-phase='active'] .astra-carrier {
  opacity: 0.94;
  animation: astra-carrier-hover 4s ease-in-out infinite alternate;
}

.astra-crew[data-phase='return'] .astra-carrier {
  animation: astra-carrier-return 2.4s cubic-bezier(0.25, 0.6, 0.25, 1) both;
}

.astra-bot__bubble {
  position: absolute;
  z-index: 3;
  translate: var(--bubble-x, 0px) var(--bubble-y, 0px);
  max-height: calc(100vh - 24px);
  overflow: auto;
  right: 0;
  bottom: calc(100% - 4px);
  display: flex;
  flex-direction: column;
  gap: 5px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 32px));
  padding: 10px 12px 11px;
  border: 1px solid color-mix(in srgb, var(--astra-accent-bright) 26%, transparent);
  border-radius: 12px 12px 4px 12px;
  background:
    linear-gradient(90deg, transparent, var(--astra-accent), transparent) center top / 64% 1px no-repeat,
    linear-gradient(145deg, var(--astra-glow-a), transparent 60%),
    color-mix(in srgb, var(--dsw-alias-bg-overlay) 94%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(120%);
  backdrop-filter: blur(16px) saturate(120%);
  box-shadow:
    0 22px 42px -18px rgba(0, 8, 19, 0.55),
    inset 0 1px 0 rgba(230, 252, 255, 0.12);
  color: var(--dsw-alias-label-primary);
  opacity: 0;
  visibility: hidden;
  transform: translateY(5px) scale(0.97);
  transform-origin: right bottom;
  pointer-events: none;
  transition: opacity 180ms ease, transform 220ms var(--ds-ease-in-out), visibility 180ms linear;
}

.astra-bot__bubble::after {
  content: '';
  position: absolute;
  right: 13px;
  bottom: -5px;
  width: 9px;
  height: 9px;
  background: inherit;
  border-right: 1px solid var(--astra-line-strong);
  border-bottom: 1px solid var(--astra-line-strong);
  transform: rotate(45deg);
}

/* Leave the fan of satellites clear and keep a hover path to the controls. */
@media (min-width: 540px) {
  .astra-bot[data-crew='true'] .astra-bot__bubble {
    right: calc(50% + 138px);
    bottom: calc(50% - 64px);
    border-radius: 12px 4px 12px 12px;
  }
  .astra-bot[data-crew='true'] .astra-bot__bubble::after {
    right: -5px;
    bottom: 58px;
    transform: rotate(-45deg);
  }
  .astra-bot[data-crew='true'] .astra-bot__bubble {
    pointer-events: auto;
    transition-delay: 240ms;
  }
}
@media (max-width: 539px) {
  .astra-bot[data-crew='true'] .astra-bot__bubble {
    right: -76px;
    max-width: min(240px, 100vw - 48px);
  }
  .astra-bot[data-crew='true'] .astra-bot__bubble::after { right: 104px; }
}

.astra-bot:hover:not(:has(.astra-mini:hover)) .astra-bot__bubble,
.astra-bot__button:focus-visible + .astra-bot__bubble,
.astra-bot[data-open='true'] .astra-bot__bubble,
.astra-bot__bubble:focus-within {
  opacity: 1;
  visibility: visible;
  transition-delay: 0s;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}

.astra-bot__bubble-head {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--dsw-alias-label-tertiary);
  font-family: var(--ds-font-family-code);
  font-size: 9px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
}

.astra-bot__bubble-dot {
  width: 5px;
  height: 5px;
  flex: none;
  border-radius: 50%;
  background: var(--astra-bot-state);
  box-shadow: 0 0 6px var(--astra-bot-state);
}

.astra-bot__bubble-code {
  margin-left: auto;
  opacity: 0.64;
}

.astra-bot__bubble-status {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.45;
  white-space: normal;
}

.astra-bot__bubble-action,
.astra-bot__bubble-volley {
  appearance: none;
  -webkit-appearance: none;
  align-self: flex-start;
  margin: 1px 0 0;
  padding: 4px 8px;
  border: 1px solid color-mix(in srgb, var(--astra-accent-bright) 20%, transparent);
  border-radius: 6px;
  background: color-mix(in srgb, var(--astra-accent-bright) 8%, transparent);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  font: inherit;
  font-size: 10px;
  line-height: 1.4;
  text-align: left;
  transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease;
}

.astra-bot__bubble-action:hover,
.astra-bot__bubble-volley:hover {
  background: color-mix(in srgb, var(--astra-accent-bright) 16%, transparent);
  border-color: color-mix(in srgb, var(--astra-accent-bright) 38%, transparent);
  color: var(--dsw-alias-label-primary);
}

.astra-bot__bubble-action:focus-visible,
.astra-bot__bubble-volley:focus-visible {
  outline: 2px solid var(--astra-accent-bright);
  outline-offset: 2px;
}

.astra-bot__bubble-action[aria-pressed='true'],
.astra-bot__bubble-volley[aria-pressed='true'] {
  color: var(--astra-accent-bright);
  border-color: color-mix(in srgb, var(--astra-accent-bright) 44%, transparent);
  background: color-mix(in srgb, var(--astra-accent-bright) 14%, transparent);
}

.astra-bot__bubble-sound {
  appearance: none;
  -webkit-appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  margin: -6px -6px -6px 0;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  font: inherit;
  line-height: 1;
  transition: color 180ms ease, background-color 180ms ease, border-color 180ms ease;
}

.astra-bot__bubble-sound:hover {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--astra-accent-bright) 14%, transparent);
  border-color: color-mix(in srgb, var(--astra-accent-bright) 30%, transparent);
}

.astra-bot__bubble-sound:focus-visible {
  outline: 2px solid var(--astra-accent-bright);
  outline-offset: 2px;
}

.astra-bot__bubble-sound[aria-pressed='true'] {
  color: var(--astra-accent-bright);
}

.astra-bot__bubble-sound[aria-pressed='false'] {
  color: var(--dsw-alias-label-secondary);
}

.astra-bot__bubble-name {
  overflow: hidden;
  text-overflow: ellipsis;
}

.astra-bot__bubble-name, .astra-bot__bubble-code {
  color: var(--dsw-alias-label-tertiary);
}

.astra-mark {
  display: block;
  flex: none;
  overflow: visible;
  filter: drop-shadow(0 0 9px var(--astra-mark-glow));
}

.astra-mark__orbit {
  transform-origin: 32px 32px;
  animation: astra-orbit 42s linear infinite;
}

.astra-mark__core {
  fill: var(--astra-mark-core);
}

.astra-hero-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  filter: none;
}

.astra-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 20px;
  padding: 0 8px;
  box-sizing: border-box;
  border: 1px solid var(--astra-line);
  border-radius: 999px;
  background: var(--astra-dock-bg);
  color: var(--dsw-alias-label-tertiary);
  font-family: var(--ds-font-family-code);
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
}

.astra-badge__star {
  width: 7px;
  height: 7px;
  flex: none;
  background: var(--astra-accent);
  clip-path: polygon(50% 0, 59% 41%, 100% 50%, 59% 59%, 50% 100%, 41% 59%, 0 50%, 41% 41%);
}

@keyframes astra-orbit {
  to { transform: rotate(360deg); }
}

@keyframes astra-composer-flow {
  to { --astra-composer-angle: 360deg; }
}

@keyframes astra-bot-float {
  0%, 100% { transform: translate(0, 0) rotate(-1deg); }
  20% { transform: translate(-2px, -5px) rotate(0.8deg); }
  50% { transform: translate(0, -9px) rotate(1.4deg); }
  75% { transform: translate(2px, -4px) rotate(-0.8deg); }
}

@keyframes astra-bot-orbit {
  to { transform: rotate(360deg); }
}

@keyframes astra-bot-dash {
  to { stroke-dashoffset: -42; }
}

@keyframes astra-bot-beam {
  0%, 100% { opacity: 0.36; }
  50% { opacity: 0.66; }
}

@keyframes astra-bot-blink {
  0%, 92%, 100% { transform: scaleY(1); }
  95%, 97% { transform: scaleY(0.12); }
}

@keyframes astra-bot-scan {
  from { transform: translateX(0); }
  to { transform: translateX(43px); }
}

@keyframes astra-bot-twinkle {
  0%, 100% { opacity: 0.2; transform: scale(0.68); }
  50% { opacity: 0.86; transform: scale(1); }
}

@keyframes astra-bot-attention {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.46; }
}

@keyframes astra-bot-glint {
  0%, 100% { opacity: 0.56; }
  50% { opacity: 1; }
}

@keyframes astra-bot-core {
  0%, 100% { opacity: 0.62; }
  50% { opacity: 1; }
}

@keyframes astra-bot-arm-left {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(5deg); }
}

@keyframes astra-bot-arm-right {
  0%, 100% { transform: rotate(4deg); }
  50% { transform: rotate(-5deg); }
}

@keyframes astra-bot-wink {
  0%, 100% { transform: rotate(0); }
  35% { transform: rotate(2.4deg); }
  70% { transform: rotate(-1.6deg); }
}

@keyframes astra-bot-wink-eye {
  0%, 24%, 80%, 100% { transform: scaleY(1); }
  36%, 60% { transform: scaleY(0.12); }
}

@keyframes astra-bot-stretch {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  30% { transform: translateY(-4px) scale(0.94, 1.13); }
  55% { transform: translateY(-8px) scale(1.05, 0.94); }
  80% { transform: translateY(-2px) scale(0.99, 1.02); }
}

@keyframes astra-bot-dance {
  0%, 100% { transform: translateY(0) rotate(0); }
  14% { transform: translateY(-3px) rotate(6deg); }
  32% { transform: translateY(-6px) rotate(-6deg); }
  50% { transform: translateY(-3px) rotate(5deg); }
  70% { transform: translateY(-4px) rotate(-4deg); }
  86% { transform: translateY(-1px) rotate(2deg); }
}

@keyframes astra-bot-scan-hover {
  0%, 100% { transform: translateY(0) rotate(0); }
  30%, 72% { transform: translateY(-5px) rotate(1.8deg); }
}

@keyframes astra-bot-charge {
  0%, 100% { transform: scale(1); }
  30% { transform: scale(0.9, 0.93); }
  55% { transform: scale(1.09); }
  72% { transform: scale(0.97, 1.04); }
}

@keyframes astra-bot-warp {
  0%, 100% { transform: translateX(0) scale(1); opacity: 1; }
  25% { transform: translateX(-22px) scale(0.88, 1.04); opacity: 0.3; }
  45% { transform: translateX(-46px) scale(1.05); opacity: 1; }
  65% { transform: translateX(-28px) scale(0.97); opacity: 0.8; }
  82% { transform: translateX(6px) scale(1.02); opacity: 1; }
}

@keyframes astra-bot-ring-burst {
  0% { transform: rotate(0) scale(1); }
  42% { transform: rotate(190deg) scale(1.18); }
  70% { transform: rotate(320deg) scale(1.26); }
  100% { transform: rotate(360deg) scale(1); }
}

@keyframes astra-bot-glance {
  0%, 100% { transform: translateX(0); }
  20%, 34% { transform: translateX(-4px); }
  54%, 68% { transform: translateX(4px); }
  82% { transform: translateX(-2px); }
}

@keyframes astra-bot-glance-head {
  0%, 100% { transform: translateX(0) rotate(0); }
  20%, 34% { transform: translateX(-2px) rotate(-2deg); }
  54%, 68% { transform: translateX(2px) rotate(2deg); }
  82% { transform: translateX(-1px) rotate(-1deg); }
}

@keyframes astra-bot-flip {
  0%, 100% { transform: scaleX(1); }
  30% { transform: scaleX(0.25); }
  55% { transform: scaleX(-1); }
  78% { transform: scaleX(-0.3); }
}

@keyframes astra-bot-cheer {
  0%, 100% { transform: translateY(0) rotate(0); }
  24% { transform: translateY(-11px) rotate(-2.5deg); }
  50% { transform: translateY(0) rotate(2deg); }
  74% { transform: translateY(-8px) rotate(-1deg); }
}

@keyframes astra-bot-cheer-left {
  0%, 100% { transform: rotate(0); }
  25%, 62% { transform: rotate(58deg); }
  82% { transform: rotate(34deg); }
}

@keyframes astra-bot-cheer-right {
  0%, 100% { transform: rotate(0); }
  25%, 62% { transform: rotate(-58deg); }
  82% { transform: rotate(-34deg); }
}

@keyframes astra-bot-curious-rig {
  0%, 100% { transform: translate(0, 0) rotate(0); }
  30%, 75% { transform: translate(-1.5px, -2px) rotate(-1.6deg); }
}

@keyframes astra-bot-curious-head {
  0%, 100% { transform: rotate(0) translateY(0); }
  22%, 72% { transform: rotate(-9deg) translateY(-1.2px); }
  85% { transform: rotate(-6deg); }
}

@keyframes astra-bot-curious-eye {
  0%, 100% { transform: scale(1); }
  25%, 75% { transform: scale(0.86, 0.7); }
}

@keyframes astra-bot-curious-eye-wide {
  0%, 100% { transform: scale(1); }
  25%, 75% { transform: scale(1.06, 1.14); }
}

@keyframes astra-bot-curious-antenna {
  0%, 100% { transform: rotate(0); }
  22%, 74% { transform: rotate(7deg); }
}

@keyframes astra-bot-telescope-head {
  0%, 100% { transform: translateY(0) rotate(0); }
  22%, 55% { transform: translateY(-4.5px) rotate(-2.2deg); }
  68% { transform: translateY(-4.3px) rotate(2.2deg); }
  82% { transform: translateY(-4px) rotate(-0.8deg); }
}

@keyframes astra-bot-telescope-antenna {
  0%, 100% { transform: translateY(0); }
  24%, 82% { transform: translateY(-4.3px); }
}

@keyframes astra-bot-telescope-eyes {
  0%, 100% { transform: translateX(0); }
  16%, 30% { transform: translateX(-3px); }
  50%, 64% { transform: translateX(3px); }
  82% { transform: translateX(0); }
}

@keyframes astra-bot-telescope-wide {
  0%, 100% { transform: scale(1); }
  24%, 80% { transform: scale(1.06, 1.14); }
}

@keyframes astra-bot-love-rig {
  0%, 100% { transform: translateY(0) rotate(0); }
  50% { transform: translateY(-3px) rotate(1.8deg); }
  80% { transform: translateY(-1px) rotate(0.8deg); }
}

@keyframes astra-bot-love-head {
  0%, 100% { transform: rotate(0) translateY(0); }
  25%, 70% { transform: rotate(7deg) translateY(-1px); }
  84% { transform: rotate(5deg) translateY(-0.5px); }
}

@keyframes astra-bot-heart-eyes {
  0% { opacity: 1; transform: scale(0.5); }
  14% { transform: scale(1.14); }
  30%, 75% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.08); }
}

@keyframes astra-bot-giggle-rig {
  0%, 100% { transform: translateY(0) rotate(0); }
  18% { transform: translateY(-4px) rotate(-1.5deg); }
  32% { transform: translateY(0) rotate(0); }
  50% { transform: translateY(-4px) rotate(1.6deg); }
  64% { transform: translateY(0) rotate(0); }
  82% { transform: translateY(-3px) rotate(-1deg); }
}

@keyframes astra-bot-giggle-arcs {
  0% { opacity: 1; transform: scale(0.84); }
  18%, 82% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.04); }
}

@keyframes astra-bot-giggle-mouth {
  0%, 100% { transform: scale(1); }
  20%, 58%, 86% { transform: scale(1.16, 1.28) translateY(0.35px); }
  42%, 74% { transform: scale(1, 1); }
}

@keyframes astra-bot-waddle {
  0%, 100% { transform: translate(0, 0) rotate(0); }
  12% { transform: translate(-2px, -2px) rotate(-6deg); }
  25% { transform: translate(-1px, 0) rotate(-2deg); }
  37% { transform: translate(2px, -2px) rotate(6deg); }
  50% { transform: translate(1px, 0) rotate(2deg); }
  62% { transform: translate(-2px, -2px) rotate(-6deg); }
  75% { transform: translate(-1px, 0) rotate(-2deg); }
  87% { transform: translate(2px, -2px) rotate(5deg); }
}

@keyframes astra-bot-waddle-head {
  0%, 100% { transform: rotate(0); }
  12%, 62% { transform: rotate(2.5deg); }
  37%, 87% { transform: rotate(-2.5deg); }
}

@keyframes astra-bot-stargaze-rig {
  0%, 100% { transform: translateY(0) rotate(0); }
  30%, 75% { transform: translateY(-4px) rotate(-0.8deg); }
}

@keyframes astra-bot-stargaze-head {
  0%, 100% { transform: rotate(0) translateY(0); }
  28%, 74% { transform: rotate(-7.5deg) translateY(-3.2px); }
  86% { transform: rotate(-5.5deg) translateY(-2.5px); }
}

@keyframes astra-bot-stargaze-eyes {
  0%, 100% { transform: translate(0, 0); }
  30%, 78% { transform: translate(0, -1.8px); }
}

@keyframes astra-bot-stargaze-wide {
  0%, 100% { transform: scale(1); }
  25%, 80% { transform: scale(1.08, 1.15); }
}

@keyframes astra-bot-wave {
  0%, 100% { transform: translateY(0) rotate(0); }
  25% { transform: translateY(-4px) rotate(-3deg); }
  50% { transform: translateY(-2px) rotate(3deg); }
  75% { transform: translateY(-4px) rotate(-2deg); }
}

@keyframes astra-bot-peek {
  0%, 100% { transform: translateX(0) rotate(0); }
  22%, 55% { transform: translateX(-8px) rotate(-4deg); }
  77% { transform: translateX(7px) rotate(3deg); }
}

@keyframes astra-bot-bounce {
  0%, 100% { transform: translateY(0) scale(1); }
  35% { transform: translateY(-15px) scale(1.05); }
  60% { transform: translateY(0) scale(0.97); }
  80% { transform: translateY(-6px) scale(1.02); }
}

@keyframes astra-crew-link {
  0%, 100% { opacity: 0; }
  20%, 80% { opacity: 1; }
  from { transform: translateX(12px); }
  to { transform: translateX(calc(var(--crew-reach) - 6px)); }
}

@keyframes astra-mini-pop {
  0% { opacity: 0; transform: translate(var(--crew-back-x, 0px), var(--crew-back-y, 0px)) scale(0.18); }
  60% { opacity: 1; transform: translate(0, 0) scale(1.12); }
  100% { opacity: 1; transform: translate(0, 0) scale(1); }
}

@keyframes astra-mini-ghost {
  0% { opacity: 1; transform: translate(0, 0) scale(1); }
  14% { transform: translate(0, -4px) scale(1.1); }
  30% { transform: translate(0, 0) scale(1); }
  72% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--crew-back-x, 0px), var(--crew-back-y, 0px)) scale(0.15); }
}

@keyframes astra-mini-halo {
  0%, 100% { opacity: 0.38; transform: scale(0.98); }
  50% { opacity: 0.8; transform: scale(1.06); }
}

@keyframes astra-mini-halo-wait {
  0%, 100% { opacity: 0.4; transform: scale(0.98); }
  50% { opacity: 1; transform: scale(1.08); }
}

@keyframes astra-mini-spin {
  to { transform: rotate(360deg); }
}

@keyframes astra-mini-blink {
  0%, 92%, 100% { transform: scaleY(1); }
  95%, 97% { transform: scaleY(0.12); }
}

@keyframes astra-mini-antenna {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 1; }
}

@keyframes astra-carrier-deploy {
  0% { opacity: 0; transform: translate(-160px, 22px) scale(.24) rotate(-11deg); }
  20% { opacity: 1; transform: translate(7px, 0) scale(1.06) rotate(2deg); }
  26% { transform: scale(0.97) rotate(-1deg); }
  40% { transform: scale(1.03) rotate(0deg); }
  56% { transform: scale(1); }
  100% { opacity: 0.94; transform: scale(1); }
}

@keyframes astra-carrier-hover {
  0% { transform: translateY(0) scale(1); }
  100% { transform: translateY(-3px) scale(1.015); }
}

@keyframes astra-carrier-return {
  0% { opacity: 0.94; transform: scale(1); }
  15% { opacity: 1; transform: scale(1.06) rotate(2deg); }
  82% { opacity: .94; transform: translate(-5px, 0) scale(1); }
  100% { opacity: 0; transform: translate(154px,-36px) scale(.22) rotate(-8deg); }
}

@keyframes astra-bot-spin {
  0% {
    transform: perspective(420px) rotateX(3deg) rotateY(0deg) translateY(0) scale(1);
    filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a)) brightness(1);
  }
  25% {
    transform: perspective(420px) rotateX(3deg) rotateY(90deg) translateY(-5px) scale(1.04);
    filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a)) brightness(0.78);
  }
  50% {
    transform: perspective(420px) rotateX(3deg) rotateY(180deg) translateY(-8px) scale(1.06);
    filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a)) brightness(0.72);
  }
  75% {
    transform: perspective(420px) rotateX(3deg) rotateY(270deg) translateY(-5px) scale(1.04);
    filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a)) brightness(0.78);
  }
  100% {
    transform: perspective(420px) rotateX(3deg) rotateY(360deg) translateY(0) scale(1);
    filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a)) brightness(1);
  }
}

@keyframes astra-bot-back-face {
  0%, 24.9% { opacity: 0; }
  25%, 74.9% { opacity: 1; }
  75%, 100% { opacity: 0; }
}

@keyframes astra-bot-escape {
  0% { transform: translate(0, 0) rotate(0) scale(1); }
  16% { transform: translate(-5px, 0) rotate(-3deg) scale(1); }
  34% { transform: translate(7px, -2px) rotate(3deg) scale(1.02); }
  46% { transform: translate(18px, -3px) rotate(8deg) scale(0.98); }
  56% { transform: translate(-8px, 1px) rotate(-4deg) scale(1.01); }
  68% { transform: translate(4px, 0) rotate(2deg) scale(1); }
  82% { transform: translate(-1px, 0) rotate(-0.5deg) scale(1); }
  100% { transform: translate(0, 0) rotate(0) scale(1); }
}

@keyframes astra-bot-escape-field {
  0%, 28% { opacity: 0; transform: scale(0.76); }
  38% { opacity: 0.9; transform: scale(0.95); }
  46% { opacity: 0.6; transform: scale(1.04); }
  58% { opacity: 0.82; transform: scale(1.01); }
  100% { opacity: 0; transform: scale(1.16); }
}

@keyframes astra-bot-wave-arm {
  0%, 100% { transform: rotate(0); }
  20%, 60% { transform: rotate(-32deg); }
  40%, 80% { transform: rotate(15deg); }
}

@keyframes astra-bot-hop {
  0% { transform: translateY(0) rotate(0); }
  28% { transform: translateY(-16px) rotate(7deg); }
  58% { transform: translateY(0) rotate(-4deg); }
  78% { transform: translateY(-4px) rotate(1.5deg); }
  100% { transform: translateY(0) rotate(0); }
}

@keyframes astra-bot-launch {
  0% { transform: translateY(0) rotate(0) scale(1); }
  18% { transform: translateY(9px) rotate(-3deg) scale(0.93); }
  45% { transform: translateY(-27px) rotate(11deg) scale(1.1); }
  70% { transform: translateY(-12px) rotate(-6deg) scale(1.04); }
  88% { transform: translateY(2px) rotate(2deg) scale(0.99); }
  100% { transform: translateY(0) rotate(0) scale(1); }
}

@keyframes astra-bot-takeoff {
  0% { transform: translateY(0); }
  10% { transform: translateY(6px); }
  34% { transform: translateY(calc(-1 * var(--astra-flight-height))); }
  44% { transform: translateY(calc(-1 * var(--astra-flight-height) - 10px)); }
  55% { transform: translateY(calc(-1 * var(--astra-flight-height))); }
  84% { transform: translateY(0); }
  91% { transform: translateY(4px); }
  100% { transform: translateY(0); }
}

@keyframes astra-bot-impulse {
  0% { opacity: 0; transform: scale(0.55); }
  18% { opacity: 0.62; }
  100% { opacity: 0; transform: scale(1.46); }
}

@keyframes astra-bot-warpfield {
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.56) rotate(-8deg); }
  16% { opacity: 0.92; }
  55% { opacity: 0.7; transform: translate(-50%, -50%) scale(0.96) rotate(8deg); }
  100% { opacity: 0; transform: translate(-50%, -50%) scale(1.16) rotate(22deg); }
}

@keyframes astra-bot-flame {
  from { transform: scale(0.92, 0.76); opacity: 0.78; }
  to { transform: scale(1.04, 1.16); opacity: 1; }
}

@keyframes astra-bot-sputter {
  0% { transform: scaleY(1); opacity: 0.9; }
  9% { transform: scaleY(0.5); opacity: 0.7; }
  16% { transform: scaleY(0.16); opacity: 0.25; }
  23% { transform: scaleY(0.82); opacity: 0.9; }
  32% { transform: scaleY(0.3); opacity: 0.45; }
  41% { transform: scaleY(0.08); opacity: 0.15; }
  49% { transform: scaleY(0.55); opacity: 0.6; }
  58% { transform: scaleY(0.14); opacity: 0.2; }
  66% { transform: scaleY(0.38); opacity: 0.35; }
  76%, 100% { transform: scaleY(0); opacity: 0; }
}

@keyframes astra-bot-sputter-alert {
  0% { opacity: 0; }
  10% { opacity: 1; }
  20% { opacity: 0.2; }
  30% { opacity: 1; }
  42% { opacity: 0.2; }
  50% { opacity: 1; }
  62% { opacity: 0.15; }
  72% { opacity: 1; }
  86% { opacity: 0.25; }
  100% { opacity: 0; }
}

@keyframes astra-bot-wormhole {
  0% { opacity: 0; transform: scale(0.25) rotate(0deg); }
  14% { opacity: 1; transform: scale(0.95) rotate(60deg); }
  38% { opacity: 1; transform: scale(1.06) rotate(260deg); }
  58% { opacity: 0.9; transform: scale(0.88) rotate(440deg); }
  82% { opacity: 0.6; transform: scale(1.06) rotate(590deg); }
  100% { opacity: 0; transform: scale(0.3) rotate(660deg); }
}

@keyframes astra-bot-wormhole-dive {
  0% { transform: scale(1) rotate(0deg); opacity: 1; }
  18% { transform: scale(0.9) rotate(12deg); opacity: 1; }
  42% { transform: scale(0.14) rotate(120deg); opacity: 0.55; }
  56% { transform: scale(0.06) rotate(190deg); opacity: 0.22; }
  78% { transform: scale(0.92) rotate(-12deg); opacity: 0.85; }
  88% { transform: scale(1.06) rotate(3deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}

@keyframes astra-bot-ship {
  0% { opacity: 0; transform: translateY(14px) scale(0.55) rotate(-7deg); }
  12% { opacity: 1; transform: translateY(0) scale(1.05) rotate(-4deg); }
  28% { transform: translateY(0) scale(1) rotate(-7deg); }
  45% { transform: translateY(-2px) scale(1) rotate(4deg); }
  70% { transform: translateY(0) scale(1) rotate(-3deg); }
  86% { opacity: 1; transform: translateY(0) scale(1.02) rotate(0deg); }
  100% { opacity: 0; transform: translateY(14px) scale(0.5) rotate(5deg); }
}

@keyframes astra-bot-ship-ride {
  0% { transform: translateY(6px) rotate(-5deg); }
  20% { transform: translateY(1px) rotate(3deg); }
  45% { transform: translateY(-2px) rotate(-4deg); }
  70% { transform: translateY(0) rotate(2deg); }
  100% { transform: translateY(0) rotate(0deg); }
}

@keyframes astra-bot-blink-appear {
  0% { opacity: 0; transform: scale(1.22); filter: brightness(2.4); }
  35% { opacity: 1; transform: scale(1); filter: brightness(1.2); }
  100% { opacity: 1; transform: scale(1); filter: brightness(1); }
}

@keyframes astra-bot-blink-ring {
  0% { opacity: 0.95; transform: scale(0.25); }
  100% { opacity: 0; transform: scale(2); }
}

@keyframes astra-bot-weapon-swirl {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes astra-bot-weapon-reticle {
  0% { opacity: 0; transform: scale(1.5) rotate(-8deg); }
  10% { opacity: 0.95; transform: scale(1) rotate(0deg); }
  24% { opacity: 0.75; transform: scale(1) rotate(0deg); }
  38% { opacity: 0.3; transform: scale(0.76) rotate(16deg); }
  100% { opacity: 0; transform: scale(0.4) rotate(40deg); }
}

@keyframes astra-bot-weapon-impact {
  0% { opacity: 0; transform: scale(0.2) rotate(0deg); }
  12% { opacity: 1; transform: scale(1.12) rotate(10deg); }
  30% { opacity: 0.88; transform: scale(0.95) rotate(18deg); }
  100% { opacity: 0; transform: scale(1.65) rotate(38deg); }
}

@keyframes astra-bot-weapon-shard {
  0% { opacity: 0; transform: translate(0, 0) scale(0.4); }
  12% { opacity: 1; }
  60% { opacity: 0.8; }
  100% { opacity: 0; transform: translate(var(--shard-x, 40px), var(--shard-y, -20px)) scale(0.6); }
}

@keyframes astra-bot-weapon-beam {
  0% { opacity: 0; transform: rotate(var(--weapon-aim, 205deg)) scaleX(0.05); }
  10% { opacity: 1; transform: rotate(var(--weapon-aim, 205deg)) scaleX(1.05); }
  42% { opacity: 0.9; transform: rotate(var(--weapon-aim, 205deg)) scaleX(1); }
  100% { opacity: 0; transform: rotate(var(--weapon-aim, 205deg)) scaleX(0.7); }
}

@keyframes astra-bot-weapon-muzzle {
  0% { opacity: 0; transform: scale(0.3); }
  18% { opacity: 1; transform: scale(1.15); }
  100% { opacity: 0; transform: scale(1.4); }
}

@keyframes astra-bot-weapon-missile {
  0% { opacity: 0; transform: rotate(calc(var(--weapon-aim, 205deg) + var(--missile-delta, 0deg))) translateX(0) scaleX(0.3); }
  15% { opacity: 1; }
  65% { opacity: 1; }
  48% { transform: rotate(calc(var(--weapon-aim) + var(--missile-delta))) translateX(calc(var(--weapon-dist) * .48)) scaleX(1); }
  100% { opacity: 0; transform: rotate(var(--weapon-aim)) translateX(calc(var(--weapon-dist) - 18px)) scaleX(1); }
}

@keyframes astra-bot-weapon-burst {
  0% { opacity: 0; transform: translate(var(--weapon-ndx, 0px), var(--weapon-ndy, 0px)) scale(0.15); }
  26% { opacity: 1; transform: translate(0, 0) scale(0.55); }
  42% { opacity: 1; transform: translate(0, 0) scale(1); }
  60% { opacity: 0.85; transform: translate(0, 0) scale(1.35); }
  100% { opacity: 0; transform: translate(0, 0) scale(2.2); }
}

@keyframes astra-bot-weapon-burst-ring {
  0% { opacity: 0; transform: scale(0.25); }
  20% { opacity: 0.9; transform: scale(0.65); }
  100% { opacity: 0; transform: scale(1.55); }
}

@keyframes astra-bot-weapon-ring {
  0% { opacity: 0; transform: scale(0.22); }
  20% { opacity: 1; transform: scale(0.55); }
  66% { opacity: 0.65; transform: scale(1.5); }
  100% { opacity: 0; transform: scale(2.2); }
}

@keyframes astra-bot-weapon-void {
  0% { opacity: 0; transform: translate(var(--weapon-ndx, 0px), var(--weapon-ndy, 0px)) scale(0.1) rotate(0deg); }
  20% { opacity: 1; transform: translate(0, 0) scale(0.7) rotate(120deg); }
  42% { opacity: 1; transform: translate(0, 0) scale(1.05) rotate(260deg); }
  70% { opacity: 1; transform: translate(0, 0) scale(1.15) rotate(360deg); }
  100% { opacity: 0; transform: translate(0, 0) scale(0.05) rotate(520deg); }
}

@keyframes astra-bot-weapon-ward {
  0% { opacity: 0; transform: scale(0.5) rotate(-8deg); }
  18% { opacity: 1; transform: scale(1) rotate(0deg); }
  55% { opacity: 0.8; transform: scale(1.05) rotate(4deg); }
  100% { opacity: 0; transform: scale(1.12) rotate(0deg); }
}

@keyframes astra-bot-weapon-ghost {
  0% { opacity: 0; transform: scale(0.7); }
  15% { opacity: 0.9; transform: scale(1.03); }
  35% { opacity: 0.2; }
  50% { opacity: 0.8; transform: scale(0.98); }
  70% { opacity: 0.15; }
  85% { opacity: 0.65; }
  100% { opacity: 0; transform: scale(1.08); }
}

@keyframes astra-bot-weapon-drone {
  0% { opacity: 0; transform: translate(0, 0) scale(0.4); }
  15% { opacity: 1; }
  60% { opacity: 0.9; }
  100% {
    opacity: 0;
    transform: translate(
      calc(var(--weapon-dx, 40px) + var(--drone-dx, 0px)),
      calc(var(--weapon-dy, -20px) + var(--drone-dy, 0px))
    ) scale(1);
  }
}

@keyframes astra-bot-glitch {
  0%, 100% { transform: translate(0, 0) skewX(0deg); clip-path: inset(0 0 0 0); filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a)); }
  4% { transform: translate(-4px, 1px) skewX(-7deg); clip-path: inset(0 0 0 0); filter: drop-shadow(4px 0 0 rgba(255, 180, 84, 0.85)) drop-shadow(-4px 0 0 rgba(82, 217, 255, 0.85)); }
  8% { transform: translate(3px, -2px) skewX(5deg); clip-path: inset(26% 0 48% 0); filter: drop-shadow(0 0 13px var(--astra-glow-a)); }
  12% { transform: translate(-2px, 0) skewX(-3deg); clip-path: inset(0 0 0 0); filter: drop-shadow(3px 0 0 rgba(255, 180, 84, 0.7)) drop-shadow(-3px 0 0 rgba(82, 217, 255, 0.7)); }
  20% { transform: translate(4px, 1px) skewX(4deg); clip-path: inset(52% 0 14% 0); filter: drop-shadow(0 0 13px var(--astra-glow-a)); }
  24% { transform: translate(-1px, 0) skewX(0deg); clip-path: inset(0 0 0 0); filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a)); }
  48% { transform: translate(0, 0) skewX(0deg); clip-path: inset(0 0 0 0); filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a)); }
  52% { transform: translate(3px, 0) skewX(3deg); clip-path: inset(0 0 0 0); filter: drop-shadow(3px 0 0 rgba(255, 180, 84, 0.9)) drop-shadow(-3px 0 0 rgba(82, 217, 255, 0.9)); }
  56% { transform: translate(-3px, -1px) skewX(-4deg); clip-path: inset(38% 0 40% 0); filter: drop-shadow(0 0 13px var(--astra-glow-a)); }
  60% { transform: translate(0, 0) skewX(0deg); clip-path: inset(0 0 0 0); filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a)); }
  80% { transform: translate(2px, 0) skewX(2deg); clip-path: inset(0 0 0 0); filter: drop-shadow(2px 0 0 rgba(255, 180, 84, 0.7)) drop-shadow(-2px 0 0 rgba(82, 217, 255, 0.7)); }
  86% { transform: translate(-2px, 1px) skewX(-3deg); clip-path: inset(0 0 0 0); filter: drop-shadow(0 0 13px var(--astra-glow-a)); }
  92% { transform: translate(0, 0) skewX(0deg); clip-path: inset(0 0 0 0); filter: drop-shadow(0 7px 15px rgba(0, 11, 22, 0.32)) drop-shadow(0 0 13px var(--astra-glow-a)); }
}

@keyframes astra-bot-ripple {
  0% { transform: scale(0.42); opacity: 0; }
  16% { opacity: 0.82; }
  100% { transform: scale(2.7); opacity: 0; }
}

@keyframes astra-bot-spark {
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.4) rotate(0deg); }
  14% { opacity: 1; }
  100% {
    opacity: 0;
    transform: translate(calc(-50% + var(--astra-spark-dx, 0px)), calc(-50% + var(--astra-spark-dy, 0px))) scale(0.2) rotate(var(--astra-spark-spin, 90deg));
  }
}

@keyframes astra-bot-signal {
  0% { opacity: 0; stroke-dashoffset: 80; }
  22% { opacity: 0.9; }
  65% { opacity: 0.7; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dashoffset: 0; }
}

@keyframes astra-bot-emote {
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5) rotate(0deg); }
  16% { opacity: 1; }
  100% {
    opacity: 0;
    transform: translate(calc(-50% + var(--astra-emote-dx, 0px)), calc(-50% + var(--astra-emote-dy, 0px))) rotate(var(--astra-emote-spin, 0deg)) scale(1.05);
  }
}

@keyframes astra-bot-wake {
  0% { opacity: 0.2; transform: translateY(3px) scale(0.96, 0.94); }
  10% { opacity: 0.75; transform: translateY(-2px) scale(1.03, 1.02); }
  20% { opacity: 0.35; transform: translateY(1px) scale(0.99, 1); }
  32% { opacity: 0.95; transform: translateY(0) scale(1); }
  48% { opacity: 0.55; }
  62% { opacity: 1; }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes astra-bot-wake-scan {
  0% { opacity: 0; transform: translateY(0) scaleX(0.5); }
  22% { opacity: 0.9; }
  70% { opacity: 0.7; }
  100% { opacity: 0; transform: translateY(52px) scaleX(1); }
}

@keyframes astra-bot-sleepy-rig {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  30% { transform: translateY(3px) rotate(1.8deg); }
  55% { transform: translateY(4px) rotate(2.6deg); }
  80% { transform: translateY(2px) rotate(1.4deg); }
}

@keyframes astra-bot-sleepy-head {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  22% { transform: translate(0, 2px) rotate(5deg); }
  55% { transform: translate(1px, 4px) rotate(8deg); }
  80% { transform: translate(0, 2px) rotate(5deg); }
}

@keyframes astra-bot-sleepy-eye {
  0%, 8% { transform: scaleY(1); }
  26%, 82% { transform: scaleY(0.12); }
  94%, 100% { transform: scaleY(1); }
}

@keyframes astra-bot-sleepy-mouth {
  0%, 100% { transform: scale(1); opacity: 1; }
  30%, 80% { transform: scale(0.65, 0.55); opacity: 0.7; }
}

@keyframes astra-bot-holo {
  0% { clip-path: inset(100% 0 0 0); opacity: 0.35; }
  10% { clip-path: inset(82% 0 0 0); opacity: 0.6; }
  20% { clip-path: inset(68% 0 12% 0); opacity: 0.45; }
  32% { clip-path: inset(46% 0 6% 0); opacity: 0.9; }
  44% { clip-path: inset(30% 0 0 0); opacity: 0.55; }
  56% { clip-path: inset(14% 0 0 0); opacity: 1; }
  66% { clip-path: inset(4% 0 0 0); opacity: 0.7; }
  74%, 100% { clip-path: inset(0 0 0 0); opacity: 1; }
}

@keyframes astra-bot-holo-lines {
  0% { opacity: 0.85; transform: translateY(34%) scaleY(0.35); }
  16% { opacity: 0.35; transform: translateY(18%) scaleY(0.8); }
  30% { opacity: 0.8; transform: translateY(4%) scaleY(1); }
  44% { opacity: 0.25; transform: translateY(0); }
  60% { opacity: 0.6; }
  76% { opacity: 0.15; }
  100% { opacity: 0; transform: translateY(0); }
}

/* Idle calm: after a quiet spell the bot's always-on animations hold still so
   the skin costs almost nothing while the page is idle. Any input wakes it. */
.astra-bot[data-calm='true'],
.astra-bot[data-calm='true'] *,
.astra-bot[data-calm='true'] *::before,
.astra-bot[data-calm='true'] *::after {
  animation-play-state: paused !important;
}

/* A bored A7 gets to act out its daydreams: only the scene at hand runs. */
.astra-bot[data-calm='true'][data-bored]:not([data-bored='false']),
.astra-bot[data-calm='true'][data-bored]:not([data-bored='false']) *,
.astra-bot[data-calm='true'][data-bored]:not([data-bored='false']) *::before,
.astra-bot[data-calm='true'][data-bored]:not([data-bored='false']) *::after {
  animation-play-state: running !important;
}

/* The crew stays on duty even when the rest of the skin has gone quiet. */
.astra-bot[data-calm='true'][data-crew='true'],
.astra-bot[data-calm='true'][data-crew='true'] *,
.astra-bot[data-calm='true'][data-crew='true'] *::before,
.astra-bot[data-calm='true'][data-crew='true'] *::after {
  animation-play-state: running !important;
}

@media (prefers-reduced-motion: reduce) {
  .astra-crew[data-phase='deploy'] .astra-carrier { opacity: .94; }
  .astra-mini[data-ghost='true'] { visibility: hidden; }
  .astra-bot[data-crew='true'] .astra-bot__bubble { transition: visibility 0s 240ms !important; }
  .astra-bot[data-crew='true']:is(:hover, :focus-within, [data-open='true']) .astra-bot__bubble { transition-delay: 0s !important; }
  .astra-mark__orbit {
    animation: none;
  }

  body[data-dsh-astra-skin] .JZLxKW_card {
    animation: none !important;
  }

  .astra-bot {
    transition: none !important;
  }

  .astra-bot *,
  .astra-bot *::before,
  .astra-bot *::after {
    animation: none !important;
    transition: none !important;
  }

  .astra-bot__scan {
    display: none;
  }
}

@media (prefers-contrast: more) {
  body[data-dsh-astra-skin] {
    --astra-line: var(--dsw-alias-border-l3);
    --astra-line-strong: var(--dsw-alias-border-l4);
  }
}
`

    /**
     * Original orbital beacon used by the bundled icon and the empty-session
     * hero. It stays decorative: the page heading already names the screen.
     */
    function AstraMark({ size = 36 }) {
      const reactId = React.useId().replace(/[^a-zA-Z0-9_-]/g, '')
      const starId = 'astra-star-' + reactId
      const ringId = 'astra-ring-' + reactId
      return h(
        'svg',
        {
          className: 'astra-mark',
          width: size,
          height: size,
          viewBox: '0 0 64 64',
          fill: 'none',
          'aria-hidden': 'true',
          focusable: 'false'
        },
        h(
          'defs',
          null,
          h(
            'linearGradient',
            { id: starId, x1: 6, y1: 5, x2: 58, y2: 59, gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', stopColor: '#D6FBFF' }),
            h('stop', { offset: '.42', stopColor: '#5DE6FF' }),
            h('stop', { offset: '1', stopColor: '#3B8EF5' })
          ),
          h(
            'linearGradient',
            { id: ringId, x1: 4, y1: 22, x2: 60, y2: 43, gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', stopColor: '#61E7FF', stopOpacity: '.22' }),
            h('stop', { offset: '.5', stopColor: '#8BF4FF', stopOpacity: '.95' }),
            h('stop', { offset: '1', stopColor: '#6C8CFF', stopOpacity: '.28' })
          )
        ),
        h('circle', {
          cx: 32, cy: 32, r: 25.5, stroke: '#3CC7E8', strokeOpacity: '.25',
          strokeWidth: 0.8, strokeDasharray: '1 5', strokeLinecap: 'round'
        }),
        h(
          'g',
          { transform: 'rotate(-28 32 32)' },
          h(
            'g',
            { className: 'astra-mark__orbit' },
            h('ellipse', { cx: 32, cy: 32, rx: 29, ry: 10.5, stroke: 'url(#' + ringId + ')', strokeWidth: 1.8 }),
            h('circle', { cx: 59, cy: 32, r: 2.6, fill: '#FFC27A' }),
            h('circle', { cx: 8, cy: 32, r: 1.8, fill: '#55E4FF' })
          )
        ),
        h('path', {
          d: 'M32 6.5 37.1 26.9 57.5 32 37.1 37.1 32 57.5 26.9 37.1 6.5 32 26.9 26.9Z',
          fill: 'url(#' + starId + ')'
        }),
        h('path', {
          className: 'astra-mark__core',
          d: 'M32 18.5 35 29 45.5 32 35 35 32 45.5 29 35 18.5 32 29 29Z'
        }),
        h('circle', { cx: 32, cy: 32, r: 3.2, fill: '#F2FCFF' })
      )
    }

    function AstraHeroMark({ size }) {
      return h(
        'span',
        { className: 'astra-hero-mark' },
        h(AstraMark, { size: Math.max(30, size || 34) })
      )
    }

    function AstraBadge({ t, useInput }) {
      const phase = useInput(state => state.phase)
      const draftRev = useInput(state => state.draftRev)
      const wasSubmitting = React.useRef(false)
      const lastDraftRev = React.useRef(draftRev)
      React.useEffect(() => {
        const submitting = phase === 'sending' || phase === 'submitting' || phase === 'adjudicating'
        if (submitting && !wasSubmitting.current) emitLaunch()
        wasSubmitting.current = submitting
      }, [phase])
      React.useEffect(() => {
        if (draftRev === lastDraftRev.current) return
        lastDraftRev.current = draftRev
        const active = document.activeElement
        if (active === null || typeof active.closest !== 'function') return
        if (active.closest('.JZLxKW_card') === null) return
        emitTyping()
      }, [draftRev])
      const label = typeof t === 'function' ? t('badge') : 'ASTRA SKIN'
      return h(
        'div',
        { className: 'astra-badge', 'aria-hidden': 'true' },
        h('span', { className: 'astra-badge__star' }),
        h('span', { className: 'astra-badge__text' }, label)
      )
    }

    function fleetAlloy(id, coordinates = { x2: '22%', y2: '100%' }) {
      return h('linearGradient', { id, ...coordinates },
        h('stop', { offset: '0', stopColor: '#52778a' }),
        h('stop', { offset: '.24', stopColor: '#234659' }),
        h('stop', { offset: '.58', stopColor: '#0c2234' }),
        h('stop', { offset: '1', stopColor: '#040e18' }))
    }

    /**
     * Original vector navigator. Its CSS animations are state-driven through
     * the data-state attribute on the owning AstraBot element.
     */
    const AstraBotGraphic = React.memo(function AstraBotGraphic() {
      const reactId = React.useId().replace(/[^a-zA-Z0-9_-]/g, '')
      const shellId = 'astra-bot-shell-' + reactId
      const visorId = 'astra-bot-visor-' + reactId
      const eyeId = 'astra-bot-eye-' + reactId
      const faceId = 'astra-bot-face-' + reactId
      const auraId = 'astra-bot-aura-' + reactId
      const beamId = 'astra-bot-beam-' + reactId
      const flameId = 'astra-bot-flame-' + reactId
      const visorClipId = 'astra-bot-visor-clip-' + reactId
      return h(
        'svg',
        {
          className: 'astra-bot__svg',
          viewBox: '0 0 110 128',
          fill: 'none',
          'aria-hidden': 'true',
          focusable: 'false'
        },
        h(
          'defs',
          null,
          fleetAlloy(shellId, { x1: 22, y1: 15, x2: 88, y2: 105, gradientUnits: 'userSpaceOnUse' }),
          h(
            'linearGradient',
            { id: visorId, x1: 27, y1: 27, x2: 84, y2: 63, gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', stopColor: '#11344a' }),
            h('stop', { offset: '.46', stopColor: '#081e2f' }),
            h('stop', { offset: '1', stopColor: '#02090f' })
          ),
          h(
            'linearGradient',
            { id: eyeId, x1: 55, y1: 36, x2: 55, y2: 53, gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', stopColor: '#fbffff' }),
            h('stop', { offset: '.4', stopColor: '#c3f7ff' }),
            h('stop', { offset: '1', stopColor: 'var(--astra-bot-state)' })
          ),
          h(
            'radialGradient',
            { id: faceId, cx: 55, cy: 46, r: 30, gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', stopColor: 'var(--astra-bot-state)', stopOpacity: '.22' }),
            h('stop', { offset: '1', stopColor: 'var(--astra-bot-state)', stopOpacity: '0' })
          ),
          h(
            'radialGradient',
            { id: auraId, cx: 55, cy: 120, r: 41, gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', stopColor: 'var(--astra-bot-state)', stopOpacity: '.42' }),
            h('stop', { offset: '.55', stopColor: 'var(--astra-bot-state)', stopOpacity: '.11' }),
            h('stop', { offset: '1', stopColor: 'var(--astra-bot-state)', stopOpacity: '0' })
          ),
          h(
            'linearGradient',
            { id: beamId, x1: 55, y1: 100, x2: 55, y2: 122, gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', stopColor: 'var(--astra-bot-state)', stopOpacity: '.42' }),
            h('stop', { offset: '1', stopColor: 'var(--astra-bot-state)', stopOpacity: '0' })
          ),
          h(
            'linearGradient',
            { id: flameId, x1: 55, y1: 103, x2: 55, y2: 130, gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', stopColor: '#f7ffff' }),
            h('stop', { offset: '.26', stopColor: '#9af3ff' }),
            h('stop', { offset: '.56', stopColor: '#43d8ff' }),
            h('stop', { offset: '.82', stopColor: '#2b7dff', stopOpacity: '.6' }),
            h('stop', { offset: '1', stopColor: '#2b7dff', stopOpacity: '0' })
          ),
          h('clipPath', { id: visorClipId }, h('rect', { x: 26.5, y: 28.5, width: 57, height: 33.5, rx: 16.5 }))
        ),
        h('ellipse', { className: 'astra-bot__aura', cx: 55, cy: 120, rx: 41, ry: 12, fill: 'url(#' + auraId + ')' }),
        h('ellipse', { className: 'astra-bot__pad', cx: 55, cy: 121, rx: 28, ry: 5.2 }),
        h('ellipse', { className: 'astra-bot__pad astra-bot__pad--inner', cx: 55, cy: 121, rx: 16, ry: 2.8 }),
        h('path', { className: 'astra-bot__beam', d: 'M43 121 47 102H63L67 121Z', fill: 'url(#' + beamId + ')' }),
        h(
          'g',
          { className: 'astra-bot__flames' },
          h('path', {
            className: 'astra-bot__flame astra-bot__flame--left',
            d: 'M43.5 103C42 108 39 112 40 117C41 120 43 122 44 125C45 121 46.5 117 46.5 111C46.5 108 46 105 45.5 103Z',
            fill: 'url(#' + flameId + ')'
          }),
          h('path', {
            className: 'astra-bot__flame astra-bot__flame--core',
            d: 'M49.5 103C49 110 46 114 49.5 119C51.5 123 54 125 55 131C56 125 58.5 123 60.5 119C64 114 61 110 60.5 103Z',
            fill: 'url(#' + flameId + ')'
          }),
          h('path', {
            className: 'astra-bot__flame astra-bot__flame--right',
            d: 'M66.5 103C68 108 71 112 70 117C69 120 67 122 66 125C65 121 63.5 117 63.5 111C63.5 108 64 105 64.5 103Z',
            fill: 'url(#' + flameId + ')'
          })
        ),
        h(
          'g',
          { className: 'astra-bot__orbit' },
          h('ellipse', { cx: 55, cy: 59, rx: 49, ry: 18, transform: 'rotate(-16 55 59)' }),
          h('circle', { cx: 101.4, cy: 44.6, r: 2.1 }),
          h('circle', { cx: 8.6, cy: 73.4, r: 1.4 })
        ),
        h(
          'g',
          { className: 'astra-bot__rig' },
          h(
            'g',
            { className: 'astra-bot__antenna' },
            h('path', { className: 'astra-bot__antenna-line', d: 'M55 21V10' }),
            h('path', { className: 'astra-bot__antenna-diamond', d: 'M55 2.8 59.5 8 55 13.2 50.5 8Z' }),
            h('circle', { className: 'astra-bot__antenna-ember', cx: 55, cy: 8, r: 0.95 })
          ),
          h(
            'g',
            { className: 'astra-bot__signal' },
            h('path', { className: 'astra-bot__signal-arc', d: 'M43 7.5A12 12 0 0 1 67 7.5' }),
            h('path', { className: 'astra-bot__signal-arc', d: 'M38 6.5A17 17 0 0 1 72 6.5' }),
            h('path', { className: 'astra-bot__signal-arc', d: 'M33 5.5A22 22 0 0 1 77 5.5' })
          ),
          h('rect', { className: 'astra-bot__ear', x: 11, y: 36, width: 8, height: 19, rx: 4, fill: 'url(#' + shellId + ')' }),
          h('rect', { className: 'astra-bot__ear', x: 91, y: 36, width: 8, height: 19, rx: 4, fill: 'url(#' + shellId + ')' }),
          h('path', { className: 'astra-bot__ear-line', d: 'M15 41V50M95 41V50' }),
          h(
            'g',
            { className: 'astra-bot__head' },
            h('path', {
              className: 'astra-bot__shell',
              d: 'M35 19H75C85.5 19 92.5 26.2 92.5 37V47.5C92.5 59.7 81.4 68.8 68.5 71.5H41.5C28.6 68.8 17.5 59.7 17.5 47.5V37C17.5 26.2 24.5 19 35 19Z',
              fill: 'url(#' + shellId + ')'
            }),
            h('path', { className: 'astra-bot__shell-rim', d: 'M30.5 24.4C37.5 21 45 19.8 55 19.7' }),
            h('rect', {
              className: 'astra-bot__visor',
              x: 26.5, y: 28.5, width: 57, height: 33.5, rx: 16.5,
              fill: 'url(#' + visorId + ')'
            }),
            h('path', { className: 'astra-bot__visor-shine', d: 'M32.5 32.6C37.5 30.7 44 30.1 51 30.3' }),
            h(
              'g',
              { clipPath: 'url(#' + visorClipId + ')' },
              h('path', { className: 'astra-bot__glass-sheen', d: 'M62 28 79 28 58 62 41 62Z' }),
              h('path', { className: 'astra-bot__visor-grid', d: 'M28 44H83M28 51H83' }),
              h('ellipse', { className: 'astra-bot__face-glow', cx: 55, cy: 46, rx: 26, ry: 12, fill: 'url(#' + faceId + ')' }),
              h('rect', { className: 'astra-bot__scan', x: 29, y: 28, width: 10, height: 37, rx: 5 })
            ),
            h(
              'g',
              { className: 'astra-bot__eyeball' },
              h('rect', {
                className: 'astra-bot__eye', x: 40.2, y: 37.5, width: 8.2, height: 15, rx: 4.1,
                style: { fill: 'url(#' + eyeId + ')' }
              }),
              h('rect', {
                className: 'astra-bot__eye', x: 61.6, y: 37.5, width: 8.2, height: 15, rx: 4.1,
                style: { fill: 'url(#' + eyeId + ')' }
              }),
              h('rect', { className: 'astra-bot__eye-spark', x: 42.2, y: 40, width: 1.5, height: 3.4, rx: 0.75 }),
              h('rect', { className: 'astra-bot__eye-spark', x: 63.6, y: 40, width: 1.5, height: 3.4, rx: 0.75 })
            ),
            h(
              'g',
              { className: 'astra-bot__eye-arcs' },
              h('path', { d: 'M37.8 44.8C40.4 39 48.2 39 50.8 44.8' }),
              h('path', { d: 'M59.2 44.8C61.8 39 69.6 39 72.2 44.8' })
            ),
            h(
              'g',
              { className: 'astra-bot__heart-eyes' },
              h('path', {
                d: 'M44.3 42.6C41.8 39.5 37.2 40.5 38.2 44.7C39 48 44.3 51 44.3 51C44.3 51 49.6 48 50.4 44.7C51.4 40.5 46.8 39.5 44.3 42.6Z'
              }),
              h('path', {
                d: 'M65.7 42.6C63.2 39.5 58.6 40.5 59.6 44.7C60.4 48 65.7 51 65.7 51C65.7 51 71 48 71.8 44.7C72.8 40.5 68.2 39.5 65.7 42.6Z'
              })
            ),
            h(
              'g',
              { className: 'astra-bot__cheeks' },
              h('ellipse', { cx: 36, cy: 51.5, rx: 2.4, ry: 1.05 }),
              h('ellipse', { cx: 74, cy: 51.5, rx: 2.4, ry: 1.05 })
            ),
            h('path', { className: 'astra-bot__mouth', d: 'M51 54.5Q55 58 59 54.5' }),
            h('path', { className: 'astra-bot__done-mark', d: 'M42 47.5 51 55.5 68 38.5' })
          ),
          h('rect', { className: 'astra-bot__collar', x: 47.5, y: 68.2, width: 15, height: 8.2, rx: 4.1 }),
          h('rect', {
            className: 'astra-bot__arm astra-bot__arm--left', x: 22.5, y: 77.5, width: 7, height: 19, rx: 3.5,
            fill: 'url(#' + shellId + ')'
          }),
          h('rect', {
            className: 'astra-bot__arm astra-bot__arm--right', x: 80.5, y: 77.5, width: 7, height: 19, rx: 3.5,
            fill: 'url(#' + shellId + ')'
          }),
          h('path', {
            className: 'astra-bot__body',
            d: 'M42 75.5H68C73.5 75.5 78 79.5 78 85V90C78 97 71.5 102 63.5 103H46.5C38.5 102 32 97 32 90V85C32 79.5 36.5 75.5 42 75.5Z',
            fill: 'url(#' + shellId + ')'
          }),
          h('rect', { className: 'astra-bot__chest-plate', x: 45.5, y: 79.5, width: 19, height: 16, rx: 7, fill: 'url(#' + visorId + ')' }),
          h('circle', { className: 'astra-bot__chest-ring', cx: 55, cy: 87.2, r: 6.5 }),
          h('circle', { className: 'astra-bot__chest-core', cx: 55, cy: 87.2, r: 2.75 }),
          h('path', { className: 'astra-bot__chest-detail', d: 'M52 99.3H58' }),
          h(
            'g',
            { className: 'astra-bot__back' },
            h('path', {
              className: 'astra-bot__back-shell',
              d: 'M35 19H75C85.5 19 92.5 26.2 92.5 37V47.5C92.5 59.7 81.4 68.8 68.5 71.5H41.5C28.6 68.8 17.5 59.7 17.5 47.5V37C17.5 26.2 24.5 19 35 19Z',
              fill: 'url(#' + shellId + ')'
            }),
            h('path', { className: 'astra-bot__back-rim', d: 'M79.5 24.2C72.4 20.9 64.8 19.8 55 19.7' }),
            h('path', { className: 'astra-bot__back-ridge', d: 'M55 23V66' }),
            h('path', { className: 'astra-bot__back-vent', d: 'M39 54h10M39 58h10M61 54h10M61 58h10' }),
            h('path', { className: 'astra-bot__back-badge', d: 'M55 32 60 38 55 44 50 38Z' }),
            h('circle', { className: 'astra-bot__back-bolt', cx: 30.5, cy: 56, r: 1.2 }),
            h('circle', { className: 'astra-bot__back-bolt', cx: 79.5, cy: 56, r: 1.2 }),
            h('path', {
              className: 'astra-bot__back-body',
              d: 'M42 75.5H68C73.5 75.5 78 79.5 78 85V90C78 97 71.5 102 63.5 103H46.5C38.5 102 32 97 32 90V85C32 79.5 36.5 75.5 42 75.5Z',
              fill: 'url(#' + shellId + ')'
            }),
            h('path', { className: 'astra-bot__back-panel', d: 'M45 80H65C69 80 72 82.5 72 86V90C72 95 67.5 99 62 99.6H48C42.5 99 38 95 38 90V86C38 82.5 41 80 45 80Z' }),
            h('circle', { className: 'astra-bot__back-led', cx: 55, cy: 88, r: 2.2 }),
            h('path', { className: 'astra-bot__back-vent', d: 'M46 93h5M59 93h5M46 96h5M59 96h5' })
          )
        ),
        h(
          'g',
          { className: 'astra-bot__sparkles' },
          h('path', { d: 'M15.8 28 17.2 31.5 20.8 32.9 17.2 34.3 15.8 37.8 14.4 34.3 10.8 32.9 14.4 31.5Z' }),
          h('path', { d: 'M96 67 97.2 70.2 100.4 71.4 97.2 72.6 96 75.8 94.8 72.6 91.6 71.4 94.8 70.2Z' })
        ),
        h(
          'g',
          { className: 'astra-bot__attention', transform: 'translate(91 15)' },
          h('circle', { className: 'astra-bot__attention-disc', r: 9 }),
          h('path', { className: 'astra-bot__attention-bang', d: 'M0-4.5V0.8' }),
          h('circle', { className: 'astra-bot__attention-dot', cy: 4, r: 1.1 })
        )
      )
    })

    const BOT_CREW_SLOTS = [
      [],
      [[0, -84]],
      [[-56, -60], [56, -60]],
      [[-76, -36], [0, -88], [76, -36]],
      [[-88, -23], [-34, -80], [34, -80], [88, -23]],
      [[-99, -14], [-62, -68], [0, -93], [62, -68], [99, -14]]
    ]

    function ShotReticle({ weapon }) {
      const stop = React.useRef(null)
      React.useLayoutEffect(() => () => stop.current?.(), [weapon])
      return h('span', { className: 'astra-bot__weapon-reticle',
        onAnimationStart: () => { stop.current = astraSound.play('fire', weapon.volume, weapon) } })
    }

    const AstraMiniAvatar = React.memo(function AstraMiniAvatar() {
      const miniId = 'astra-mini-' + React.useId().replace(/[^a-zA-Z0-9_-]/g, '')
      return h(
        'svg',
        {
          className: 'astra-mini__svg',
          viewBox: '0 0 64 64',
          'aria-hidden': 'true',
          focusable: 'false'
        },
        h('defs', null, fleetAlloy(miniId)),
        h('path', { className: 'astra-mini__antenna-line', d: 'M32 18V8' }),
        h('path', { className: 'astra-mini__antenna', d: 'M32 2.5 37 7 32 11.5 27 7Z' }),
        h('rect', { className: 'astra-mini__ear', x: 3.5, y: 27, width: 7, height: 16, rx: 3.5 }),
        h('rect', { className: 'astra-mini__ear', x: 53.5, y: 27, width: 7, height: 16, rx: 3.5 }),
        h('rect', { className: 'astra-mini__shell', x: 8, y: 17, width: 48, height: 35, rx: 13, fill: 'url(#' + miniId + ')' }),
        h('path', { className: 'astra-mini__shell-rim', d: 'M14 24C20 19 27 18 33 18' }),
        h('rect', { className: 'astra-mini__visor', x: 14.5, y: 24, width: 35, height: 19, rx: 9.5 }),
        h('rect', { className: 'astra-mini__eye', x: 21, y: 28, width: 6.5, height: 10.5, rx: 3.25 }),
        h('rect', { className: 'astra-mini__eye', x: 36.5, y: 28, width: 6.5, height: 10.5, rx: 3.25 }),
        h('path', { className: 'astra-mini__mouth', d: 'M28 46Q32 49 36 46' })
      )
    })

    const AstraCarrier = React.memo(function AstraCarrier() {
      const reactId = React.useId().replace(/[^a-zA-Z0-9_-]/g, '')
      const hullId = 'astra-carrier-hull-' + reactId
      const glassId = 'astra-carrier-glass-' + reactId
      const engineId = 'astra-carrier-engine-' + reactId
      const alloy = 'url(#' + hullId + ')'
      const panel = (d, fill, stroke = 'none', strokeWidth = .7) => h('path', { d, fill, stroke, strokeWidth })
      const stripe = (d, stroke, width) => panel(d, 'none', stroke, width)
      const engine = (x, y, scale) => h('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + scale + ')' },
        panel('M-5-7H19V7H-5L-9 4V-4Z', alloy, '#6990ac'),
        stripe('M-2-5V5M3-5V5M8-5V5', '#07152b', 2),
        h('g', { className: 'astra-carrier__engine' },
          h('path', { className: 'astra-carrier__plume', d: 'M-8-5L-86 0-8 5Z', fill: 'url(#' + engineId + ')' }),
          stripe('M-9-4V4', '#caffff', 2.6)))
      const deck = side => h('g', { transform: side === 1 ? undefined : 'translate(0 100) scale(1 -1)' },
        panel('M111 39L64 9 29 5 50 19 61 36 44 40Z', alloy, '#92bbdb'),
        panel('M46 10L66 14 96 34 67 29Z', '#142842'),
        stripe('M44 9L67 13 88 27', '#79d9ed', 1.4),
        panel('M49 34L84 23H151L201 36 268 36 297 42 280 47H180L151 44 64 46Z', '#101f37', '#789eb9'),
        panel('M76 29L103 18 142 21 180 31 151 35 105 27Z', alloy, '#b2d7ec'),
        panel('M109 20L134 23 158 30 126 26Z', '#6aa4b8'),
        panel('M164 37L201 30 242 32 297 42 222 39 199 43Z', alloy, '#b5d5eb'),
        stripe('M178 40L209 44H274L286 42', '#64dfff', 1.2),
        stripe('M202 32L206 38M224 33L228 38M243 34L247 39', '#23364d', 1.6),
        engine(50,33,.82),
        panel('M57 26L80 24 113 32 102 41H57L49 37V30Z', alloy, '#93b7dc'),
        panel('M61 31H93L101 35 96 38H58Z', '#020e21', '#49607a'),
        h('path', { className: 'astra-carrier__bay', d: 'M61 35H95', stroke: '#8cefff', strokeWidth: 2 }),
        h('circle', { className: 'astra-carrier__light', cx: 65, cy: 13, r: 1.7 }))
      return h(
        'span',
        { className: 'astra-carrier', 'aria-hidden': 'true' },
        h(
          'svg',
          { className: 'astra-carrier__svg', viewBox: '0 0 300 100', fill: 'none', strokeLinejoin: 'round' },
          h(
            'defs',
            null,
            fleetAlloy(hullId),
            h(
              'linearGradient',
              { id: glassId, x1: 108, y1: 43, x2: 145, y2: 50, gradientUnits: 'userSpaceOnUse' },
              h('stop', { offset: '0', stopColor: '#1d6781' }),
              h('stop', { offset: '.55', stopColor: '#52bdd7' }),
              h('stop', { offset: '1', stopColor: '#e5fcff' })
            ),
            h(
              'linearGradient', { id: engineId },
              h('stop', { offset: '0', stopColor: '#5745ff', stopOpacity: 0 }),
              h('stop', { offset: '.67', stopColor: '#32afff', stopOpacity: .7 }),
              h('stop', { offset: '1', stopColor: '#edffff' })
            )
          ),
          deck(1), deck(-1), engine(33,50,1.2),
          panel('M41 42L108 36 163 38 226 50 163 62 108 64 41 58Z', alloy, '#83a8c7'),
          panel('M52 46L104 41 147 43 202 50 147 57 104 59 52 54Z', '#09182c', '#6389a3'),
          stripe('M52 50H199', '#00bde5', 1.4),
          panel('M85 50L113 37 154 40 179 50 154 60 113 63Z', alloy, '#9cbed4'),
          panel('M105 50L125 43 151 45 164 50 151 55 125 57Z', '#061828', '#5e99b7'),
          panel('M116 50L132 46 152 48 158 50 146 52 130 52Z', 'url(#' + glassId + ')'),
          stripe('M127 48H149', '#edffff', 1),
          stripe('M75 45L70 55M81 45L76 55M87 45L82 55', '#88d2df', 2),
          h('circle', { className: 'astra-carrier__light', cx: 191, cy: 50, r: 2, fill: '#caffff' })
        )
      )
    })

    function AstraCrew({ items, phase = 'idle', overflow = 0 }) {
      const count = Math.min(items.length, 5)
      if (count === 0 && phase === 'idle') return null
      const slots = BOT_CREW_SLOTS[count]
      return h(
        'span',
        { className: 'astra-crew', 'data-phase': phase, 'aria-hidden': 'true' },
        phase === 'idle' ? null : h(AstraCarrier),
        overflow > 0 ? h('span', { className: 'astra-crew__more' }, '+' + overflow) : null,
        items.slice(0, count).map((item, index) => {
          const x = slots[index][0]
          const y = slots[index][1]
          const badge = item.state === 'waiting' ? '!' : item.state === 'done' ? '\u2713' : item.state === 'error' ? '\u00d7' : ''
          return h(
            React.Fragment,
            { key: item.id },
            h('span', {
              className: 'astra-crew__link',
              style: {
                '--crew-delay': (520 + index * 130) + 'ms',
                '--crew-angle': Math.round(Math.atan2(y, x) * 180 / Math.PI) + 'deg',
                '--crew-reach': Math.max(18, Math.round(Math.hypot(x, y)) - 22) + 'px'
              }
            }),
            h(
              'span',
              {
                className: 'astra-mini',
                'data-state': item.state,
                'data-ghost': item.ghost ? 'true' : 'false',
                title: item.label,
                style: {
                  '--crew-x': x + 'px',
                  '--crew-y': y + 'px',
                  '--crew-back-x': (-x - 52) + 'px',
                  '--crew-back-y': (-y + 74) + 'px',
                  '--crew-delay': (520 + index * 130) + 'ms'
                }
              },
              h('span', { className: 'astra-mini__halo' }),
              h('span', { className: 'astra-mini__body' }, h(AstraMiniAvatar)),
              h('span', { className: 'astra-mini__badge' }, badge)
            )
          )
        })
      )
    }

    function AstraSoundIcon({ muted }) {
      return h(
        'svg',
        {
          className: 'astra-bot__sound-icon',
          viewBox: '0 0 16 16',
          width: 12,
          height: 12,
          fill: 'none',
          'aria-hidden': 'true',
          focusable: 'false'
        },
        h('path', {
          d: 'M2.4 6.1h2.2L7.2 3.9v8.2L4.6 9.9H2.4Z',
          fill: 'currentColor',
          stroke: 'currentColor',
          strokeWidth: 0.7,
          strokeLinejoin: 'round'
        }),
        muted
          ? h('path', {
              d: 'M9.7 6.1 13 9.9M13 6.1 9.7 9.9',
              stroke: 'currentColor',
              strokeWidth: 1.25,
              strokeLinecap: 'round'
            })
          : h('path', {
              d: 'M9.5 5.8c.7.7 1.1 1.3 1.1 2.2s-.4 1.5-1.1 2.2M11.4 4c1.2 1.1 1.9 2.4 1.9 4s-.7 2.9-1.9 4',
              stroke: 'currentColor',
              strokeWidth: 1.15,
              strokeLinecap: 'round'
            })
      )
    }

    function AstraBot({ t, state, reducedMotion, launchTick, typingTick, crew = [], mission, setShot, canvasFailed, ready, summaries }) {
      const rootRef = React.useRef(null)
      const buttonRef = React.useRef(null)
      const bubbleId = React.useId()
      const bubbleRef = React.useRef(null)
      const [open, setOpen] = React.useState(false)
      const [hopping, setHopping] = React.useState(false)
      const [launching, setLaunching] = React.useState(false)
      const [action, setAction] = React.useState('none')
      const [comboLabel, setComboLabel] = React.useState(null)
      const [showcase, setShowcase] = React.useState(false)
      const [hovered, setHovered] = React.useState(false)
      const [roam, setRoam] = React.useState(null)
      const [typingSpot, setTypingSpot] = React.useState(null)
      const [soundOn, setSoundOn] = React.useState(() => astraSound.isEnabled())
      const [calm, setCalm] = React.useState(false)
      const [typing, setTyping] = React.useState(false)
      const [boredom, setBoredom] = React.useState(null)
      const [boredSpot, setBoredSpot] = React.useState(null)
      const [travel, setTravel] = React.useState(null)
      const [weapon, setWeapon] = React.useState(null)
      const [encounter, setEncounter] = React.useState(null)
      const [volleyTick, setVolleyTick] = React.useState(0)
      const [burst, setBurst] = React.useState(null)
      const [emote, setEmote] = React.useState(null)
      const [waking, setWaking] = React.useState(false)
      const [crewGhosts, setCrewGhosts] = React.useState([])
      const [crewPhase, setCrewPhase] = React.useState('idle')
      const crewBefore = React.useRef([])
      const crewTimers = React.useRef(new Map())
      const crewWasActive = React.useRef(false)
      const crewPhaseTimer = React.useRef(0)
      const roamRef = React.useRef({ right: 10, bottom: 10 })
      const burstId = React.useRef(0)
      const burstTimer = React.useRef(0)
      const emoteId = React.useRef(0)
      const emoteTimer = React.useRef(0)
      const wakeTimer = React.useRef(0)
      const typingTimer = React.useRef(0)
      const travelTimer = React.useRef(0)
      const weaponTimer = React.useRef(0)
      const lastSpotRef = React.useRef(null)
      const wakeRef = React.useRef(null)
      const fallback = {
        botName: 'Astra navigator',
        botIdle: 'Ready for launch!',
        botWorking: 'On it!',
        botWaiting: 'Waiting for you!',
        botDone: 'All done — nice!',
        botLaunch: 'Warp engaged!',
        botShowcase: 'Combo showcase',
        botHint: 'Play combo show',
        botStopShowcase: 'Stop combo show',
        botSound: 'Sound effects',
        botMute: 'Mute sound',
        botUnmute: 'Enable sound',
        botVolley: 'Fire the armory'
      }
      const translate = typeof t === 'function' ? t : key => fallback[key] || key
      const watching = !!encounter && !typing && !launching && !showcase && !volleyTick && !crew.length
      const inFormation = crew.length > 0 || crewPhase !== 'idle'
      React.useLayoutEffect(() => {
        const bubble = bubbleRef.current
        const root = rootRef.current
        if (!bubble || !root) return
        const align = () => {
          const box = root.getBoundingClientRect()
          const x = box.left + bubble.offsetLeft
          const y = box.top + bubble.offsetTop
          const clamp = (pos, limit) => Math.max(12, Math.min(limit - 12, pos)) - pos
          bubble.style.setProperty('--bubble-x', clamp(x, window.innerWidth - bubble.offsetWidth) + 'px')
          bubble.style.setProperty('--bubble-y', (y < 12 && box.bottom + bubble.offsetHeight < window.innerHeight - 12
            ? box.bottom - y - 4 : clamp(y, window.innerHeight - bubble.offsetHeight)) + 'px')
        }
        root.addEventListener('focusin', align)
        root.addEventListener('transitionend', align)
        window.addEventListener('resize', align)
        align()
        return () => {
          root.removeEventListener('focusin', align)
          root.removeEventListener('transitionend', align)
          window.removeEventListener('resize', align)
        }
      }, [hovered, open, inFormation, crew.length, encounter, showcase])
      React.useLayoutEffect(() => {
        mission.current.blocked = typing || launching || showcase || !!volleyTick || !!weapon || !!boredom
        mission.current.anchor = () => {
          const rect = rootRef.current?.getBoundingClientRect()
          return rect && { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        }
        mission.current.onScene = setEncounter
        setShot(weapon && Number.isFinite(weapon.x) && !canvasFailed ? weapon : null)
      }, [mission, typing, launching, showcase, volleyTick, weapon, boredom, setShot, canvasFailed])

      const aimWeapon = (spec, volume) => {
        let dx = -180
        let dy = -120
        const rect = rootRef.current?.getBoundingClientRect()
        const cx = rect && rect.left + rect.width / 2
        const cy = rect && rect.top + rect.height * .43
        if (rect) {
          const tx = window.innerWidth * (0.1 + Math.random() * 0.72)
          const ty = window.innerHeight * (0.08 + Math.random() * 0.42)
          dx = Math.round(tx - cx)
          dy = Math.round(ty - cy)
          if (Math.hypot(dx, dy) < 160) {
            dx = cx > window.innerWidth / 2 ? -Math.min(220, cx - 36) : Math.min(220, window.innerWidth - cx - 36)
            dy = cy > window.innerHeight / 2 ? -90 : 90
          }
        }
        const dist = Math.max(120, Math.round(Math.hypot(dx, dy)))
        return {
          ...spec,
          volume,
          x: cx, y: cy,
          hit: { beam: 320, missile: 800, drone: 740, burst: 500, void: 570, ring: 480, ward: 470, ghost: 450 }[spec.kind],
          dx,
          dy,
          ndx: -dx,
          ndy: -dy,
          dist,
          angle: Math.round(Math.atan2(dy, dx) * 180 / Math.PI * 10) / 10
        }
      }

      React.useEffect(() => {
        setSoundOn(astraSound.isEnabled())
        return astraSound.subscribe(setSoundOn)
      }, [])

      React.useEffect(() => () => {
        if (burstTimer.current !== 0) clearTimeout(burstTimer.current)
        if (emoteTimer.current !== 0) clearTimeout(emoteTimer.current)
        if (wakeTimer.current !== 0) clearTimeout(wakeTimer.current)
        if (typingTimer.current !== 0) clearTimeout(typingTimer.current)
        if (travelTimer.current !== 0) clearTimeout(travelTimer.current)
        if (weaponTimer.current !== 0) clearTimeout(weaponTimer.current)
        if (crewPhaseTimer.current !== 0) clearTimeout(crewPhaseTimer.current)
        for (const timer of crewTimers.current.values()) clearTimeout(timer)
      }, [])

      const crewKey = crew.map(item => item.id + ':' + item.state).join('|')
      React.useEffect(() => {
        const before = crewBefore.current
        crewBefore.current = crew
        const liveIds = new Set(crew.map(item => item.id))
        const gone = before.filter(item => !liveIds.has(item.id))
        if (!reducedMotion && before.length && crew.length) {
          if (crew.some(item => !before.some(old => old.id === item.id))) astraSound.play('crewJoin', .46)
          if (gone.length) {
            astraSound.play('crewDock', .46)
            astraSound.scene('dock', .58, .46, 1.5)
          }
          if (crew.some(item => item.state === 'waiting' && before.some(old => old.id === item.id && old.state !== 'waiting'))) {
            astraSound.play('waiting', .45)
          }
        }
        if (gone.length === 0) return undefined
        setCrewGhosts(existing => [
          ...existing.filter(ghost => !gone.some(item => item.id === ghost.id)),
          ...gone.map(item => {
            const timing = summaries[item.id]?.projectionValues?.subagentTiming
            const state = timing?.lastTurnCompleted === true ? 'done' : timing?.lastTurnCompleted === false ? 'error' : 'returning'
            return { id: item.id, label: item.label, state, ghost: true }
          })
        ])
        for (const item of gone) {
          clearTimeout(crewTimers.current.get(item.id))
          const timer = setTimeout(() => {
            crewTimers.current.delete(item.id)
            setCrewGhosts(existing => existing.filter(ghost => ghost.id !== item.id))
          }, 2100)
          crewTimers.current.set(item.id, timer)
        }
        return undefined
      }, [crewKey])

      React.useEffect(() => {
        const active = crew.length > 0
        if (active === crewWasActive.current) return undefined
        crewWasActive.current = active
        if (crewPhaseTimer.current !== 0) clearTimeout(crewPhaseTimer.current)
        if (active) {
          setCrewPhase('deploy')
          if (!reducedMotion) {
            astraSound.play('crewDeploy', .46)
            astraSound.scene('deploy', .58, .42, 2.4)
          }
          crewPhaseTimer.current = setTimeout(() => {
            crewPhaseTimer.current = 0
            setCrewPhase('active')
          }, 2400)
        } else {
          setCrewPhase('return')
          if (!reducedMotion) {
            astraSound.play('crewReturn', .46)
            astraSound.scene('recall', .58, .42, 2.4)
          }
          crewPhaseTimer.current = setTimeout(() => {
            crewPhaseTimer.current = 0
            setCrewPhase('idle')
          }, 2400)
        }
        return undefined
      }, [crew.length])

      const previousState = React.useRef(state)
      React.useEffect(() => {
        const prior = previousState.current
        previousState.current = state
        if (prior === state) return
        if (state === 'waiting') astraSound.play('waiting')
        else if (state === 'done') {
          astraSound.play('done')
          spawnEmote('star')
        }
        /* A state change is worth showing: wake from idle calm so the
           waiting pulse, done check and star emote are never frozen. */
        if (wakeRef.current !== null) wakeRef.current(false)
      }, [state])

      React.useEffect(() => {
        if (action === 'love') spawnEmote('heart')
        else if (action === 'cheer' || action === 'stargaze') spawnEmote('star')
        else if (action === 'giggle') spawnEmote('note')
        else if (action === 'sleepy') spawnEmote('z')
      }, [action])

      /* Idle calm: the always-on SVG animations make the bot the biggest
       * renderer cost while nothing is happening. After a quiet spell we pause
       * them (and the automatic combo loop); any pointer, key, wheel, touch or
       * scroll input wakes the navigator again immediately. */
      React.useEffect(() => {
        if (reducedMotion) {
          setCalm(false)
          return undefined
        }
        if (showcase) {
          /* A showcase is an explicit performance: keep it lively. */
          setCalm(false)
          return undefined
        }
        const calmAfter = 6000
        let asleep = false
        let lastActive = Date.now()
        const wake = withCue => {
          lastActive = Date.now()
          if (asleep) {
            asleep = false
            setCalm(false)
            setWaking(true)
            if (withCue === true) astraSound.play('wake')
            if (wakeTimer.current !== 0) clearTimeout(wakeTimer.current)
            wakeTimer.current = setTimeout(() => {
              wakeTimer.current = 0
              setWaking(false)
            }, 520)
          }
        }
        wakeRef.current = wake
        const onInput = () => wake(true)
        const events = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll']
        for (const name of events) window.addEventListener(name, onInput, { capture: true, passive: true })
        const timer = setInterval(() => {
          if (!asleep && Date.now() - lastActive >= calmAfter) {
            asleep = true
            setCalm(true)
          }
        }, 1000)
        return () => {
          clearInterval(timer)
          for (const name of events) window.removeEventListener(name, onInput, { capture: true })
          if (wakeRef.current === wake) wakeRef.current = null
        }
      }, [reducedMotion, showcase])

      /* Boredom escalates only while the calm spell is still on. A scene
         briefly releases the animated parts, then settles back into calm. */
      React.useEffect(() => {
        if (watching || volleyTick || !calm || reducedMotion || showcase || typing || launching || hopping || crew.length > 0 ||
            state === 'waiting' || state === 'done' || open || hovered) {
          setBoredom(null)
          setBoredSpot(null)
          return undefined
        }
        let cancelled = false
        let timer = 0
        let settle = 0
        let sceneIndex = 0
        const wait = (ms, next) => {
          timer = setTimeout(() => {
            timer = 0
            if (!cancelled) next()
          }, ms)
        }
        const play = (steps, done) => {
          let index = 0
          const step = () => {
            if (cancelled) return
            if (index >= steps.length) {
              setAction('none')
              done()
              return
            }
            const name = steps[index]
            index += 1
            const duration = name === 'escape' ? 2000 : (BOT_ACTION_TIMES[name] || 1200)
            setAction(name)
            astraSound.play(name === 'escape' ? 'escape' : 'action:' + name, state === 'working' ? .18 : .55)
            settle = setTimeout(() => {
              settle = 0
              if (!cancelled) setAction('none')
            }, duration)
            wait(duration + 110, step)
          }
          step()
        }
        const playWeapons = done => {
          const pool = BOT_ARSENAL.slice().sort(() => Math.random() - 0.5).slice(0, 5)
          let index = 0
          const step = () => {
            if (cancelled) return
            if (index >= pool.length) {
              setWeapon(null)
              done()
              return
            }
            const spec = pool[index]
            index += 1
            setWeapon(aimWeapon(spec, state === 'working' ? .2 : .52))
            if (weaponTimer.current !== 0) clearTimeout(weaponTimer.current)
            weaponTimer.current = setTimeout(() => {
              weaponTimer.current = 0
              if (!cancelled) setWeapon(null)
            }, spec.ms)
            wait(spec.ms + 160, step)
          }
          step()
        }
        const finishScene = () => {
          setBoredom(null)
          setBoredSpot(null)
          sceneIndex = (sceneIndex + 1) % BOT_BORED_SCENES.length
          wait(BOT_BORED_SCENES[sceneIndex].pause, () => enterScene(BOT_BORED_SCENES[sceneIndex]))
        }
        const enterScene = scene => {
          setBoredom(scene.id)
          if (scene.id === 'escape') setBoredSpot({ right: -24, bottom: 72 })
          if (scene.id === 'weapons') playWeapons(finishScene)
          else play(scene.steps, finishScene)
        }
        wait(BOT_BORED_SCENES[0].pause, () => enterScene(BOT_BORED_SCENES[0]))
        return () => {
          cancelled = true
          clearTimeout(timer)
          clearTimeout(settle)
          if (weaponTimer.current !== 0) clearTimeout(weaponTimer.current)
          setBoredom(null)
          setBoredSpot(null)
          setWeapon(null)
          setAction('none')
        }
      }, [calm, reducedMotion, showcase, typing, launching, hopping, state, open, hovered, crew.length, volleyTick, watching])

      React.useEffect(() => {
        if (!open) return undefined
        const close = event => {
          const root = rootRef.current
          if (root !== null && !root.contains(event.target)) setOpen(false)
        }
        const onKey = event => {
          if (event.key !== 'Escape') return
          setOpen(false)
          const root = rootRef.current
          const active = document.activeElement
          if (root !== null && active !== null && root.contains(active) && typeof active.blur === 'function') {
            active.blur()
          }
        }
        document.addEventListener('pointerdown', close, true)
        document.addEventListener('keydown', onKey, true)
        return () => {
          document.removeEventListener('pointerdown', close, true)
          document.removeEventListener('keydown', onKey, true)
        }
      }, [open])

      React.useEffect(() => {
        if (!hopping) return undefined
        const timer = setTimeout(() => setHopping(false), 650)
        return () => clearTimeout(timer)
      }, [hopping])

      React.useEffect(() => {
        if (launchTick === 0) return undefined
        setLaunching(true)
        astraSound.play('warp')
        const timer = setTimeout(() => setLaunching(false), 1900)
        return () => clearTimeout(timer)
      }, [launchTick])

      React.useEffect(() => {
        if (typingTick === 0) return undefined
        setTyping(true)
        if (typingTimer.current !== 0) clearTimeout(typingTimer.current)
        typingTimer.current = setTimeout(() => {
          typingTimer.current = 0
          setTyping(false)
        }, 1500)
        return undefined
      }, [typingTick])

      React.useEffect(() => {
        if (watching || volleyTick || reducedMotion || calm || launching || hopping || showcase || typing || crew.length > 0 || state === 'waiting' || state === 'done') {
          setAction('none')
          return undefined
        }
        let timer
        let settle
        const play = () => {
          const combo = BOT_COMBOS[Math.floor(Math.random() * BOT_COMBOS.length)]
          let index = 0
          const step = () => {
            if (index >= combo.steps.length) {
              timer = setTimeout(play, 1600 + Math.random() * 1800)
              return
            }
            const name = combo.steps[index]
            index += 1
            const duration = BOT_ACTION_TIMES[name] || 1200
            setAction(name)
            astraSound.play('action:' + name, state === 'working' ? .18 : .55)
            settle = setTimeout(() => setAction('none'), duration)
            timer = setTimeout(step, duration + 90)
          }
          step()
        }
        timer = setTimeout(play, 2400)
        return () => {
          clearTimeout(timer)
          if (settle !== undefined) clearTimeout(settle)
        }
      }, [reducedMotion, calm, launching, hopping, showcase, state, typing, crew.length, volleyTick, watching])

      React.useEffect(() => {
        if (!watching || reducedMotion) return
        const reactions = {
          sky: ['telescope','stargaze'], anomaly: ['scan','glitch'],
          transit: ['glance','wave'], combat: ['power','ripple'],
          life: ['curious','love'], discovery: ['peek','holo']
        }
        const name = reactions[encounter.event.kind][encounter.peak ? 1 : 0]
        setAction(name)
        astraSound.play('action:' + name, .26)
        const timer = setTimeout(() => setAction('none'), BOT_ACTION_TIMES[name])
        return () => { clearTimeout(timer); setAction('none') }
      }, [watching, encounter, reducedMotion])

      React.useEffect(() => {
        if (!typing || reducedMotion || showcase || launching || hopping || state === 'waiting' || state === 'done') {
          return undefined
        }
        let timer
        let settle
        let index = Math.floor(Math.random() * BOT_TYPING_ACTIONS.length)
        const step = () => {
          const name = BOT_TYPING_ACTIONS[index % BOT_TYPING_ACTIONS.length]
          index += 1
          const duration = BOT_ACTION_TIMES[name] || 1200
          setAction(name)
          astraSound.play('action:' + name, state === 'working' ? .16 : .34)
          settle = setTimeout(() => setAction('none'), duration)
          timer = setTimeout(step, duration + 620)
        }
        timer = setTimeout(step, 180)
        return () => {
          clearTimeout(timer)
          if (settle !== undefined) clearTimeout(settle)
          setAction('none')
        }
      }, [typing, reducedMotion, showcase, launching, hopping, state])

      React.useEffect(() => {
        if (!showcase || reducedMotion) return undefined
        astraSound.play('showcaseStart')
        let comboIndex = 0
        let timer
        let settle
        const next = () => {
          const combo = BOT_COMBOS[comboIndex % BOT_COMBOS.length]
          setComboLabel(combo.label)
          let index = 0
          const step = () => {
            if (index >= combo.steps.length) {
              comboIndex += 1
              timer = setTimeout(next, 650)
              return
            }
            const name = combo.steps[index]
            index += 1
            const duration = BOT_ACTION_TIMES[name] || 1200
            setAction(name)
            astraSound.play('action:' + name, 0.9)
            settle = setTimeout(() => setAction('none'), duration)
            timer = setTimeout(step, duration + 80)
          }
          step()
        }
        setComboLabel(BOT_COMBOS[0].label)
        timer = setTimeout(next, 410)
        return () => {
          clearTimeout(timer)
          if (settle !== undefined) clearTimeout(settle)
        }
      }, [showcase, reducedMotion])

      React.useEffect(() => {
        if (reducedMotion) {
          setRoam(null)
          roamRef.current = { right: 10, bottom: 10 }
          return undefined
        }
        if (watching || volleyTick || calm || hovered || open || showcase || typing || inFormation) return undefined
        let timer
        const place = () => {
          const root = rootRef.current
          if (root !== null) {
            const edge = 12
            const maxRight = Math.max(edge, window.innerWidth - root.offsetWidth - edge)
            const maxBottom = Math.max(edge, window.innerHeight - root.offsetHeight - edge)
            const gutter = window.innerWidth / 2 - 572
            const wide = gutter >= root.offsetWidth + 48 && window.innerHeight >= 540
            let next = roamRef.current
            for (let attempt = 0; attempt < 6; attempt += 1) {
              const left = wide && Math.random() < .5
              const candidate = wide ? {
                right: (left ? window.innerWidth - 264 - gutter : 0) + 24 + Math.random() * (gutter - root.offsetWidth - 48),
                bottom: edge + Math.random() * Math.max(0, (left ? maxBottom - 100 : window.innerHeight * .45 - root.offsetHeight - edge))
              } : {
                right: edge + Math.random() * Math.max(0, maxRight - edge),
                bottom: edge + Math.random() * Math.max(0, maxBottom - edge)
              }
              if (Math.abs(candidate.right - next.right) + Math.abs(candidate.bottom - next.bottom) > 55) {
                next = candidate
                break
              }
            }
            roamRef.current = next
            setRoam({ right: Math.round(next.right), bottom: Math.round(next.bottom) })
          }
          timer = setTimeout(place, 3800 + Math.random() * 2200)
        }
        const onResize = () => {
          roamRef.current = { right: 10, bottom: 10 }
          setRoam(null)
        }
        timer = setTimeout(place, 3400 + Math.random() * 1200)
        window.addEventListener('resize', onResize)
        return () => {
          clearTimeout(timer)
          window.removeEventListener('resize', onResize)
        }
      }, [reducedMotion, calm, hovered, open, showcase, typing, inFormation, volleyTick, watching])

      React.useEffect(() => {
        if (!typing || reducedMotion) {
          setTypingSpot(null)
          return undefined
        }
        const place = () => {
          const root = rootRef.current
          if (root === null) return
          const composer = document.querySelector('.JZLxKW_card')
          if (composer === null) return
          const box = composer.getBoundingClientRect()
          if (box.width === 0 || box.height === 0) return
          const width = root.offsetWidth || 80
          const height = root.offsetHeight || 100
          const edge = 10
          const right = Math.round(Math.max(edge, Math.min(
            window.innerWidth - width - edge,
            window.innerWidth - box.right + 6
          )))
          const bottom = Math.round(Math.max(edge, Math.min(
            window.innerHeight - height - edge,
            window.innerHeight - box.top + 6
          )))
          setTypingSpot(spot => (
            spot !== null && spot.right === right && spot.bottom === bottom
              ? spot
              : { right, bottom }
          ))
        }
        place()
        const timer = setInterval(place, 300)
        return () => clearInterval(timer)
      }, [typing, reducedMotion])

      React.useEffect(() => {
        const root = rootRef.current
        if (reducedMotion || root === null) {
          root?.style.removeProperty('--astra-look-x')
          root?.style.removeProperty('--astra-look-y')
          return undefined
        }
        let frame = 0
        let lastEvent
        const aim = (clientX, clientY) => {
          const rect = root.getBoundingClientRect()
          const x = Math.max(-1, Math.min(1,
            (clientX - (rect.left + rect.width / 2)) / Math.max(150, window.innerWidth * 0.16)))
          const y = Math.max(-1, Math.min(1,
            (clientY - (rect.top + rect.height / 2)) / Math.max(110, window.innerHeight * 0.14)))
          root.style.setProperty('--astra-look-x', x.toFixed(2))
          root.style.setProperty('--astra-look-y', y.toFixed(2))
        }
        const update = () => {
          frame = 0
          if (lastEvent === undefined) return
          aim(lastEvent.clientX, lastEvent.clientY)
        }
        const onMove = event => {
          if (typing || watching || weapon) return
          lastEvent = event
          if (frame === 0) frame = requestAnimationFrame(update)
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        let typingInterval = 0
        if (weapon && weapon.x !== undefined) aim(weapon.x + weapon.dx, weapon.y + weapon.dy)
        else if (watching) aim(encounter.x, encounter.y)
        else if (typing) {
          const lookAtInput = () => {
            const composer = document.querySelector('.JZLxKW_card')
            if (composer === null) return
            const target = composer.getBoundingClientRect()
            if (target.width === 0 || target.height === 0) return
            aim(target.left + target.width / 2, target.top + target.height / 2)
          }
          lookAtInput()
          typingInterval = setInterval(lookAtInput, 260)
        }
        return () => {
          window.removeEventListener('pointermove', onMove)
          if (frame !== 0) cancelAnimationFrame(frame)
          if (typingInterval !== 0) clearInterval(typingInterval)
          root.style.removeProperty('--astra-look-x')
          root.style.removeProperty('--astra-look-y')
        }
      }, [reducedMotion, typing, encounter, watching, weapon])

      const stateLabel = translate(
        showcase
          ? 'botShowcase'
          : 'bot' + state[0].toUpperCase() + state.slice(1)
      ) + (showcase && comboLabel !== null ? ' · ' + translate(comboLabel) : '')
      const name = translate('botName')
      const label = name + ' · ' + stateLabel
      const toggleSound = event => {
        event.stopPropagation()
        if (soundOn) {
          astraSound.play('mute')
          astraSound.setEnabled(false)
        } else {
          astraSound.setEnabled(true)
          astraSound.play('unmute')
        }
      }
      const spawnBurst = () => {
        if (reducedMotion) return
        const count = 10
        const parts = []
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55
          const distance = 24 + Math.random() * 22
          parts.push({
            dx: Math.round(Math.cos(angle) * distance * 10) / 10,
            dy: Math.round(Math.sin(angle) * distance * 10) / 10,
            spin: Math.round((Math.random() - 0.5) * 240),
            delay: Math.round(Math.random() * 60),
            size: Math.round((5 + Math.random() * 5) * 10) / 10
          })
        }
        burstId.current += 1
        const id = burstId.current
        setBurst({ id, parts })
        if (burstTimer.current !== 0) clearTimeout(burstTimer.current)
        burstTimer.current = setTimeout(() => {
          burstTimer.current = 0
          setBurst(current => (current !== null && current.id === id ? null : current))
        }, 900)
      }
      const spawnEmote = kind => {
        if (reducedMotion) return
        const glyphs = { heart: '\u2665', star: '\u2726', note: '\u266a', z: 'z' }
        const count = kind === 'heart' ? 5 : kind === 'star' ? 6 : kind === 'z' ? 3 : 5
        const parts = []
        for (let i = 0; i < count; i += 1) {
          const spread = count === 1 ? 0 : i / (count - 1) - 0.5
          parts.push({
            kind,
            glyph: glyphs[kind] || glyphs.star,
            dx: Math.round((spread * (kind === 'z' ? 22 : 46) + (Math.random() - 0.5) * 8) * 10) / 10,
            dy: Math.round(-(kind === 'z' ? 34 + i * 8 + Math.random() * 10 : 26 + Math.random() * 24) * 10) / 10,
            spin: Math.round((Math.random() - 0.5) * 70),
            delay: kind === 'z' ? i * 320 : Math.round(Math.random() * 120),
            size: Math.round((kind === 'star' ? 9 + Math.random() * 5 : kind === 'z' ? 11 + i * 3 : 12 + Math.random() * 5) * 10) / 10
          })
        }
        emoteId.current += 1
        const id = emoteId.current
        setEmote({ id, parts })
        if (emoteTimer.current !== 0) clearTimeout(emoteTimer.current)
        emoteTimer.current = setTimeout(() => {
          emoteTimer.current = 0
          setEmote(current => (current !== null && current.id === id ? null : current))
        }, kind === 'z' ? 2500 : 1600)
      }
      const botSpot = inFormation ? null : typing && typingSpot !== null
        ? typingSpot
        : (boredSpot !== null ? boredSpot : roam)
      const crewView = [
        ...crew.slice(0, 5),
        ...crewGhosts
          .filter(ghost => !crew.some(item => item.id === ghost.id))
          .slice(0, Math.max(0, 5 - crew.length))
      ]

      React.useEffect(() => {
        const spot = botSpot
        const previous = lastSpotRef.current
        lastSpotRef.current = spot == null ? null : spot
        if (reducedMotion || spot == null) return undefined
        const from = previous == null ? { right: 10, bottom: 10 } : previous
        const distance = Math.hypot(spot.right - from.right, spot.bottom - from.bottom)
        if (distance < 110) return undefined
        if (travelTimer.current !== 0) clearTimeout(travelTimer.current)
        const style = BOT_TRAVELS[Math.floor(Math.random() * BOT_TRAVELS.length)]
        setTravel(style)
        const cue = BOT_TRAVEL_CUES[style]
        if (cue !== undefined) astraSound.play(cue, 0.62)
        travelTimer.current = setTimeout(() => {
          travelTimer.current = 0
          setTravel(null)
        }, BOT_TRAVEL_TIMES[style] || 1300)
        return undefined
      }, [botSpot, reducedMotion])

      React.useEffect(() => {
        if (!volleyTick) return undefined
        if (reducedMotion || showcase || typing || launching) {
          setVolleyTick(0)
          return undefined
        }
        let cancelled = false
        let timer = 0
        let index = 0
        const pool = BOT_ARSENAL.slice().sort(() => Math.random() - 0.5).slice(0, 5)
        const step = () => {
          if (cancelled) return
          if (index >= pool.length) {
            setWeapon(null)
            setVolleyTick(0)
            return
          }
          const spec = pool[index]
          index += 1
          setWeapon(aimWeapon(spec, .72))
          if (weaponTimer.current !== 0) clearTimeout(weaponTimer.current)
          weaponTimer.current = setTimeout(() => {
            weaponTimer.current = 0
            if (!cancelled) setWeapon(null)
          }, spec.ms)
          timer = setTimeout(step, spec.ms + 160)
        }
        step()
        return () => {
          cancelled = true
          clearTimeout(timer)
          if (weaponTimer.current !== 0) clearTimeout(weaponTimer.current)
          setWeapon(null)
        }
      }, [volleyTick, reducedMotion, showcase, typing, launching])

      return h(
        'div',
        {
          className: 'astra-bot',
          ref: rootRef,
          style: botSpot === null ? undefined : { right: botSpot.right + 'px', bottom: botSpot.bottom + 'px' },
          'data-state': state,
          'data-open': open ? 'true' : 'false',
          'data-hop': hopping ? 'true' : 'false',
          'data-launch': launching ? 'true' : 'false',
          'data-showcase': showcase ? 'true' : 'false',
          'data-calm': calm && !weapon && !watching ? 'true' : 'false',
          'data-watch': watching ? 'true' : 'false',
          'data-wake': waking ? 'true' : 'false',
          'data-typing': typing ? 'true' : 'false',
          'data-bored': boredom === null ? 'false' : boredom,
          'data-travel': travel === null ? 'false' : travel,
          'data-weapon': weapon === null ? 'false' : weapon.id,
          'data-weapon-kind': weapon === null ? 'false' : weapon.kind,
          'data-crew': inFormation ? 'true' : 'false',
          'data-crew-phase': crewPhase,
          'data-action': action
        },
        h('span', {
          key: 'warpfield-' + launchTick,
          className: 'astra-bot__warpfield',
          'aria-hidden': 'true'
        }),
        h(
          'span',
          { className: 'astra-bot__ripple', 'aria-hidden': 'true' },
          h('span', { className: 'astra-bot__ring' }),
          h('span', { className: 'astra-bot__ring' }),
          h('span', { className: 'astra-bot__ring' })
        ),
        h('span', { className: 'astra-bot__holo', 'aria-hidden': 'true' }),
        h(AstraCrew, { items: crewView, phase: crewPhase, overflow: crew.length - crewView.length }),
        state === 'working' && !watching && !weapon && !launching && !typing && !boredom && action === 'none' && !travel && !reducedMotion
          ? h('svg', { className: 'astra-console', viewBox: '0 0 80 30', fill: 'none', 'aria-hidden': true },
            h('path', { d: 'M2 16H14L18 12 24 22 29 5 33 19 37 14H50L55 8 60 21 65 16H78' }),
            h('path', { d: 'M5 26H75M8 4H20M62 4H75', opacity: .6 })) : null,
        h('span', { className: 'astra-bot__barrier', 'aria-hidden': 'true' }),
        h('span', { className: 'astra-bot__wormhole', 'aria-hidden': 'true' }),
        h('span', { className: 'astra-bot__ship', 'aria-hidden': 'true' }),
        weapon === null || (Number.isFinite(weapon.x) && !canvasFailed) ? null : h(
          'span',
          {
            key: 'weapon-' + volleyTick + '-' + weapon.id,
            className: 'astra-bot__weapon astra-bot__weapon--' + weapon.kind,
            style: {
              '--weapon-hue': String(weapon.hue),
              '--weapon-hit': weapon.hit + 'ms',
              '--weapon-aim': (weapon.angle === undefined ? 205 : weapon.angle) + 'deg',
              '--weapon-dx': (weapon.dx || 0) + 'px',
              '--weapon-dy': (weapon.dy || 0) + 'px',
              '--weapon-ndx': (weapon.ndx || 0) + 'px',
              '--weapon-ndy': (weapon.ndy || 0) + 'px',
              '--weapon-dist': (weapon.dist || 176) + 'px'
            },
            'aria-hidden': 'true'
          },
          h('span', { className: 'astra-bot__weapon-beam' }),
          h('span', { className: 'astra-bot__weapon-core' }),
          h('span', { className: 'astra-bot__weapon-ring' }),
          h('span', { className: 'astra-bot__weapon-orb' }),
          h('span', { className: 'astra-bot__weapon-ward' }),
          h(
            'span',
            { className: 'astra-bot__weapon-missiles' },
            h('i'), h('i'), h('i'), h('i'), h('i')
          ),
          h(ShotReticle, { weapon }),
          h('span', { className: 'astra-bot__weapon-impact',
            onAnimationStart: () => astraSound.play(BOT_WEAPON_CUES[weapon.kind], weapon.volume, weapon) }),
          h(
            'span',
            { className: 'astra-bot__weapon-shards' },
            [[52, 0], [26, 45], [-26, 45], [-52, 0], [-26, -45], [26, -45]].map((point, index) => h('i', {
              key: index,
              style: {
                '--shard-x': point[0] + 'px',
                '--shard-y': point[1] + 'px',
                '--shard-delay': (index * 28) + 'ms'
              }
            }))
          )
        ),
        burst === null ? null : h(
          'span',
          { className: 'astra-bot__burst', key: 'burst-' + burst.id, 'aria-hidden': 'true' },
          burst.parts.map((part, index) => h('span', {
            key: index,
            className: 'astra-bot__spark',
            style: {
              '--astra-spark-dx': part.dx + 'px',
              '--astra-spark-dy': part.dy + 'px',
              '--astra-spark-spin': part.spin + 'deg',
              '--astra-spark-delay': part.delay + 'ms',
              '--astra-spark-size': part.size + 'px'
            }
          }))
        ),
        emote === null ? null : h(
          'span',
          { className: 'astra-bot__emotes', key: 'emote-' + emote.id, 'aria-hidden': 'true' },
          emote.parts.map((part, index) => h('span', {
            key: index,
            className: 'astra-bot__emote-item astra-bot__emote-item--' + part.kind,
            style: {
              '--astra-emote-dx': part.dx + 'px',
              '--astra-emote-dy': part.dy + 'px',
              '--astra-emote-spin': part.spin + 'deg',
              '--astra-emote-delay': part.delay + 'ms',
              '--astra-emote-size': part.size + 'px'
            }
          }, part.glyph))
        ),
        h(
          'button',
          {
            ref: buttonRef,
            type: 'button',
            className: 'astra-bot__button',
            'aria-label': label,
            'aria-expanded': open,
            'aria-controls': bubbleId,
            onPointerEnter: () => setHovered(true),
            onPointerLeave: () => setHovered(false),
            onDoubleClick: () => {
              if (reducedMotion) return
              setOpen(false)
              setHopping(false)
              if (showcase) {
                astraSound.play('showcaseStop')
                setShowcase(false)
                setAction('none')
              } else {
                setShowcase(true)
              }
            },
            onClick: event => {
              const next = !open
              setOpen(next)
              setHopping(true)
              /* The second click of a double-click (detail === 2) stays quiet
                 so a double-click only adds the showcase cue, not open+close. */
              const detail = event !== undefined && event !== null && typeof event.detail === 'number'
                ? event.detail
                : 1
              if (detail <= 1) {
                astraSound.play(next ? 'open' : 'close')
                spawnBurst()
              }
            }
          },
          h(AstraBotGraphic, { key: launchTick })
        ),
        h(
          'span',
          {
            id: bubbleId,
            ref: bubbleRef,
            className: 'astra-bot__bubble',
            onPointerEnter: () => setHovered(true),
            onPointerLeave: () => setHovered(false)
          },
          h(
            'span',
            { className: 'astra-bot__bubble-head' },
            h('span', { className: 'astra-bot__bubble-dot' }),
            h('span', { className: 'astra-bot__bubble-name' }, name),
            h('span', { className: 'astra-bot__bubble-code' }, 'A7'),
            h(
              'button',
              {
                type: 'button',
                className: 'astra-bot__bubble-sound',
                'aria-label': translate('botSound'),
                'aria-pressed': soundOn,
                title: translate(soundOn ? 'botMute' : 'botUnmute'),
                onClick: toggleSound
              },
              h(AstraSoundIcon, { muted: !soundOn })
            )
          ),
          h(
            'span',
            {
              className: 'astra-bot__bubble-status',
              role: 'status',
              'aria-live': 'polite',
              'aria-atomic': 'true'
            },
            stateLabel + (encounter ? ' · ' + (translate('voyage') === '深空事件' ? encounter.event.name : encounter.event.id) : '')
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'astra-bot__bubble-action',
              'aria-pressed': showcase,
              onClick: event => {
                event.stopPropagation()
                setOpen(false)
                setHopping(false)
                if (showcase) {
                  astraSound.play('showcaseStop')
                  setShowcase(false)
                  setAction('none')
                } else {
                  setShowcase(true)
                }
              }
            },
            translate(showcase ? 'botStopShowcase' : 'botHint')
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'astra-bot__bubble-volley',
              disabled: reducedMotion,
              onClick: event => {
                event.stopPropagation()
                setOpen(false)
                setHopping(false)
                if (showcase) {
                  astraSound.play('showcaseStop')
                  setShowcase(false)
                  setAction('none')
                }
                setVolleyTick(tick => tick + 1)
                event.currentTarget?.blur?.()
              }
            },
            translate('botVolley')
          ),
          h('button', {
            className: 'astra-bot__bubble-volley', type: 'button',
            disabled: !ready || reducedMotion || (!encounter && (showcase || launching || typing || !!volleyTick || !!weapon || !!boredom)),
            onClick: event => {
              event.stopPropagation()
              if (encounter) mission.current.api?.end()
              else if (!mission.current.api?.start(true)) return
              setOpen(false)
              setHopping(false)
              event.currentTarget?.blur?.()
            }
          }, translate(encounter ? 'stopVoyage' : 'voyage')),
          !crew.length ? null : h('span', { className: 'astra-manifest' },
            h('strong', null, translate('fleet') + ' · ' + crew.length),
            crew.slice(0,5).map(member => h('span', { key: member.id, title: member.label },
              (member.state === 'waiting' ? '! ' : '› ') + member.label))
          )
        )
      )
    }

    function AstraOverlay({ t, useSessions, useSessionStatus, useMediaQuery }) {
      const activeSessionId = useSessions(state => {
        for (const session of Object.values(state.byId)) {
          if ((session.retainedBy?.mainView ?? 0) > 0) return session.id
        }
        return undefined
      })
      const status = useSessionStatus(snapshot =>
        activeSessionId === undefined ? undefined : snapshot.get(activeSessionId)
      )
      const sessionsById = useSessions(state => state.byId)
      const statusMap = useSessionStatus(snapshot => snapshot)
      const crew = []
      if (activeSessionId !== undefined && statusMap !== undefined && typeof statusMap.get === 'function') {
        for (const child of Object.values(sessionsById || {})) {
          if (child.parentId !== activeSessionId) continue
          if (child.origin !== 'subagent' || child.removed === true) continue
          const childStatus = statusMap.get(child.id)
          const childWaiting = childStatus?.pendingInteraction !== undefined
          const childRunning = childStatus?.running ?? child.running === true
          if (!childWaiting && !childRunning) continue
          crew.push({
            id: child.id,
            label: child.displayTitle || child.title || 'A7 subagent',
            state: childWaiting ? 'waiting' : 'working'
          })
        }
      }
      const running = status?.running === true
      const waiting = status?.pendingInteraction !== undefined
      const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
      const [celebrating, setCelebrating] = React.useState(false)
      const [launchTick, setLaunchTick] = React.useState(0)
      const [typingTick, setTypingTick] = React.useState(0)
      const previous = React.useRef({ id: activeSessionId, running })

      React.useEffect(() => {
        const launchListener = () => setLaunchTick(tick => tick + 1)
        const typingListener = () => setTypingTick(tick => tick + 1)
        launchListeners.add(launchListener)
        typingListeners.add(typingListener)
        return () => {
          launchListeners.delete(launchListener)
          typingListeners.delete(typingListener)
        }
      }, [])

      React.useEffect(() => {
        const prior = previous.current
        previous.current = { id: activeSessionId, running }
        if (prior.id !== activeSessionId) {
          setCelebrating(false)
          return undefined
        }
        if (running) {
          setCelebrating(false)
          return undefined
        }
        if (prior.running) {
          setCelebrating(true)
          const timer = setTimeout(() => setCelebrating(false), 2800)
          return () => clearTimeout(timer)
        }
        return undefined
      }, [activeSessionId, running])

      const state = waiting ? 'waiting' : running ? 'working' : celebrating ? 'done' : 'idle'
      const mission = React.useRef({})
      const [shot, setShot] = React.useState(null)
      const stage = useExpedition({ reducedMotion, state, fleet: crew.length > 0, mission })
      const [canvasFailed, setCanvasFailed] = React.useState(false)
      const cometPass = event => {
        if (!reducedMotion && event.animationName === 'astra-pass' && state !== 'waiting') {
          astraSound.play('comet', running ? .11 : .2)
        }
      }
      return h(
        React.Fragment,
        null,
        !reducedMotion && h('canvas', { ref: stage.sky, className: 'astra-sky', hidden: true, 'aria-hidden': true }),
        !reducedMotion && h('canvas', { ref: stage.traffic, className: 'astra-traffic', 'aria-hidden': true }),
        shot && !reducedMotion ? h(AstraShot, { key: shot.id, weapon: shot, onFailure: setCanvasFailed }) : null,
        h('div', { className: 'astra-vignette', 'data-signal': state, 'aria-hidden': 'true' },
          h('span', { className: 'astra-stardust' }, [0,1,2,3].map(id => h('span', {
            key: id, className: 'astra-comet',
            onAnimationStart: cometPass,
            onAnimationIteration: cometPass
          })))),
        h(AstraBot, { t, state, reducedMotion, launchTick, typingTick, crew, mission, setShot, canvasFailed, ready: stage.ready, summaries: sessionsById })
      )
    }

    function installGlobalSkin() {
      if (typeof document === 'undefined') return () => {}
      const body = document.body
      if (!body) return () => {}
      const hadAttribute = body.hasAttribute(ATTR)
      const oldStyle = document.getElementById(STYLE_ID)
      body.setAttribute(ATTR, '')
      if (oldStyle) oldStyle.remove()
      const style = document.createElement('style')
      style.id = STYLE_ID
      style.setAttribute('data-dsh-astra-skin-style', '')
      let sky
      try {
        sky = renderSky()
      } catch {
        // Restricted canvas export should leave the vector planet intact.
        sky = { world: '', nebula: '' }
      }
      const { world, nebula } = sky
      style.textContent = CSS.replaceAll('ASTRA_WORLD_TEXTURE', encodeURIComponent(world)) +
        (nebula ? `body[data-dsh-astra-skin] { --astra-nebula: url("${nebula}"); }` : '')
      document.head.appendChild(style)
      return () => {
        style.remove()
        if (!hadAttribute) body.removeAttribute(ATTR)
      }
    }

    function apply(ctx) {
      ctx.effect(
        () => ctx.locale.register(LOCALE_NS, LOCALES),
        'astra-skin: locale dictionaries'
      )
      ctx.effect(
        () => ctx.theme.overrideTokens('@local/astra-skin', TOKENS),
        'astra-skin: semantic color tokens'
      )
      ctx.effect(installGlobalSkin, 'astra-skin: global stylesheet and scope marker')
      ctx.effect(() => astraSound.install(), 'astra-skin: procedural sound effects')

      ctx.slots.inject('shell.overlay', () =>
        ctx.slots.register(
          { name: 'shell.overlay', id: 'astra-skin.vignette', order: -10, locale: LOCALE_NS },
          AstraOverlay
        )
      )
      ctx.slots.inject('conversation.composer.dock', () =>
        ctx.slots.register(
          {
            name: 'conversation.composer.dock',
            id: 'astra-skin.badge',
            order: 40,
            locale: LOCALE_NS
          },
          AstraBadge
        )
      )
      ctx.slots.inject('conversation.hero.brand.mark', () =>
        ctx.slots.register(
          { name: 'conversation.hero.brand.mark' },
          AstraHeroMark
        )
      )
    }

    return {
      inject: ['theme', 'slots', 'locale', 'uiSession.sessionStatus'],
      apply
    }
  }
})

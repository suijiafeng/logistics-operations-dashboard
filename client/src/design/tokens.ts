/** DOM 与 Canvas 共用的设计变量；在应用挂载前安装对应 CSS 自定义属性。 */
// 深蓝底、较亮的业务区域与清晰的地图填色形成层次，避免整屏落在同一蓝灰明度。
// 青色表示选中或追踪，琥珀表示关注，红色表示需要处理。
export const COLORS = {
  canvas: '#0e203a', panel: '#17365a', header: '#245588', elevated: '#22476c',
  track: '#274b70', border: '#365e85', hover: '#255681', selected: '#1b4b73',
  text: '#e8f2ff', heading: '#ffffff', secondary: '#c4d8ee', tertiary: '#a2bdd9',
  accent: '#36c5ff', accentText: '#6ad9ff', accentValue: '#63d9ff', onAccent: '#08213a',
  success: '#5addac', warning: '#ffc259', danger: '#ff706b', dangerText: '#ffaaa0',
  // 数据色阶（同一色相，按明度区分层级）
  barWeak: '#265684', bar: '#3488d4', barStrong: '#409eff', barLight: '#76ccff',
  vehicle: '#56c4ff', dwell: '#6a9dc4', muted: '#6084a9', route: '#327bb6',
  cold: '#65e0c2',
  infoBg: '#22476c', warningBg: '#54452a', dangerBg: '#58353f',
  mapCanvas: '#102744', mapArea: '#21528a', mapBorder: '#4385bd', mapProvince: '#286ea6', mapHover: '#337fba',
  overlay: '#17365a', hud: '#102744',
  legend: '#17365a', accentArea: 'rgba(54, 197, 255, 0.18)',
  gridLine: '#2d5075',
} as const

export const FONT = {
  family: '"Noto Sans CJK SC", "Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
  number: '"Inter", "DIN Alternate", "Roboto", "Helvetica Neue", "Noto Sans SC", sans-serif',
  small: 12, body: 14, title: 16, compactPage: 24, page: 28, kpi: 36,
} as const

export const SPACE = { '1': 4, '2': 8, '3': 12, '4': 16, '6': 24, '8': 32 } as const
export const CONTROL_SIZE = 32
export const EVENT_ROW_HEIGHT = 80
export const HIGH_UTILIZATION = 88

export function installDesignTokens() {
  const root = document.documentElement.style
  for (const [key, value] of Object.entries(COLORS)) root.setProperty(`--color-${key}`, value)
  for (const [key, value] of Object.entries(SPACE)) root.setProperty(`--space-${key}`, `${value}px`)
  for (const [key, value] of Object.entries(FONT)) {
    root.setProperty(`--font-${key}`, typeof value === 'number' ? `${value}px` : value)
  }
  root.setProperty('--radius-panel', '4px')
  root.setProperty('--radius-control', '4px')
  root.setProperty('--radius-tile', '4px')
  root.setProperty('--control-size', `${CONTROL_SIZE}px`)
  root.setProperty('--event-row-height', `${EVENT_ROW_HEIGHT}px`)
  root.setProperty('--ease-out', 'cubic-bezier(0.22, 1, 0.36, 1)')
  root.setProperty('--shadow-panel', '0 4px 16px rgba(0, 0, 0, 0.2)')
}

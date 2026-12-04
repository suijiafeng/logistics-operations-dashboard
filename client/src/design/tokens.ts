/** DOM 与 Canvas 共用的设计变量；在应用挂载前安装对应 CSS 自定义属性。 */
// 工业蓝整屏：标题横条组织信息，地图与关键数据承担视觉重点。
// 青色表示选中或追踪，琥珀表示关注，红色表示需要处理。
export const COLORS = {
  canvas: '#142839', panel: '#172e40', header: '#1b3c53', elevated: '#203d52',
  track: '#243e52', border: '#2c4b60', hover: '#24485f', selected: '#215269',
  text: '#e2edf5', heading: '#f1f7fb', secondary: '#b8ccda', tertiary: '#93adbf',
  accent: '#4ac7df', accentText: '#79deed', accentValue: '#a9eafa', onAccent: '#102938',
  success: '#56c994', warning: '#edb94f', danger: '#ed6c64', dangerText: '#ffa59a',
  // 数据色阶（同一色相，按明度区分层级）
  barWeak: '#274d68', bar: '#327aa6', barStrong: '#3d98ca', barLight: '#70c3ea',
  vehicle: '#53b7e7', dwell: '#477a99', muted: '#42637c', route: '#2c668a',
  cold: '#65d2b8',
  infoBg: '#203d52', warningBg: '#4a4029', dangerBg: '#513333',
  mapArea: '#193449', mapBorder: '#37617e', mapProvince: '#23506b', mapHover: '#2a5974',
  overlay: 'rgba(23, 46, 64, 0.97)', hud: 'rgba(20, 40, 57, 0.94)',
  legend: 'rgba(23, 46, 64, 0.94)', accentArea: 'rgba(74, 199, 223, 0.12)',
  gridLine: '#294659',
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

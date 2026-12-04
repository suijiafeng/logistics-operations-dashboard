<script lang="ts">
/** 桑基图取省际前 N 对；InsightPanel 的说明文字也用这个常量 */
export const OD_TOP = 12
export const OD_TOP_COMPACT = 8
</script>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useEcharts, TEXT, TOOLTIP } from '../services/useEcharts'
import { COLORS, FONT } from '../design/tokens'
import { useDashboardStore } from '../stores/dashboard'
import { provinceShortName } from '../data/provinces'
import { fmtCompact, fmtInt } from '../services/format'

// 省际 OD 流向（面板正文，由 InsightPanel 的页签承载）：左列发出省、右列到达省，流量 = 今日由实体统计的运单数。
// 省内流向（珠三角互发）远大于省际，引擎只给合计，不进图；同一省同时出现在两侧时用不同节点避免成环。
const props = defineProps<{ limit: number }>()
const store = useDashboardStore()
const { el, chart } = useEcharts()
const flows = computed(() => (store.shipments?.od ?? []).slice(0, props.limit))

function render() {
  const c = chart.value
  if (!c) return
  const list = flows.value
  // 节点显示名放在 title 字段：data 项的 label 字段是 ECharts 的标签配置，不能当字符串用
  const nodes = new Map<string, { name: string; title: string; side: 'out' | 'in' }>()
  for (const f of list) {
    nodes.set(`${f.from}>`, { name: `${f.from}>`, title: provinceShortName(f.from), side: 'out' })
    nodes.set(`>${f.to}`, { name: `>${f.to}`, title: provinceShortName(f.to), side: 'in' })
  }
  c.setOption({
    tooltip: {
      ...TOOLTIP,
      trigger: 'item',
      formatter: (p: { dataType?: string; data?: { source?: string; target?: string; value?: number; title?: string }; value?: number }) =>
        p.dataType === 'edge' && p.data
          ? `${provinceShortName(p.data.source!.replace('>', ''))} → ${provinceShortName(p.data.target!.replace('>', ''))}：${fmtInt(p.data.value ?? 0)} 单`
          : `${p.data?.title ?? ''}：${fmtInt(Number(p.value) || 0)} 单`,
    },
    series: [{
      type: 'sankey',
      // 实时刷新会重建系列，禁止每次更新都重新从左向右揭开连线。
      animation: false,
      left: 44, right: 44, top: 6, bottom: 6,
      nodeWidth: 6,
      nodeGap: 10,
      nodeAlign: 'justify',
      draggable: false,
      layoutIterations: 32,
      label: { ...TEXT, fontSize: FONT.small, color: COLORS.text, formatter: (p: { data?: { title?: string } }) => p.data?.title ?? '' },
      itemStyle: { color: COLORS.barStrong, borderWidth: 0 },
      lineStyle: { color: COLORS.barStrong, opacity: 0.65, curveness: 0.35 },
      emphasis: { focus: 'adjacency', lineStyle: { color: COLORS.accent, opacity: 0.95 } },
      data: [...nodes.values()].map((n) => ({ name: n.name, title: n.title, itemStyle: { color: n.side === 'out' ? COLORS.bar : COLORS.barLight },
        // 两侧留出名称栏，省名不叠在流线上；44px 可容纳三个汉字与间隔。
        label: { position: n.side === 'out' ? 'left' : 'right', distance: 6 } })),
      links: list.map((f) => ({ source: `${f.from}>`, target: `>${f.to}`, value: f.value })),
    }],
  }, { replaceMerge: ['series'] })
}

watch([chart, () => store.chartVersion, () => props.limit], render)
</script>

<template>
  <div ref="el" class="chart" role="img" :aria-label="`省际运单流向桑基图：${flows.map((f) => `${provinceShortName(f.from)}到${provinceShortName(f.to)} ${fmtCompact(f.value)} 单`).join('，')}`" />
</template>

<style scoped>
.chart { flex: 1; min-height: 0; }
</style>

<script setup lang="ts">
import { computed } from 'vue'
import { useDashboardStore } from '../stores/dashboard'
const props = defineProps<{ title: string; extra?: string; extraTitle?: string; tabs?: { key: string; label: string }[]; active?: string; standalone?: boolean; prominent?: boolean }>()
const emit = defineEmits<{ (e: 'update:active', key: string): void }>()
const store = useDashboardStore()
// 配送轨迹用的是仓库里的演示样本，不该被引擎快照的加载态挡住
const gated = computed(() => !props.standalone && !store.hasData)
</script>

<template>
  <section class="panel" :class="{ prominent }" :aria-label="title">
    <header class="panel-head" :class="{ 'with-tabs': tabs?.length }">
      <h3 v-if="!tabs?.length">{{ title }}</h3>
      <div v-if="tabs?.length" class="tabs" role="tablist" :aria-label="title">
        <button v-for="t in tabs" :key="t.key" type="button" role="tab" :aria-selected="t.key === active" :class="{ on: t.key === active }" @click="emit('update:active', t.key)">{{ t.label }}</button>
      </div>
      <span v-if="extra" class="extra" :title="extraTitle || extra" :aria-label="extraTitle || extra">{{ extra }}</span>
    </header>
    <div class="panel-body" :class="{ pending: gated }" :aria-busy="!standalone && store.dataStatus === 'loading'">
      <div class="panel-content" :inert="gated"><slot /></div>
      <p v-if="gated" class="placeholder">{{ store.dataStatus === 'error' ? '数据暂不可用，正在重试' : '正在加载数据…' }}</p>
    </div>
  </section>
</template>

<style scoped>
.panel {
  background: transparent;
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
}
/* 概况与告警使用蓝色标题条，其余区域用细线组织，避免每个区块同等抢眼。 */
.panel-head {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  min-height: 40px;
  border-bottom: 1px solid var(--color-border);
  min-width: 0;
}
.prominent .panel-head { background: var(--color-header); border-bottom-color: transparent; }
.panel-head h3 {
  flex: none;
  font-size: var(--font-title);
  font-weight: 500;
  color: var(--color-text);
  white-space: nowrap;
}
.with-tabs { flex-wrap: wrap; gap: 4px; }
.panel-head.with-tabs { padding-top: 0; border-bottom: 0; }
.tabs { display: flex; flex-wrap: wrap; gap: 0; width: 100%; min-width: 0; border-bottom: 1px solid var(--color-border); }
.tabs button { min-height: 32px; min-width: 0; padding: 0 8px; border: 0; border-bottom: 2px solid transparent; background: transparent; color: var(--color-secondary); font-size: 12px; cursor: pointer; white-space: nowrap; }
.tabs button:hover { color: var(--color-heading); background: var(--color-hover); }
.tabs button.on { border-bottom-color: var(--color-accent); color: var(--color-accentText); }
.panel-head .extra {
  margin-left: auto;
  min-width: 0;
  font-size: var(--font-small);
  color: var(--color-tertiary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.with-tabs .extra { margin-left: 0; }
.prominent .extra { color: var(--color-secondary); }
.panel-body {
  flex: 1;
  min-height: 0;
  padding: var(--space-3) var(--space-4) var(--space-3);
  display: flex;
  flex-direction: column;
  position: relative;
}
.panel-content { display: flex; flex-direction: column; flex: 1; min-width: 0; min-height: 0; }
.pending .panel-content { visibility: hidden; }
.placeholder { position: absolute; inset: var(--space-4); color: var(--color-secondary); font-size: var(--font-body); }
/* 紧凑三列布局缩减留白，给数据和图表留足高度；窄屏堆叠时保留正常间距。 */
@media (max-width: 1599px) and (min-width: 1280px), (max-height: 980px) and (min-width: 1280px) {
  .panel-head { min-height: 32px; padding: 4px var(--space-3); }
  .panel-head h3 { font-size: var(--font-body); }
  .panel-body { padding: 8px var(--space-3) 8px; }
}
@media (max-height: 820px) and (min-width: 1280px) {
  .panel-body { padding-block: 4px; }
}
</style>

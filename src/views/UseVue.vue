<template>
  <div class="demo-page">
    <h2 class="page-title">VueUse（@vueuse/core）常用 API 示例</h2>

    <!-- 1. useMouse：实时鼠标坐标。mouse 是普通对象，嵌套其中的 ref 需要 .value -->
    <section class="demo-card">
      <h3>1. useMouse — 鼠标位置跟踪</h3>
      <el-space wrap>
        <el-tag type="info">x: {{ Math.round(mouse.x.value) }}</el-tag>
        <el-tag type="info">y: {{ Math.round(mouse.y.value) }}</el-tag>
        <el-tag type="info">来源: {{ mouseSourceType }}</el-tag>
      </el-space>
    </section>

    <!-- 2. useCounter：计数器 -->
    <section class="demo-card">
      <h3>2. useCounter — 计数器（带边界）</h3>
      <el-space wrap>
        <el-tag size="large" type="primary">count = {{ count }}</el-tag>
        <el-button @click="inc(1)">+1</el-button>
        <el-button @click="dec(1)">-1</el-button>
        <el-button @click="inc(10)">+10</el-button>
        <el-button @click="reset()">重置</el-button>
      </el-space>
    </section>

    <!-- 3. useDark + useToggle：暗黑模式 -->
    <section class="demo-card">
      <h3>3. useDark / useToggle — 暗黑模式切换</h3>
      <el-space wrap>
        <el-switch v-model="isDark" active-text="暗黑" inactive-text="明亮" inline-prompt />
        <el-button @click="toggleDark()">点我切换（useToggle）</el-button>
      </el-space>
    </section>

    <!-- 4. useClipboard：剪贴板 -->
    <section class="demo-card">
      <h3>4. useClipboard — 复制到剪贴板</h3>
      <el-space wrap>
        <el-input v-model="copyText" placeholder="输入要复制的内容" style="width: 240px" />
        <el-button type="primary" @click="copy(copyText)">
          {{ copied ? '已复制 ✓' : '复制' }}
        </el-button>
      </el-space>
      <p class="tip">复制后 3 秒内按钮显示「已复制」（copied 状态会自动重置）</p>
    </section>

    <!-- 5. useDebounceFn + refDebounced：防抖 -->
    <section class="demo-card">
      <h3>5. useDebounceFn / refDebounced — 防抖</h3>
      <el-space direction="vertical" fill style="width: 100%">
        <el-input v-model="keyword" placeholder="快速输入，观察 500ms 防抖后的值" />
        <el-space wrap>
          <el-tag>原始输入: {{ keyword }}</el-tag>
          <el-tag type="success">防抖后: {{ debouncedKeyword }}</el-tag>
        </el-space>
        <p class="tip">防抖后触发的搜索参数：{{ lastQuery || '（暂无）' }}</p>
      </el-space>
    </section>

    <!-- 6. useLocalStorage：本地持久化 -->
    <section class="demo-card">
      <h3>6. useLocalStorage — 本地持久化状态</h3>
      <el-space wrap>
        <el-tag>问候语: {{ greeting }}</el-tag>
        <el-button @click="greeting = greeting === '你好' ? 'Hello' : '你好'">切换并持久化</el-button>
      </el-space>
      <p class="tip">点击修改后刷新页面，值不会丢失（存于 localStorage）</p>
    </section>

    <!-- 7. useTitle：页面标题 -->
    <section class="demo-card">
      <h3>7. useTitle — 动态修改标签页标题</h3>
      <el-space wrap>
        <el-input v-model="title" style="width: 240px" placeholder="页面标题" />
        <el-button @click="title = 'VueUse Demo ★'">改为 VueUse Demo ★</el-button>
      </el-space>
      <p class="tip">输入内容变化时，浏览器标签页标题实时同步（双向响应式）</p>
    </section>

    <!-- 8. useIntervalFn：可控定时器 -->
    <section class="demo-card">
      <h3>8. useIntervalFn — 可暂停/恢复的定时器</h3>
      <el-space wrap>
        <el-tag type="warning">已计时: {{ elapsed }} 秒</el-tag>
        <el-button v-if="timerPaused" @click="resumeTimer()">继续</el-button>
        <el-button v-else @click="pauseTimer()">暂停</el-button>
      </el-space>
    </section>

    <!-- 9. useEventListener：事件监听（组件卸载自动清理） -->
    <section class="demo-card">
      <h3>9. useEventListener — 自动清理的事件监听</h3>
      <el-space wrap>
        <el-tag :type="keyState ? 'success' : 'info'">
          {{ keyState ? '按键按下中…' : '按住键盘任意键试试（keydown）' }}
        </el-tag>
      </el-space>
    </section>

    <!-- 10. useNetwork：网络状态 -->
    <section class="demo-card">
      <h3>10. useNetwork — 网络状态</h3>
      <el-space wrap>
        <el-tag :type="online ? 'success' : 'danger'">在线: {{ online ? '是' : '否' }}</el-tag>
        <el-tag type="info">类型: {{ netType || 'unknown' }}</el-tag>
        <el-tag type="info">下行速度: {{ downlink ?? '—' }} Mb/s</el-tag>
        <el-tag type="info">RTT: {{ rtt ?? '—' }} ms</el-tag>
        <el-tag type="info">省流模式: {{ saveData ? '开' : '关' }}</el-tag>
      </el-space>
    </section>

    <!-- 11. useEyeDropper：屏幕取色 -->
    <section class="demo-card">
      <h3>11. useEyeDropper — 屏幕取色器</h3>
      <el-space wrap>
        <el-button @click="startEyeDrop()">打开系统取色器</el-button>
        <template v-if="eyeDropColor">
          <span class="color-swatch" :style="{ background: eyeDropColor }" />
          <el-tag>{{ eyeDropColor }}</el-tag>
        </template>
      </el-space>
    </section>

    <!-- 12. useFullscreen：全屏 -->
    <section ref="fullscreenCard" class="demo-card">
      <h3>12. useFullscreen — 元素全屏控制</h3>
      <el-space wrap>
        <el-button @click="enterFullscreen()">让这张卡片全屏</el-button>
        <el-button @click="exitFullscreen()">退出全屏</el-button>
        <el-tag :type="isFullscreenNow ? 'success' : 'info'">
          当前全屏: {{ isFullscreenNow ? '是' : '否' }}
        </el-tag>
      </el-space>
    </section>

    <!-- 13. useWindowSize / useMediaQuery：视口尺寸与媒体查询 -->
    <section class="demo-card">
      <h3>13. useWindowSize / useMediaQuery — 视口与媒体查询</h3>
      <el-space wrap>
        <el-tag type="info">宽: {{ winW }} px</el-tag>
        <el-tag type="info">高: {{ winH }} px</el-tag>
        <el-tag :type="isNarrowScreen ? 'warning' : 'success'">
          {{ isNarrowScreen ? '窄屏（< 768px）' : '宽屏（≥ 768px）' }}
        </el-tag>
      </el-space>
    </section>

    <!-- 14. usePermission：权限查询 -->
    <section class="demo-card">
      <h3>14. usePermission — 权限状态查询</h3>
      <el-space wrap>
        <el-tag :type="clipboardPermission === 'granted' ? 'success' : 'info'">
          clipboard-read 权限: {{ clipboardPermission ?? 'unknown' }}
        </el-tag>
      </el-space>
    </section>

    <!-- 15. useThrottleFn：节流 -->
    <section class="demo-card">
      <h3>15. useThrottleFn — 节流（防连点）</h3>
      <el-space wrap>
        <el-button type="primary" @click="onThrottleDemoClick()">疯狂点击我试试</el-button>
        <el-tag>总点击: {{ tapTotal }}</el-tag>
        <el-tag type="success">实际执行: {{ tapHandled }}</el-tag>
        <el-tag type="info">上次执行: {{ lastHandledAt || '—' }}</el-tag>
      </el-space>
      <p class="tip">
        1 秒内多次点击只执行一次处理（默认 leading + trailing：首次点击立即执行，
        停止点击后间隔结束时再补一次尾随执行）。节流与第 5 节的防抖是一对经典搭配：
        节流限制执行频率，防抖只在停止触发后执行。
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
// Element Plus 暗黑模式变量：配合 useDark 切换 html.dark 时组件样式联动
import 'element-plus/theme-chalk/dark/css-vars.css'
// 项目已配置 unplugin-auto-import（vue / element-plus preset），
// ref / computed / watch / ElMessage 等可不写 import；这里显式写出便于阅读
import { computed, ref, watch, useTemplateRef } from 'vue'
import {
  useMouse,
  useCounter,
  useDark,
  useToggle,
  useClipboard,
  useDebounceFn,
  refDebounced,
  useThrottleFn,
  useLocalStorage,
  useTitle,
  useIntervalFn,
  useEventListener,
  useNetwork,
  useEyeDropper,
  useFullscreen,
  useWindowSize,
  useMediaQuery,
  usePermission,
} from '@vueuse/core'

/* ---------- 1. useMouse：鼠标位置 ----------
 * 返回的是普通对象，嵌套其中的 x / y 是 ref，
 * 模板里访问嵌套 ref 需要 .value（顶层 ref 会被自动解包） */
const mouse = useMouse()

const mouseSourceType = computed(() => mouse.sourceType.value || 'mouse')

/* ---------- 2. useCounter：计数器 ---------- */
const { count, inc, dec, reset } = useCounter(0, { min: -10, max: 100 })

/* ---------- 3. useDark + useToggle：暗黑模式 ----------
 * useDark 返回可写的 boolean ref（v-model 直接可用），
 * 默认在 <html> 上切换 class="dark" */
const isDark = useDark()
const toggleDark = useToggle(isDark)

/* ---------- 4. useClipboard：剪贴板 ----------
 * copied 在 copiedDuring 毫秒后自动变回 false，适合「已复制」按钮态 */
const copyText = ref('你好，VueUse！')
const { copy, copied, isSupported: clipboardOK } = useClipboard({ copiedDuring: 3000 })

/* ---------- 5. useDebounceFn / refDebounced：防抖 ----------
 * refDebounced：得到一个「防抖后的 ref」
 * useDebounceFn：把任意函数包装成防抖函数 */
const keyword = ref('')
const debouncedKeyword = refDebounced(keyword, 500)
const lastQuery = ref('')
const doSearch = useDebounceFn((q: string) => {
  lastQuery.value = q
}, 500)
watch(keyword, (v) => doSearch(v))

/* ---------- 6. useLocalStorage：本地持久化 ----------
 * 像 ref 一样用，读写自动同步 localStorage */
const greeting = useLocalStorage('vueuse-demo-greeting', '你好')

/* ---------- 7. useTitle：页面标题（可写 computed）----------
 * @vueuse/core v15 起 restoreOnUnmount 不再接受 true（布尔形式被移除），
 * 需传函数：组件卸载时调用它，返回值作为恢复后的标题 */
const title = useTitle('VueUse Demo', {
  restoreOnUnmount: (originalTitle) => originalTitle,
})

/* ---------- 8. useIntervalFn：可控定时器 ----------
 * 返回 pause / resume / isActive，组件卸载时自动停止 */
const elapsed = ref(0)
const {
  pause: pauseTimer,
  resume: resumeTimer,
  isActive,
} = useIntervalFn(() => {
  elapsed.value += 1
}, 1000)
const timerPaused = computed(() => !isActive.value)

/* ---------- 9. useEventListener：事件监听 ----------
 * 不需要手动 removeEventListener，卸载时自动清理 */
const keyState = ref(false)
useEventListener(window, 'keydown', () => { keyState.value = true })
useEventListener(window, 'keyup', () => { keyState.value = false })

/* ---------- 10. useNetwork：网络状态 ---------- */
const {
  isOnline: online,
  downlink,
  rtt,
  saveData,
  type: netType,
} = useNetwork()

/* ---------- 11. useEyeDropper：屏幕取色（Chrome 95+）---------- */
const {
  isSupported: eyeDropperOK,
  sRGBHex: eyeDropColor,
  open: openEyeDropper,
} = useEyeDropper()
function startEyeDrop() {
  if (!eyeDropperOK.value) {
    ElMessage.warning('当前浏览器不支持 EyeDropper API（需 Chrome 95+）')
    return
  }
  openEyeDropper()
}

/* ---------- 12. useFullscreen：元素全屏 ---------- */
const fullscreenCard = useTemplateRef<HTMLElement>('fullscreenCard')
const {
  isFullscreen: isFullscreenNow,
  enter: enterFullscreen,
  exit: exitFullscreen,
} = useFullscreen(fullscreenCard)

/* ---------- 13. useWindowSize / useMediaQuery ---------- */
const { width: winW, height: winH } = useWindowSize()
const isNarrowScreen = useMediaQuery('(max-width: 768px)')

/* ---------- 14. usePermission：权限查询 ---------- */
const clipboardPermission = usePermission('clipboard-read')

/* ---------- 15. useThrottleFn：节流 ----------
 * 默认 trailing=true / leading=true：首次触发立即执行（leading），
 * 间隔结束后的最后一次触发会再补执行一次（trailing）。
 * 常用于按钮防连点、scroll/resize 高频事件限流 */
const tapTotal = ref(0)
const tapHandled = ref(0)
const lastHandledAt = ref('')
const handleTap = useThrottleFn(() => {
  tapHandled.value += 1
  lastHandledAt.value = new Date().toLocaleTimeString()
}, 1000)
function onThrottleDemoClick() {
  tapTotal.value += 1
  handleTap()
}

/* 剪贴板不支持时的兜底提示（如非 https 环境） */
watch(clipboardOK, (ok) => {
  if (!ok) ElMessage.warning('当前环境不支持 Clipboard API')
}, { immediate: true })
</script>

<style scoped>
.demo-page {
  max-width: 900px;
  margin: 24px auto;
  padding: 0 16px;
}

.page-title {
  margin-bottom: 16px;
  font-size: 20px;
  font-weight: 600;
  text-align: center;
}

.demo-card {
  margin-bottom: 16px;
  padding: 16px;
  border: 1px solid var(--el-border-color-light);
  border-radius: 8px;
  background: var(--el-bg-color);
}

.demo-card h3 {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 600;
}

.tip {
  margin-top: 8px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.color-swatch {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 1px solid var(--el-border-color);
  border-radius: 4px;
  vertical-align: middle;
}
</style>

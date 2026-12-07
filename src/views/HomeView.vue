<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { getVersionInfo } from '@/api'
import type { VersionInfo } from '@/api/types'

type Lyric = { en: string; zh: string; active: boolean }
type Track = {
	id: string
	title: string
	artist: string
	genre: string
	duration: string
	elapsed: string
	progress: number
	lyrics: Lyric[]
	art: string
}

// 与线上 poche.pink 一致的原创赛博朋克封面（纯 SVG，无外部图片依赖）
function enhanceArtwork(svgMarkup: string, id: number) {
	const overlay = `
		<g pointer-events="none" opacity="0.32" stroke="#ffffff" stroke-width="0.8">
			<line x1="18" y1="12" x2="18" y2="24"/><line x1="12" y1="18" x2="24" y2="18"/>
			<line x1="382" y1="376" x2="382" y2="388"/><line x1="376" y1="382" x2="388" y2="382"/>
		</g>
		<rect x="0" y="0" width="400" height="400" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2" pointer-events="none"/>
		<rect x="14" y="0" width="2" height="400" fill="rgba(255,255,255,0.06)" pointer-events="none"/>
		<g pointer-events="none" opacity="0.06">
			<pattern id="dots-${id}" width="6" height="6" patternUnits="userSpaceOnUse">
				<circle cx="1.5" cy="1.5" r="0.8" fill="#ffffff"/>
			</pattern>
			<rect width="400" height="400" fill="url(#dots-${id})"/>
		</g>
	`
	return svgMarkup.replace('</svg>', overlay + '</svg>')
}

const rawTracks: Track[] = [
	{
		id: '01',
		title: 'Neon Horizon',
		artist: 'The Midnight Atlas',
		genre: 'SYNTHWAVE',
		duration: '03:56',
		elapsed: '01:24',
		progress: 36,
		lyrics: [
			{ en: 'Signals flicker over midnight glass,', zh: '信号在午夜玻璃幕墙上闪烁，', active: false },
			{ en: 'Hold the frequency until the static fades.', zh: '守住这段频率，直到杂音彻底退潮。', active: true },
			{ en: 'Every highway leads to another dawn.', zh: '每一条夜路都会通往下一场黎明。', active: false },
		],
		art: `
			<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
				<defs>
					<linearGradient id="g0-bg" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0%" stop-color="#1d0d2e"/>
						<stop offset="52%" stop-color="#5a1858"/>
						<stop offset="100%" stop-color="#0b132b"/>
					</linearGradient>
					<linearGradient id="g0-sun" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stop-color="#ffd166"/>
						<stop offset="55%" stop-color="#ff2d95"/>
						<stop offset="100%" stop-color="#7c2ae8"/>
					</linearGradient>
				</defs>
				<rect width="400" height="400" fill="url(#g0-bg)"/>
				<circle cx="200" cy="175" r="96" fill="url(#g0-sun)"/>
				<rect x="90" y="182" width="220" height="7" fill="#1d0d2e" opacity="0.75"/>
				<rect x="90" y="198" width="220" height="9" fill="#1d0d2e" opacity="0.82"/>
				<rect x="90" y="216" width="220" height="12" fill="#1d0d2e" opacity="0.9"/>
				<path d="M0 245 H400 V400 H0 Z" fill="#090712"/>
				<g stroke="#00f0ff" stroke-opacity="0.48" stroke-width="1.4">
					<line x1="200" y1="245" x2="-40" y2="400"/>
					<line x1="200" y1="245" x2="60" y2="400"/>
					<line x1="200" y1="245" x2="145" y2="400"/>
					<line x1="200" y1="245" x2="255" y2="400"/>
					<line x1="200" y1="245" x2="340" y2="400"/>
					<line x1="200" y1="245" x2="440" y2="400"/>
					<line x1="0" y1="265" x2="400" y2="265"/>
					<line x1="0" y1="292" x2="400" y2="292"/>
					<line x1="0" y1="330" x2="400" y2="330"/>
					<line x1="0" y1="376" x2="400" y2="376"/>
				</g>
				<circle cx="200" cy="175" r="136" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-dasharray="6 8"/>
			</svg>`,
	},
	{
		id: '02',
		title: 'Blue Hour',
		artist: 'Klara Vance',
		genre: 'ELECTRO',
		duration: '04:12',
		elapsed: '02:18',
		progress: 55,
		lyrics: [
			{ en: 'Cold neon rain on concrete frames,', zh: '冷青色的雨落在水泥窗框上，', active: false },
			{ en: 'We drift between the beat and the blue.', zh: '我们在鼓点与暮蓝时分之间漂流。', active: true },
			{ en: 'Turn the volume past the city hum.', zh: '把音量推高，盖过整座城市的低鸣。', active: false },
		],
		art: `
			<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
				<defs>
					<linearGradient id="g1-bg" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0%" stop-color="#07192b"/>
						<stop offset="55%" stop-color="#103d5e"/>
						<stop offset="100%" stop-color="#221338"/>
					</linearGradient>
				</defs>
				<rect width="400" height="400" fill="url(#g1-bg)"/>
				<circle cx="250" cy="155" r="118" fill="none" stroke="#00f0ff" stroke-opacity="0.45" stroke-width="1.5"/>
				<circle cx="250" cy="155" r="82" fill="none" stroke="#00f0ff" stroke-opacity="0.7" stroke-width="2"/>
				<circle cx="250" cy="155" r="44" fill="#00f0ff" fill-opacity="0.16"/>
				<rect x="46" y="130" width="68" height="270" fill="#060c18" stroke="#00f0ff" stroke-opacity="0.35"/>
				<rect x="130" y="90" width="84" height="310" fill="#081122" stroke="#ff2d95" stroke-opacity="0.4"/>
				<rect x="234" y="175" width="76" height="225" fill="#050a14" stroke="#00f0ff" stroke-opacity="0.5"/>
				<rect x="150" y="114" width="44" height="6" fill="#00f0ff"/>
				<rect x="150" y="132" width="28" height="6" fill="#ff2d95"/>
				<line x1="0" y1="312" x2="400" y2="312" stroke="#00f0ff" stroke-opacity="0.35" stroke-dasharray="4 6"/>
			</svg>`,
	},
	{
		id: '03',
		title: 'Afterglow',
		artist: 'Devon & Stereo',
		genre: 'DREAM POP',
		duration: '03:28',
		elapsed: '01:02',
		progress: 30,
		lyrics: [
			{ en: 'Tape hiss warms the open air,', zh: '磁带底噪让夜风变得温柔，', active: false },
			{ en: 'Violet echoes linger in the room.', zh: '紫罗兰色的余音在房间里久久不散。', active: true },
			{ en: 'Stay until the last track loops.', zh: '留到最后一首循环完毕。', active: false },
		],
		art: `
			<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
				<defs>
					<linearGradient id="g2-bg" x1="0" y1="1" x2="1" y2="0">
						<stop offset="0%" stop-color="#190e2b"/>
						<stop offset="50%" stop-color="#8b2f7d"/>
						<stop offset="100%" stop-color="#f79d65"/>
					</linearGradient>
				</defs>
				<rect width="400" height="400" fill="url(#g2-bg)"/>
				<polygon points="200,56 336,290 64,290" fill="none" stroke="#ffffff" stroke-opacity="0.82" stroke-width="2.5"/>
				<polygon points="200,96 302,272 98,272" fill="#0d0818" fill-opacity="0.45" stroke="#00f0ff" stroke-opacity="0.65" stroke-width="1.5"/>
				<line x1="20" y1="220" x2="152" y2="190" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/>
				<line x1="248" y1="190" x2="390" y2="156" stroke="#ff2d95" stroke-width="5" stroke-opacity="0.9"/>
				<line x1="248" y1="202" x2="390" y2="184" stroke="#00f0ff" stroke-width="4" stroke-opacity="0.85"/>
				<line x1="248" y1="214" x2="390" y2="212" stroke="#ffd166" stroke-width="3" stroke-opacity="0.8"/>
				<circle cx="200" cy="212" r="24" fill="#ffffff" fill-opacity="0.2" stroke="#ffffff" stroke-opacity="0.7"/>
			</svg>`,
	},
	{
		id: '04',
		title: 'Soft Signal',
		artist: 'Noir District',
		genre: 'ALT R&B',
		duration: '04:05',
		elapsed: '02:44',
		progress: 67,
		lyrics: [
			{ en: 'Subway lights bleed through the fog,', zh: '地铁灯影穿过大雾缓缓洇开，', active: false },
			{ en: 'Your voice cuts clean across the noise.', zh: '你的声音干脆地穿过整片喧嚣。', active: true },
			{ en: 'Press repeat on 2:00 AM.', zh: '在凌晨两点按下单曲循环。', active: false },
		],
		art: `
			<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
				<defs>
					<linearGradient id="g3-bg" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0%" stop-color="#120b24"/>
						<stop offset="60%" stop-color="#431a6b"/>
						<stop offset="100%" stop-color="#0f3d56"/>
					</linearGradient>
				</defs>
				<rect width="400" height="400" fill="url(#g3-bg)"/>
				<path d="M0 190 Q100 120 200 190 T400 190" fill="none" stroke="#ff2d95" stroke-width="2.5"/>
				<path d="M0 215 Q100 145 200 215 T400 215" fill="none" stroke="#8b5cf6" stroke-width="2"/>
				<path d="M0 240 Q100 170 200 240 T400 240" fill="none" stroke="#00f0ff" stroke-width="2.5"/>
				<path d="M0 265 Q100 195 200 265 T400 265" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.5"/>
				<circle cx="290" cy="110" r="46" fill="#ff2d95" fill-opacity="0.28" stroke="#ff5cae" stroke-width="1.5"/>
			</svg>`,
	},
	{
		id: '05',
		title: 'Last Train',
		artist: 'Paloma & The Waves',
		genre: 'INDIE POP',
		duration: '03:42',
		elapsed: '00:54',
		progress: 24,
		lyrics: [
			{ en: 'Headphones on, platform empty,', zh: '戴上耳机，站台空无一人，', active: false },
			{ en: 'The skyline hums in stereo.', zh: '天际线在立体声里轻轻共振。', active: true },
			{ en: 'Keep the tape rolling through the dark.', zh: '让旋律一直陪着穿过夜色。', active: false },
		],
		art: `
			<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
				<defs>
					<linearGradient id="g4-bg" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0%" stop-color="#141838"/>
						<stop offset="55%" stop-color="#9e2a5c"/>
						<stop offset="100%" stop-color="#f2845c"/>
					</linearGradient>
				</defs>
				<rect width="400" height="400" fill="url(#g4-bg)"/>
				<circle cx="200" cy="200" r="120" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.5"/>
				<circle cx="200" cy="200" r="88" fill="#0b0916" fill-opacity="0.55" stroke="#00f0ff" stroke-width="2"/>
				<circle cx="200" cy="200" r="24" fill="#ff2d95"/>
				<rect x="40" y="310" width="320" height="4" fill="#ffffff" fill-opacity="0.7"/>
				<rect x="40" y="324" width="190" height="4" fill="#00f0ff"/>
			</svg>`,
	},
]

const TRACKS = rawTracks.map((track, idx) => ({ ...track, art: enhanceArtwork(track.art, idx) }))

const waveBars = Array.from({ length: 36 }, (_, i) => ({
	h: 8 + ((i * 19 + 7) % 26),
	d: ((i % 7) * 0.11).toFixed(2) + 's',
}))

// 保留线上 poche.pink 背景数据流粒子下落动效（12 束青色垂直光丝）
const dataDrops = [
	{ left: '6%', height: '58px', duration: '3.4s', delay: '0.2s' },
	{ left: '14%', height: '84px', duration: '4.6s', delay: '1.8s' },
	{ left: '22%', height: '48px', duration: '2.9s', delay: '3.1s' },
	{ left: '31%', height: '92px', duration: '5.1s', delay: '0.7s' },
	{ left: '39%', height: '64px', duration: '3.8s', delay: '2.4s' },
	{ left: '48%', height: '76px', duration: '4.2s', delay: '4.1s' },
	{ left: '57%', height: '52px', duration: '3.1s', delay: '1.1s' },
	{ left: '66%', height: '88px', duration: '4.9s', delay: '2.9s' },
	{ left: '74%', height: '60px', duration: '3.5s', delay: '0.4s' },
	{ left: '82%', height: '96px', duration: '5.4s', delay: '3.7s' },
	{ left: '90%', height: '50px', duration: '2.7s', delay: '1.5s' },
	{ left: '96%', height: '72px', duration: '4.3s', delay: '2.2s' },
]

const currentTrackIdx = ref(0)
const isPlaying = ref(true)
const likedTracks = ref<Set<number>>(new Set([0]))
const activePanel = ref<'desktop' | 'mobile'>('desktop')
const activeMenu = ref<string | null>(null)
const toastMessage = ref('')
const isWindows = ref(false)
const isMacOS = ref(false)
const isIOS = ref(false)
const prefersReduced = ref(false)

const rootRef = ref<HTMLElement | null>(null)
const stageWrapRef = ref<HTMLElement | null>(null)
const stageRef = ref<HTMLElement | null>(null)

const currentTrack = computed(() => TRACKS[currentTrackIdx.value])
const nextTrack = computed(() => TRACKS[(currentTrackIdx.value + 1) % TRACKS.length])
const isLiked = computed(() => likedTracks.value.has(currentTrackIdx.value))
const desktopLabel = computed(() => {
	if (isMacOS.value) return '下载 macOS 版'
	if (isWindows.value) return '下载 Windows 版'
	return '下载桌面客户端'
})
const mobileLabel = computed(() => (isIOS.value ? 'iOS 暂不支持下载' : 'Android'))

const downloadUrls = ref({
	windows: '',
	mac: '',
	android: '',
})

const MENUS: Record<string, { menuId: string; triggerId: string }> = {
	desktop: { menuId: 'desktop-menu', triggerId: 'desktop-menu-trigger' },
	mobile: { menuId: 'mobile-menu', triggerId: 'mobile-menu-trigger' },
	'bottom-desktop': { menuId: 'bottom-desktop-menu', triggerId: 'bottom-desktop-trigger' },
	'bottom-mobile': { menuId: 'bottom-mobile-menu', triggerId: 'bottom-mobile-trigger' },
}

let activeTrigger: HTMLElement | null = null
let toastTimer: number | undefined
let revealObserver: IntersectionObserver | null = null
let scrollTicking = false

function showToast(message: string) {
	toastMessage.value = message
	window.clearTimeout(toastTimer)
	toastTimer = window.setTimeout(() => {
		toastMessage.value = ''
	}, 2600)
}

function selectTrack(idx: number) {
	currentTrackIdx.value = idx
	isPlaying.value = true
}

function playPrev() {
	currentTrackIdx.value = (currentTrackIdx.value - 1 + TRACKS.length) % TRACKS.length
	isPlaying.value = true
}

function playNext() {
	currentTrackIdx.value = (currentTrackIdx.value + 1) % TRACKS.length
	isPlaying.value = true
}

function togglePlay() {
	isPlaying.value = !isPlaying.value
}

function toggleLike() {
	const next = new Set(likedTracks.value)
	if (next.has(currentTrackIdx.value)) {
		next.delete(currentTrackIdx.value)
	} else {
		next.add(currentTrackIdx.value)
		showToast(`已收藏《${currentTrack.value.title}》`)
	}
	likedTracks.value = next
}

function openMenu(key: string, trigger: HTMLElement | null) {
	activeMenu.value = key
	activeTrigger = trigger
	void nextTick(() => {
		const menu = document.getElementById(MENUS[key].menuId)
		menu?.querySelector<HTMLElement>('.popover-item')?.focus()
	})
}

function closeAllMenus(restoreFocus = true) {
	if (!activeMenu.value) return
	activeMenu.value = null
	if (restoreFocus && activeTrigger) activeTrigger.focus()
	activeTrigger = null
}

function toggleMenu(key: string, trigger: HTMLElement | null) {
	if (activeMenu.value === key) {
		closeAllMenus(true)
	} else {
		closeAllMenus(false)
		openMenu(key, trigger)
	}
}

function onMenuTrigger(key: string, event: MouseEvent) {
	event.stopPropagation()
	const current = event.currentTarget as HTMLElement
	// 无论从主按钮还是箭头打开，焦点归还都指向带 aria-controls 的箭头按钮
	const trigger = current.closest('.dl-group')?.querySelector<HTMLElement>('[aria-controls]') ?? current
	toggleMenu(key, trigger)
}

function onDocClick(event: MouseEvent) {
	const target = event.target as Element | null
	if (activeMenu.value && !target?.closest('.dl-group')) closeAllMenus(false)
}

function onKeydown(event: KeyboardEvent) {
	if (event.key === 'Escape' && activeMenu.value) closeAllMenus(true)
}

function openDownload(url: string, label: string) {
	closeAllMenus(false)
	if (url) {
		window.open(url, '_blank', 'noopener')
		showToast(`已打开 ${label}`)
	} else {
		showToast(`正在准备 ${label} 下载包`)
	}
}

const downloadMac = () => openDownload(downloadUrls.value.mac, 'macOS 客户端')
const downloadWindows = () => openDownload(downloadUrls.value.windows, 'Windows 客户端')
const downloadAndroid = () => openDownload(downloadUrls.value.android, 'Android 安装包')

function onDesktopMain(event: MouseEvent) {
	if (isMacOS.value) return downloadMac()
	if (isWindows.value) return downloadWindows()
	onMenuTrigger('desktop', event)
}

function onBottomDesktopMain(event: MouseEvent) {
	if (isMacOS.value) return downloadMac()
	if (isWindows.value) return downloadWindows()
	onMenuTrigger('bottom-desktop', event)
}

function onMobileMain() {
	if (isIOS.value) {
		showToast('iOS 暂不支持直接下载')
		return
	}
	downloadAndroid()
}

function onBottomMobileMain() {
	onMobileMain()
}

async function getVersion() {
	try {
		const response: any = await getVersionInfo()
		const versions: VersionInfo[] = Array.isArray(response)
			? response
			: Array.isArray(response?.data)
				? response.data
				: []
		versions.forEach((item: VersionInfo) => {
			if (item.platform === 'android') downloadUrls.value.android = item.a_url
			if (item.platform === 'Windows') downloadUrls.value.windows = item.a_url
			if (item.platform === 'MacOS') downloadUrls.value.mac = item.a_url
		})
	} catch (error: any) {
		console.error('获取版本信息失败:', error?.message ?? error)
	}
}

function updateScrollStage() {
	scrollTicking = false
	const wrap = stageWrapRef.value
	const stage = stageRef.value
	if (!wrap || !stage) return
	if (prefersReduced.value) {
		stage.style.setProperty('--scroll-p', '1')
		return
	}
	const rect = wrap.getBoundingClientRect()
	const vh = window.innerHeight || 900
	const raw = (vh - rect.top) / (vh * 0.65)
	const clamped = Math.max(0, Math.min(1, raw))
	stage.style.setProperty('--scroll-p', clamped.toFixed(3))
}

function onScroll() {
	if (!scrollTicking) {
		scrollTicking = true
		requestAnimationFrame(updateScrollStage)
	}
}

onMounted(() => {
	const ua = navigator.userAgent.toLowerCase()
	isWindows.value = ua.includes('windows')
	isMacOS.value = ua.includes('mac os')
	isIOS.value = /iphone|ipad|ipod/.test(ua)
	prefersReduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

	void getVersion()

	document.addEventListener('click', onDocClick)
	document.addEventListener('keydown', onKeydown)

	const revealTargets = rootRef.value?.querySelectorAll('.reveal') ?? []
	if (!prefersReduced.value && 'IntersectionObserver' in window) {
		revealObserver = new IntersectionObserver(
			entries => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible')
						revealObserver?.unobserve(entry.target)
					}
				})
			},
			{ threshold: 0.12 },
		)
		revealTargets.forEach(target => revealObserver?.observe(target))
	} else {
		revealTargets.forEach(target => target.classList.add('is-visible'))
	}

	window.addEventListener('scroll', onScroll, { passive: true })
	updateScrollStage()
})

onUnmounted(() => {
	window.clearTimeout(toastTimer)
	document.removeEventListener('click', onDocClick)
	document.removeEventListener('keydown', onKeydown)
	window.removeEventListener('scroll', onScroll)
	revealObserver?.disconnect()
})
</script>

<template>
	<main class="page" ref="rootRef">
		<div class="data-drops" aria-hidden="true">
			<div
				v-for="(drop, idx) in dataDrops"
				:key="idx"
				class="data-stream"
				:style="{
					left: drop.left,
					height: drop.height,
					'--duration': drop.duration,
					'--delay': drop.delay,
				}"
			></div>
		</div>
		<div class="wrap">
			<nav class="nav" aria-label="主导航">
				<a class="brand" href="#top">破破 <em>PoTunes</em></a>
				<div class="links">
					<a href="#player">播放器</a>
					<a href="#covers">封面档案</a>
					<a href="#download">客户端下载</a>
				</div>
			</nav>

			<section class="hero" id="top">
				<div class="hero-copy">
					<div class="kicker hero-stagger" style="--delay: 0ms;">POTUNES // 跨平台欧美音乐播放器</div>
					<h1 class="title" id="hero-glitch">
						<span class="glitch-layer glitch-pink" aria-hidden="true">破破</span>
						<span class="glitch-layer glitch-cyan" aria-hidden="true">破破</span>
						<span class="title-face">破破</span>
					</h1>
					<p class="subtitle hero-stagger" style="--delay: 100ms;">欧美音乐的 <b>破界之选</b></p>
					<p class="lead hero-stagger" style="--delay: 150ms;">发现、收藏你喜爱的欧美音乐。支持桌面与移动多端同步，随时随地享受纯净高码率听觉体验。</p>

					<div class="actions hero-stagger" style="--delay: 200ms;">
						<div class="dl-group">
							<button type="button" class="btn-primary" @click="onDesktopMain($event)">
								<span>{{ desktopLabel }}</span>
							</button>
							<button type="button" class="dl-trigger" id="desktop-menu-trigger" aria-haspopup="true" :aria-expanded="activeMenu === 'desktop'" aria-controls="desktop-menu" aria-label="选择桌面端系统" @click="onMenuTrigger('desktop', $event)">
								<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
							</button>
							<div class="popover-menu" :class="{ 'is-open': activeMenu === 'desktop' }" id="desktop-menu" role="menu" aria-labelledby="desktop-menu-trigger">
								<button type="button" class="popover-item" role="menuitem" @click="closeAllMenus(false); downloadMac()">
									<span>macOS 版</span><small>Apple Silicon / Intel</small>
								</button>
								<button type="button" class="popover-item" role="menuitem" @click="closeAllMenus(false); downloadWindows()">
									<span>Windows 版</span><small>Win 10 / 11 x64</small>
								</button>
							</div>
						</div>

						<div class="dl-group dl-group--cyan">
							<button type="button" class="btn-secondary" :disabled="isIOS" @click="onMobileMain()">
								<span>{{ mobileLabel }}</span>
							</button>
							<button v-if="!isIOS" type="button" class="dl-trigger--cyan" id="mobile-menu-trigger" aria-haspopup="true" :aria-expanded="activeMenu === 'mobile'" aria-controls="mobile-menu" aria-label="选择移动端平台" @click="onMenuTrigger('mobile', $event)">
								<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
							</button>
							<div v-if="!isIOS" class="popover-menu" :class="{ 'is-open': activeMenu === 'mobile' }" id="mobile-menu" role="menu" aria-labelledby="mobile-menu-trigger">
								<button type="button" class="popover-item" role="menuitem" @click="closeAllMenus(false); downloadAndroid()">
									<span>Android 下载</span><small>APK 安装包</small>
								</button>
							</div>
						</div>

						<a class="btn-online" href="https://music.poche.pink" target="_blank" rel="noopener">▷ 在线聆听 ↗</a>
					</div>

					<div class="platforms hero-stagger" style="--delay: 250ms;">
						<span>MACOS</span><span>WINDOWS</span><span>ANDROID</span>
					</div>
				</div>

				<div class="hero-stage hero-stagger" style="--delay: 140ms;">
					<div class="collage" aria-label="专辑封面拼贴">
						<button v-for="idx in 3" :key="idx" type="button" class="sleeve-btn" :class="[['one', 'two', 'three'][idx - 1], { 'is-active': currentTrackIdx === idx - 1 }]" :aria-label="`播放 ${TRACKS[idx - 1].title}`" @click="selectTrack(idx - 1)">
							<div style="width:100%;height:100%;" v-html="TRACKS[idx - 1].art"></div>
							<span class="sleeve-label">0{{ idx }} / {{ ['NEON', 'BLUE', 'GLOW'][idx - 1] }}</span>
						</button>
					</div>

					<div class="mini-player" :class="{ 'is-paused': !isPlaying }">
						<div class="mini-top">
							<span class="mini-live">PO TUNES · NOW PLAYING</span>
							<span class="mono">FLAC 24-BIT</span>
						</div>
						<div class="mini-track">
							<div class="mini-art" v-html="currentTrack.art"></div>
							<div class="mini-meta">
								<b>{{ currentTrack.title }}</b>
								<small>{{ currentTrack.artist }}</small>
							</div>
							<button type="button" class="icon-btn" :class="{ 'is-liked': isLiked }" aria-label="收藏曲目" :aria-pressed="isLiked" @click="toggleLike">{{ isLiked ? '♥' : '♡' }}</button>
						</div>
						<div class="bars" aria-hidden="true">
							<i v-for="(bar, i) in waveBars" :key="i" :style="`--h:${bar.h}px;--d:${bar.d}`"></i>
						</div>
						<div class="mini-progress-track" role="progressbar" aria-label="播放进度" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="currentTrack.progress">
							<div class="mini-progress-fill" :style="`--prog: ${currentTrack.progress}%`"></div>
						</div>
						<div class="mini-bottom">
							<span>{{ currentTrack.elapsed }}</span>
							<div class="mini-controls">
								<button type="button" class="icon-btn" data-prev aria-label="上一首" @click="playPrev">‹</button>
								<button type="button" class="play-pill" aria-label="暂停或播放" @click="togglePlay">{{ isPlaying ? 'Ⅱ' : '▶' }}</button>
								<button type="button" class="icon-btn" data-next aria-label="下一首" @click="playNext">›</button>
							</div>
							<span>{{ currentTrack.duration }}</span>
						</div>
					</div>
				</div>
			</section>

			<section class="section" id="player">
				<div class="section-head">
					<h2>不只是播放器，是你的私人频率控制台。</h2>
					<p>POTUNES STUDIO // DESKTOP &amp; MOBILE</p>
				</div>

				<div class="player-toolbar">
					<div class="segmented" role="tablist" aria-label="播放器端切换" :data-active="activePanel">
						<div class="seg-indicator" aria-hidden="true"></div>
						<button type="button" class="seg-btn" role="tab" id="tab-desktop" :aria-selected="activePanel === 'desktop'" aria-controls="panel-desktop" @click="activePanel = 'desktop'">桌面端工作台</button>
						<button type="button" class="seg-btn" role="tab" id="tab-mobile" :aria-selected="activePanel === 'mobile'" aria-controls="panel-mobile" @click="activePanel = 'mobile'">移动端随身听</button>
					</div>
					<span class="scroll-hint">点击下方任意曲目或封面，全站播放器实时联动</span>
				</div>

				<div class="device-stage-wrap" ref="stageWrapRef">
					<div class="device-stage" ref="stageRef">
						<div class="device-panel" :class="{ 'is-active': activePanel === 'desktop' }" role="tabpanel" id="panel-desktop" aria-labelledby="tab-desktop">
							<div class="app-window">
								<div class="app-titlebar">
									<div class="traffic-lights" aria-hidden="true"><span class="tl-red"></span><span class="tl-yellow"></span><span class="tl-green"></span></div>
									<div class="app-search">搜索歌手、专辑或曲目...</div>
									<div class="app-user"><span class="app-user-dot"></span><span>PoTunes Member</span></div>
								</div>

								<div class="app-body">
									<aside class="app-sidebar" aria-label="播放器侧栏">
										<div>
											<div class="side-group-label">DISCOVER</div>
											<div class="side-nav">
												<button type="button" class="side-item" :class="{ 'is-current': currentTrackIdx === idx }" v-for="(label, idx) in ['正在播放', '精选歌单', '午夜电台']" :key="label" @click="selectTrack(idx)">{{ label }}</button>
											</div>
										</div>
										<div>
											<div class="side-group-label">MY PLAYLISTS</div>
											<div class="side-nav">
												<button type="button" class="side-item" :class="{ 'is-current': currentTrackIdx === idx }" v-for="(item, idx) in [{ label: 'Synthwave', color: '#ff2d95' }, { label: 'Electro', color: '#00f0ff' }, { label: 'Dream Pop', color: '#f59e0b' }, { label: 'Alt R&B', color: '#8b5cf6' }]" :key="item.label" @click="selectTrack(idx)">
													<span class="genre-dot" :style="{ background: item.color }"></span>{{ item.label }}
												</button>
											</div>
										</div>
									</aside>

									<div class="app-main">
										<div class="now-split">
											<div class="now-cover" v-html="currentTrack.art"></div>
											<div class="lyrics-box">
												<div class="lyrics-kicker">TRACK {{ currentTrack.id }} // {{ currentTrack.genre }}</div>
												<div>
													<p class="lyric-line" :class="{ 'is-active': line.active }" v-for="(line, i) in currentTrack.lyrics" :key="i">
														{{ line.en }}<span>{{ line.zh }}</span>
													</p>
												</div>
											</div>
										</div>
										<div class="queue-strip">
											<button type="button" class="queue-chip" :class="{ 'is-active': currentTrackIdx === idx }" v-for="(track, idx) in TRACKS.slice(0, 4)" :key="track.id" @click="selectTrack(idx)">
												<div class="queue-thumb" v-html="track.art"></div>
												<div class="queue-info"><b>{{ track.title }}</b><small>{{ track.artist }}</small></div>
											</button>
										</div>
									</div>
								</div>

								<div class="app-dock">
									<div class="dock-track">
										<div class="dock-art" v-html="currentTrack.art"></div>
										<div class="dock-meta"><b>{{ currentTrack.title }}</b><small>{{ currentTrack.artist }}</small></div>
									</div>
									<div class="dock-controls">
										<button type="button" class="icon-btn" aria-label="上一首" @click="playPrev">◀</button>
										<button type="button" class="play-pill" aria-label="播放或暂停" @click="togglePlay">{{ isPlaying ? 'Ⅱ' : '▶' }}</button>
										<button type="button" class="icon-btn" aria-label="下一首" @click="playNext">▶</button>
									</div>
									<div class="dock-right">
										<span>{{ currentTrack.elapsed }} / {{ currentTrack.duration }}</span>
										<div class="vol-track" aria-hidden="true"><div class="vol-fill"></div></div>
									</div>
								</div>
							</div>
						</div>

						<div class="device-panel" :class="{ 'is-active': activePanel === 'mobile' }" role="tabpanel" id="panel-mobile" aria-labelledby="tab-mobile">
							<div class="mobile-pair">
								<div class="phone-shell">
									<div class="phone-notch" aria-hidden="true"></div>
									<div class="phone-art" v-html="currentTrack.art"></div>
									<div class="phone-title"><b>{{ currentTrack.title }}</b><small>{{ currentTrack.artist }} · 2026</small></div>
									<div class="mini-progress-track"><div class="mini-progress-fill" :style="`--prog: ${currentTrack.progress}%`"></div></div>
									<div class="phone-times"><span>{{ currentTrack.elapsed }}</span><span>{{ currentTrack.duration }}</span></div>
									<div class="phone-controls">
										<button type="button" class="icon-btn" aria-label="上一首" @click="playPrev">◀</button>
										<button type="button" class="play-pill" aria-label="播放或暂停" @click="togglePlay">{{ isPlaying ? 'Ⅱ' : '▶' }}</button>
										<button type="button" class="icon-btn" aria-label="下一首" @click="playNext">▶</button>
									</div>
									<div class="phone-pill">Coming Up Next: {{ nextTrack.title }}</div>
								</div>

								<div class="phone-shell">
									<div class="phone-notch" aria-hidden="true"></div>
									<div class="phone-lyrics-head">
										<div class="lyrics-kicker">LIVE TRANSLATION</div>
										<b>{{ currentTrack.title }} · 双语同步歌词</b>
									</div>
									<div class="phone-lyrics">
										<p class="lyric-line" :class="{ 'is-active': line.active }" v-for="(line, i) in currentTrack.lyrics" :key="i">
											{{ line.en }}<span>{{ line.zh }}</span>
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section class="section" id="covers">
				<div class="section-head">
					<h2>给每种心情，一张封面。</h2>
					<p>COVER ARCHIVE // CLICK TO PLAY</p>
				</div>
				<div class="album-grid reveal">
					<button v-for="(track, idx) in TRACKS" :key="track.id" type="button" class="album-card" :class="{ 'is-featured': idx === 0, 'is-playing': currentTrackIdx === idx }" @click="selectTrack(idx)">
						<div class="album-bg" v-html="track.art"></div>
						<div class="album-scrim"></div>
						<div class="album-top">
							<span>{{ track.id }}<span class="album-genre-sep"> // </span><span class="album-genre-txt">{{ track.genre }}</span></span>
							<span class="album-badge">{{ currentTrackIdx === idx ? (isPlaying ? 'PLAYING' : 'PAUSED') : track.duration }}</span>
						</div>
						<div class="album-bottom"><strong>{{ track.title }}</strong><span>{{ track.artist }}</span></div>
					</button>
				</div>
			</section>

			<section class="closing reveal" id="download">
				<h2>下一首，听你喜欢的。</h2>
				<p>PoTunes 破破 · 为欧美音乐打造的桌面与移动播放器</p>
				<div class="closing-actions">
					<div class="dl-group">
						<button type="button" class="btn-primary" @click="onBottomDesktopMain($event)"><span>{{ desktopLabel }}</span></button>
						<button type="button" class="dl-trigger" id="bottom-desktop-trigger" aria-haspopup="true" :aria-expanded="activeMenu === 'bottom-desktop'" aria-controls="bottom-desktop-menu" aria-label="选择桌面端安装包" @click="onMenuTrigger('bottom-desktop', $event)">
							<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 10l4-4 4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
						</button>
						<div class="popover-menu is-up" :class="{ 'is-open': activeMenu === 'bottom-desktop' }" id="bottom-desktop-menu" role="menu" aria-labelledby="bottom-desktop-trigger">
							<button type="button" class="popover-item" role="menuitem" @click="closeAllMenus(false); downloadMac()"><span>macOS 版</span><small>Apple Silicon / Intel</small></button>
							<button type="button" class="popover-item" role="menuitem" @click="closeAllMenus(false); downloadWindows()"><span>Windows 版</span><small>Win 10 / 11 x64</small></button>
						</div>
					</div>

					<div class="dl-group dl-group--cyan">
						<button type="button" class="btn-secondary" :disabled="isIOS" @click="onBottomMobileMain()"><span>{{ mobileLabel }}</span></button>
						<button v-if="!isIOS" type="button" class="dl-trigger--cyan" id="bottom-mobile-trigger" aria-haspopup="true" :aria-expanded="activeMenu === 'bottom-mobile'" aria-controls="bottom-mobile-menu" aria-label="选择移动端安装包" @click="onMenuTrigger('bottom-mobile', $event)">
							<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 10l4-4 4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
						</button>
						<div v-if="!isIOS" class="popover-menu is-up" :class="{ 'is-open': activeMenu === 'bottom-mobile' }" id="bottom-mobile-menu" role="menu" aria-labelledby="bottom-mobile-trigger">
							<button type="button" class="popover-item" role="menuitem" @click="closeAllMenus(false); downloadAndroid()"><span>Android 下载</span><small>APK 安装包</small></button>
						</div>
					</div>

					<a class="btn-online" href="https://music.poche.pink" target="_blank" rel="noopener">▷ 在线聆听 ↗</a>
				</div>
			</section>

			<footer class="footer"><b>破破 PoTunes</b><span>© 2026 PoTunes</span></footer>
		</div>

		<div class="toast" :class="{ 'is-shown': !!toastMessage }" role="status" aria-live="polite">{{ toastMessage }}</div>
	</main>
</template>

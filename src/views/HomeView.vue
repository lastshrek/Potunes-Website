<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getVersionInfo } from '@/api'
import type { VersionInfo } from '@/api/types'
import { CREATOR_PROFILE, OPEN_SOURCE_PROJECTS } from '@/data/creatorData'

gsap.registerPlugin(ScrollTrigger)

const dataDrops = [
	{ left: '4%', height: '62px', duration: '3.2s', delay: '0.2s' },
	{ left: '11%', height: '86px', duration: '4.4s', delay: '1.6s' },
	{ left: '18%', height: '54px', duration: '2.9s', delay: '2.8s' },
	{ left: '25%', height: '94px', duration: '4.9s', delay: '0.6s' },
	{ left: '33%', height: '68px', duration: '3.7s', delay: '2.1s' },
	{ left: '41%', height: '78px', duration: '4.1s', delay: '3.9s' },
	{ left: '49%', height: '58px', duration: '3.0s', delay: '1.0s' },
	{ left: '57%', height: '90px', duration: '4.7s', delay: '2.6s' },
	{ left: '65%', height: '64px', duration: '3.4s', delay: '0.4s' },
	{ left: '73%', height: '98px', duration: '5.2s', delay: '3.3s' },
	{ left: '81%', height: '52px', duration: '2.7s', delay: '1.4s' },
	{ left: '88%', height: '76px', duration: '4.2s', delay: '2.0s' },
	{ left: '95%', height: '66px', duration: '3.6s', delay: '0.9s' },
]

const TRACK_LABELS = [
	{ index: '01', label: '桌面端 2x 实景', tag: 'TRACK 01 · DESKTOP' },
	{ index: '02', label: '神光双语舞台', tag: 'TRACK 02 · GODLIGHT' },
	{ index: '03', label: '移动端与车机', tag: 'TRACK 03 · MOBILE' },
]

const godlightView = ref<'video' | 'still'>('video')
const avatarLoadFailed = ref(false)
const activeMenu = ref<string | null>(null)
const toastMessage = ref('')
const isWindows = ref(false)
const isMacOS = ref(false)
const isIOS = ref(false)
const prefersReduced = ref(false)
const isFinePointer = ref(false)

// Only update reactive tab state on threshold crossing (0..2); continuous scroll visuals write directly to DOM refs
const activeTrackIdx = ref(0)

const rootRef = ref<HTMLElement | null>(null)
const trackZoneRef = ref<HTMLElement | null>(null)
const trackRailRef = ref<HTMLElement | null>(null)
const progressBarRef = ref<HTMLElement | null>(null)
const rulerFillRef = ref<HTMLElement | null>(null)
const moodDesktopRef = ref<HTMLElement | null>(null)
const moodGodlightRef = ref<HTMLElement | null>(null)
const moodMobileRef = ref<HTMLElement | null>(null)
const godlightVideoRef = ref<HTMLVideoElement | null>(null)

const desktopLabel = computed(() => {
	if (isMacOS.value) return '下载 macOS 版'
	if (isWindows.value) return '下载 Windows 版'
	return '下载桌面客户端'
})

const mobileLabel = computed(() => (isIOS.value ? 'iOS 暂不支持直装' : '下载 Android'))

const desktopVersion = ref('2.4.0')

const downloadUrls = ref({
	windows: '',
	mac: 'https://api.poche.pink/updates/PoTunes-2.4.0-arm64.dmg',
	macIntel: 'https://api.poche.pink/updates/PoTunes-2.4.0-x64.dmg',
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
let gsapMm: gsap.MatchMedia | null = null
let horizontalTrigger: ScrollTrigger | null = null
let isTrackVisible = false
let lastTrackProgress = 0

function onFramePointerMove(event: PointerEvent) {
	if (!isFinePointer.value || prefersReduced.value) return
	const el = event.currentTarget as HTMLElement
	const rect = el.getBoundingClientRect()
	const px = (event.clientX - rect.left) / Math.max(rect.width, 1)
	const py = (event.clientY - rect.top) / Math.max(rect.height, 1)
	const rx = ((0.5 - py) * 6).toFixed(2)
	const ry = ((px - 0.5) * 8).toFixed(2)
	el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
	el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
	el.style.setProperty('--rx', `${rx}deg`)
	el.style.setProperty('--ry', `${ry}deg`)
}

function onFramePointerLeave(event: PointerEvent) {
	const el = event.currentTarget as HTMLElement
	el.style.setProperty('--rx', '0deg')
	el.style.setProperty('--ry', '0deg')
}

function showToast(message: string) {
	toastMessage.value = message
	window.clearTimeout(toastTimer)
	toastTimer = window.setTimeout(() => {
		toastMessage.value = ''
	}, 2600)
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
		showToast(`正在获取 ${label} 下载地址`)
	}
}

const downloadMac = () => openDownload(downloadUrls.value.mac, 'macOS 客户端 (Apple Silicon)')
const downloadMacIntel = () => openDownload(downloadUrls.value.macIntel, 'macOS 客户端 (Intel)')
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
		showToast('iOS 暂不支持直接安装')
		return
	}
	downloadAndroid()
}

function smoothScrollToY(y: number) {
	window.scrollTo({
		top: Math.max(0, y),
		behavior: prefersReduced.value ? 'auto' : 'smooth',
	})
}

function scrollToSelector(selector: string, event?: Event) {
	event?.preventDefault()
	const target = document.querySelector<HTMLElement>(selector)
	if (!target) return
	const top = target.getBoundingClientRect().top + window.scrollY - 64
	smoothScrollToY(selector === '#top' ? 0 : top)
}

function scrollToTrack(index: number) {
	if (horizontalTrigger) {
		const targetY =
			horizontalTrigger.start +
			(horizontalTrigger.end - horizontalTrigger.start) * (index / (TRACK_LABELS.length - 1))
		smoothScrollToY(targetY)
		return
	}
	const slide = trackRailRef.value?.children[index] as HTMLElement | undefined
	if (slide) {
		const top = slide.getBoundingClientRect().top + window.scrollY - 76
		smoothScrollToY(top)
	}
}

function syncVideoPlayback(p: number) {
	const video = godlightVideoRef.value
	if (!video) return
	if (godlightView.value !== 'video' || prefersReduced.value || !isTrackVisible) {
		if (!video.paused) video.pause()
		return
	}
	// Play only when approaching or viewing GodLight track (0.12 .. 0.94)
	const inView = p > 0.12 && p < 0.94
	if (inView && video.paused) {
		void video.play().catch(() => {})
	} else if (!inView && !video.paused) {
		video.pause()
	}
}

function applyTrackVisuals(p: number, isDesktopHorizontal = true) {
	lastTrackProgress = p
	const desktop = Math.max(0, 1 - p * 2.2)
	const godlight = Math.max(0, 1 - Math.abs(p - 0.5) * 2.4)
	const mobile = Math.max(0, (p - 0.52) * 2.2)

	if (moodDesktopRef.value) moodDesktopRef.value.style.opacity = desktop.toFixed(3)
	if (moodGodlightRef.value) moodGodlightRef.value.style.opacity = godlight.toFixed(3)
	if (moodMobileRef.value) moodMobileRef.value.style.opacity = mobile.toFixed(3)
	if (rulerFillRef.value) {
		rulerFillRef.value.style.transform = `scaleX(${Math.max(0.06, p).toFixed(4)})`
	}

	const nextIdx = p < 0.34 ? 0 : p < 0.72 ? 1 : 2
	if (nextIdx !== activeTrackIdx.value) {
		activeTrackIdx.value = nextIdx
	}

	if (isDesktopHorizontal) {
		syncVideoPlayback(p)
	}
}

watch(godlightView, () => {
	void nextTick(() => {
		syncVideoPlayback(lastTrackProgress)
	})
})

async function fetchVersions() {
	try {
		const response: any = await getVersionInfo()
		const versions: VersionInfo[] = Array.isArray(response)
			? response
			: Array.isArray(response?.data)
				? response.data
				: []
		versions.forEach((item: VersionInfo) => {
			if (item.platform === 'android' && item.a_url) downloadUrls.value.android = item.a_url
			if (item.platform === 'Windows' && item.a_url) downloadUrls.value.windows = item.a_url
			if (item.platform === 'MacOS') {
				if (item.a_version) desktopVersion.value = item.a_version
				if (item.a_url) {
					downloadUrls.value.mac = item.a_url
					downloadUrls.value.macIntel = item.a_url.includes('-arm64.dmg')
						? item.a_url.replace('-arm64.dmg', '-x64.dmg')
						: item.a_url
				}
			}
		})
	} catch (error: any) {
		console.error('获取版本信息失败:', error?.message ?? error)
	}
}

onMounted(() => {
	const ua = navigator.userAgent.toLowerCase()
	isWindows.value = ua.includes('windows')
	isMacOS.value = ua.includes('macintosh') || ua.includes('mac os x')
	isIOS.value = /iphone|ipad|ipod/.test(ua)

	prefersReduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
	isFinePointer.value = window.matchMedia('(hover: hover) and (pointer: fine)').matches
	if (prefersReduced.value) {
		godlightView.value = 'still'
	}

	void fetchVersions()

	document.addEventListener('click', onDocClick)
	document.addEventListener('keydown', onKeydown)

	// GSAP matchMedia: Native Sticky + Zero-Re-render Horizontal Track (Desktop) & Vertical Flow (Mobile)
	gsapMm = gsap.matchMedia()

	gsapMm.add('(prefers-reduced-motion: no-preference)', () => {
		// Global scroll progress bar updated directly on compositor transform
		ScrollTrigger.create({
			trigger: rootRef.value,
			start: 'top top',
			end: 'bottom bottom',
			onUpdate: (self) => {
				if (progressBarRef.value) {
					progressBarRef.value.style.transform = `scaleX(${self.progress.toFixed(4)})`
				}
			},
		})

		// Creator & Ledger sequential crisp entrance (once: true, never replays on scroll up)
		const creatorHead = rootRef.value?.querySelector('.creator-header')
		if (creatorHead) {
			gsap.from(creatorHead, {
				y: 28,
				opacity: 0,
				duration: 0.72,
				ease: 'power3.out',
				scrollTrigger: { trigger: creatorHead, start: 'top 84%', once: true },
			})
		}

		const rows = rootRef.value?.querySelectorAll('.ledger-row')
		if (rows && rows.length) {
			gsap.from(rows, {
				x: -18,
				opacity: 0,
				duration: 0.55,
				stagger: 0.065,
				ease: 'power3.out',
				scrollTrigger: { trigger: '.oss-ledger', start: 'top 82%', once: true },
			})
		}

		const closingInner = rootRef.value?.querySelector('.closing-inner')
		if (closingInner) {
			gsap.from(closingInner, {
				y: 26,
				opacity: 0,
				duration: 0.7,
				ease: 'power3.out',
				scrollTrigger: { trigger: closingInner, start: 'top 86%', once: true },
			})
		}
	})

	// Desktop (>= 961px): Native CSS position:sticky stage + pure GSAP horizontal scrub (no pin-jump)
	gsapMm.add('(min-width: 961px) and (prefers-reduced-motion: no-preference)', () => {
		const zone = trackZoneRef.value
		const rail = trackRailRef.value
		if (!zone || !rail) return

		const getDistance = () => Math.max(0, rail.scrollWidth - window.innerWidth)

		const tween = gsap.to(rail, {
			x: () => -getDistance(),
			ease: 'none',
			force3D: true,
			scrollTrigger: {
				trigger: zone,
				start: 'top 64px',
				end: 'bottom bottom',
				scrub: 0.2,
				invalidateOnRefresh: true,
				onEnter: () => {
					isTrackVisible = true
					syncVideoPlayback(lastTrackProgress)
				},
				onEnterBack: () => {
					isTrackVisible = true
					syncVideoPlayback(lastTrackProgress)
				},
				onLeave: () => {
					isTrackVisible = false
					if (godlightVideoRef.value && !godlightVideoRef.value.paused) godlightVideoRef.value.pause()
				},
				onLeaveBack: () => {
					isTrackVisible = false
					if (godlightVideoRef.value && !godlightVideoRef.value.paused) godlightVideoRef.value.pause()
				},
				onUpdate: (self) => {
					applyTrackVisuals(self.progress, true)
				},
			},
		})

		horizontalTrigger = tween.scrollTrigger ?? null

		return () => {
			horizontalTrigger = null
			isTrackVisible = false
		}
	})

	// Mobile/Tablet (< 961px): vertical chapters with mood tracking & video visibility on scroll
	gsapMm.add('(max-width: 960px)', () => {
		const slides = trackRailRef.value?.querySelectorAll<HTMLElement>('.h-slide') ?? []
		slides.forEach((slide, idx) => {
			ScrollTrigger.create({
				trigger: slide,
				start: 'top 60%',
				end: 'bottom 40%',
				onEnter: () => {
					applyTrackVisuals(idx / 2, false)
					if (idx === 1 && !prefersReduced.value && godlightView.value === 'video') {
						void godlightVideoRef.value?.play().catch(() => {})
					} else if (idx !== 1 && godlightVideoRef.value && !godlightVideoRef.value.paused) {
						godlightVideoRef.value.pause()
					}
				},
				onEnterBack: () => {
					applyTrackVisuals(idx / 2, false)
					if (idx === 1 && !prefersReduced.value && godlightView.value === 'video') {
						void godlightVideoRef.value?.play().catch(() => {})
					} else if (idx !== 1 && godlightVideoRef.value && !godlightVideoRef.value.paused) {
						godlightVideoRef.value.pause()
					}
				},
			})
		})
	})
})

onUnmounted(() => {
	document.removeEventListener('click', onDocClick)
	document.removeEventListener('keydown', onKeydown)
	window.clearTimeout(toastTimer)
	gsapMm?.revert()
	horizontalTrigger = null
})
</script>

<template>
	<div class="site-root" ref="rootRef">
		<a class="skip-link" href="#main-content">跳到正文</a>

		<!-- Original PoTunes Cyber Grid, Horizontal Scan Beam & Vertical Cyan Data Drops -->
		<div class="cyber-grid-bg" aria-hidden="true"></div>
		<div class="scan-beam" aria-hidden="true"></div>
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

		<!-- Dynamic 3-Channel Chapter Mood Wash (Desktop Cyan -> GodLight Warm Amber -> Mobile Rose) -->
		<div class="mood-stage" aria-hidden="true">
			<div class="mood-layer mood-layer--desktop" ref="moodDesktopRef" style="opacity: 1;"></div>
			<div class="mood-layer mood-layer--godlight" ref="moodGodlightRef" style="opacity: 0;"></div>
			<div class="mood-layer mood-layer--mobile" ref="moodMobileRef" style="opacity: 0;"></div>
		</div>
		<div class="cyber-vignette" aria-hidden="true"></div>

		<!-- Global Reading Progress Fiber -->
		<div
			class="scroll-progress"
			ref="progressBarRef"
			style="transform: scaleX(0);"
			aria-hidden="true"
		></div>

		<header class="site-header">
			<div class="wrap nav-inner">
				<a class="brand" href="#top" aria-label="破破 PoTunes 首页" @click="scrollToSelector('#top', $event)">
					<span class="brand-dot" aria-hidden="true"></span>
					<span class="brand-zh">破破</span>
					<span class="brand-en">PoTunes</span>
				</a>
				<nav class="nav-links" aria-label="页面导航">
					<a href="#tracks" @click="scrollToSelector('#tracks', $event)">三端音轨</a>
					<a href="#creator" @click="scrollToSelector('#creator', $event)">作者与开源</a>
					<a href="#download" @click="scrollToSelector('#download', $event)">客户端下载</a>
				</nav>
				<a class="nav-online" href="https://music.poche.pink" target="_blank" rel="noopener">
					在线聆听 <span aria-hidden="true">↗</span>
				</a>
			</div>
		</header>

		<main id="main-content">
			<!-- Act 1: Original PoTunes 3-Layer Glitch Title + Dual Neon Underline + Full-Viewport Stage -->
			<section class="hero-stage" id="top">
				<div class="wrap hero-center">
					<h1 class="hero-title" id="hero-glitch" aria-label="破破">
						<span class="glitch-layer glitch-pink" aria-hidden="true">破破</span>
						<span class="glitch-layer glitch-cyan" aria-hidden="true">破破</span>
						<span class="title-face">破破</span>
					</h1>

					<div class="hero-tagline-wrap">
						<p class="hero-tagline">
							欧美音乐的 <span class="tagline-accent">破界之选</span>
						</p>
						<span class="tagline-line tagline-line--pink" aria-hidden="true"></span>
						<span class="tagline-line tagline-line--cyan" aria-hidden="true"></span>
					</div>

					<p class="hero-lead">
						发现、收藏你喜爱的欧美音乐。支持桌面与移动多端同步，随时随地享受纯净高码率听觉体验。
					</p>

					<div class="cta-row cta-row--center">
						<div class="dl-group">
							<button class="btn-primary" type="button" @click="onDesktopMain($event)">
								{{ desktopLabel }}
							</button>
							<button
								class="btn-primary btn-caret"
								type="button"
								id="desktop-menu-trigger"
								aria-label="选择桌面端版本"
								aria-haspopup="menu"
								aria-controls="desktop-menu"
								:aria-expanded="activeMenu === 'desktop'"
								@click="onMenuTrigger('desktop', $event)"
							>
								<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
									<polyline points="6 9 12 15 18 9" />
								</svg>
							</button>
							<div class="popover" :class="{ open: activeMenu === 'desktop' }" id="desktop-menu" role="menu">
								<button class="popover-item" type="button" role="menuitem" @click="downloadMac">
									<strong>macOS (Apple Silicon)</strong>
									<span>M1 – M4 系列芯片 (.dmg)</span>
								</button>
								<button class="popover-item" type="button" role="menuitem" @click="downloadMacIntel">
									<strong>macOS (Intel)</strong>
									<span>Intel 芯片 Mac (.dmg)</span>
								</button>
								<button class="popover-item" type="button" role="menuitem" @click="downloadWindows">
									<strong>Windows 客户端</strong>
									<span>Windows 10 / 11 (x64)</span>
								</button>
							</div>
						</div>

						<div class="dl-group">
							<button class="btn-secondary" type="button" @click="onMobileMain">
								{{ mobileLabel }}
							</button>
							<button
								class="btn-secondary btn-caret"
								type="button"
								id="mobile-menu-trigger"
								aria-label="展开移动端选项"
								aria-haspopup="menu"
								aria-controls="mobile-menu"
								:aria-expanded="activeMenu === 'mobile'"
								@click="onMenuTrigger('mobile', $event)"
							>
								<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
									<polyline points="6 9 12 15 18 9" />
								</svg>
							</button>
							<div class="popover" :class="{ open: activeMenu === 'mobile' }" id="mobile-menu" role="menu">
								<button class="popover-item" type="button" role="menuitem" @click="downloadAndroid">
									<strong>Android APK</strong>
									<span>手机与平板</span>
								</button>
								<div class="popover-item is-disabled" role="menuitem" aria-disabled="true">
									<strong>iOS 客户端</strong>
									<span>暂未上架 App Store</span>
								</div>
							</div>
						</div>

						<a class="btn-ghost" href="https://music.poche.pink" target="_blank" rel="noopener">
							在线聆听 <span aria-hidden="true">↗</span>
						</a>
					</div>

					<p class="hero-platforms">macOS · Windows · Android · Web · MIT 开源</p>
				</div>

				<a class="scroll-cue" href="#tracks" aria-label="向下滑动进入横向音轨画廊" @click="scrollToSelector('#tracks', $event)">
					<span class="scroll-cue-line" aria-hidden="true"></span>
					<span class="scroll-cue-label">向下滑动进入三端音轨</span>
				</a>
			</section>

			<!-- Act 2: Native Sticky Stage + GSAP Horizontal Track Gallery & Chapter Color Morph -->
			<section class="track-scroll-container" id="tracks" ref="trackZoneRef">
				<div class="track-sticky">
					<div class="track-hud">
						<div class="wrap track-hud-inner">
							<div class="track-ruler" role="tablist" aria-label="三端音轨章节切换">
								<button
									v-for="(item, idx) in TRACK_LABELS"
									:key="item.index"
									type="button"
									role="tab"
									class="ruler-btn"
									:class="{ 'is-active': activeTrackIdx === idx }"
									:aria-selected="activeTrackIdx === idx"
									@click="scrollToTrack(idx)"
								>
									<span class="ruler-num">{{ item.index }}</span>
									<span class="ruler-name">{{ item.label }}</span>
								</button>
								<div class="ruler-progress" aria-hidden="true">
									<span class="ruler-fill" ref="rulerFillRef" style="transform: scaleX(0.06);"></span>
								</div>
							</div>

							<a class="skip-track-link" href="#creator" @click="scrollToSelector('#creator', $event)">
								跳过画廊 <span aria-hidden="true">↓</span>
							</a>
						</div>
					</div>

					<div class="track-viewport">
						<div class="h-rail" ref="trackRailRef">
						<!-- Track 01: Desktop 2x Retina Real Client -->
						<article class="h-slide" id="desktop">
							<div class="wrap slide-grid">
								<div class="slide-copy">
									<span class="slide-index">01 / 03</span>
									<h2 class="slide-title">桌面端 v{{ desktopVersion }}<br />暗黑极简曲库。</h2>
									<p class="slide-desc">
										精选合集、专辑档案与底部封面取色彗星进度条同屏呈现，冷青赛博底色克制不抢眼，切回工作窗口也能通过 macOS 顶部菜单栏随时看词。
									</p>
									<ul class="slide-points">
										<li>专辑封面 ColorThief 实时取色，进度条与音量条自动呼应</li>
										<li>支持 macOS 菜单栏封面歌词、单曲电台、听歌回顾与一键在线更新</li>
									</ul>
									<a class="text-link" href="https://github.com/lastshrek/Polayer-Desktop" target="_blank" rel="noopener">
										查看桌面端开源代码 Polayer-Desktop <span aria-hidden="true">↗</span>
									</a>
								</div>

								<figure
									class="slide-media-shell specular-shell"
									@pointermove="onFramePointerMove"
									@pointerleave="onFramePointerLeave"
								>
									<div class="specular-rim" aria-hidden="true"></div>
									<img
										src="/showcase/desktop-home-hd.png"
										:alt="`破破桌面端 v${desktopVersion} 真实运行界面：深色侧栏、精选合集与底部封面取色彗星进度条`"
										width="2880"
										height="1800"
										class="slide-plate"
										fetchpriority="high"
									/>
								</figure>
							</div>
						</article>

						<!-- Track 02: GodLight Bilingual Stage (1920x1200 Live Video + Warm Amber Mood Morph) -->
						<article class="h-slide" id="godlight">
							<div class="wrap slide-grid">
								<div class="slide-copy">
									<div class="slide-head-inline">
										<span class="slide-index">02 / 03</span>
										<div class="view-switch" role="group" aria-label="神光实景模式">
											<button
												type="button"
												class="view-switch-btn"
												:class="{ 'is-active': godlightView === 'video' }"
												:aria-pressed="godlightView === 'video'"
												@click="godlightView = 'video'"
											>
												实机录屏
											</button>
											<button
												type="button"
												class="view-switch-btn"
												:class="{ 'is-active': godlightView === 'still' }"
												:aria-pressed="godlightView === 'still'"
												@click="godlightView = 'still'"
											>
												高清定格
											</button>
										</div>
									</div>

									<h2 class="slide-title">把歌词唱成<br />一场光影。</h2>
									<p class="slide-desc">
										滑入这一幕，整页环境光晕无缝共振为当前专辑的暖琥珀色温。四层光学漫反射、斜向光束与悬浮光尘，让每一首欧美歌都有独立舞台。
									</p>
									<ul class="slide-points">
										<li>中英双语大字动态歌词，支持一键切换译文与纯享模式</li>
										<li>实机 1920×1200 高清录屏呈现真实光束与彗星进度流动</li>
									</ul>
								</div>

								<figure
									class="slide-media-shell slide-media-shell--cinema specular-shell"
									@pointermove="onFramePointerMove"
									@pointerleave="onFramePointerLeave"
								>
									<div class="specular-rim" aria-hidden="true"></div>
									<video
										v-if="godlightView === 'video' && !prefersReduced"
										ref="godlightVideoRef"
										class="slide-plate slide-plate--cover"
										src="/showcase/desktop-godlight.mp4"
										poster="/showcase/desktop-godlight-hd.png"
										muted
										loop
										playsinline
										preload="metadata"
										aria-label="破破神光动态歌词与光束舞台实时运行录屏"
									></video>
									<img
										v-else
										class="slide-plate slide-plate--cover"
										src="/showcase/desktop-godlight-hd.png"
										alt="破破神光动态歌词高清定格画面"
										width="1920"
										height="1200"
										loading="lazy"
									/>
								</figure>
							</div>
						</article>

						<!-- Track 03: Mobile & Car Dual 3x Portrait Showcase -->
						<article class="h-slide" id="mobile">
							<div class="wrap slide-grid">
								<div class="slide-copy">
									<span class="slide-index">03 / 03</span>
									<h2 class="slide-title">离了桌面，<br />手机与车机一样顺手。</h2>
									<p class="slide-desc">
										Web 移动端与 Flutter 原生端延续同一套暗黑美学。底部三栏快捷导航单手即可探索切歌，点开全屏即刻进入竖屏神光歌词舞台。
									</p>
									<ul class="slide-points">
										<li>3 倍超清竖屏渲染，双语大字在手机上依然舒展好读</li>
										<li>Flutter 端支持后台媒体中心、灵动岛进度同步与横屏车载驾驶台</li>
									</ul>
									<a class="text-link" href="https://github.com/lastshrek/Polayer-Mobile" target="_blank" rel="noopener">
										查看移动端开源代码 Polayer-Mobile <span aria-hidden="true">↗</span>
									</a>
								</div>

								<div class="mobile-plates">
									<figure class="portrait-plate">
										<div
											class="tilt-card specular-shell"
											@pointermove="onFramePointerMove"
											@pointerleave="onFramePointerLeave"
										>
											<div class="specular-rim" aria-hidden="true"></div>
											<img
												src="/showcase/mobile-home-hd.png"
												alt="破破移动端发现页 3x 高清实机截图"
												width="1170"
												height="2532"
												loading="lazy"
											/>
										</div>
										<figcaption>曲库发现与底部播控</figcaption>
									</figure>

									<figure class="portrait-plate portrait-plate--offset">
										<div
											class="tilt-card specular-shell"
											@pointermove="onFramePointerMove"
											@pointerleave="onFramePointerLeave"
										>
											<div class="specular-rim" aria-hidden="true"></div>
											<img
												src="/showcase/mobile-godlight-hd.png"
												alt="破破移动端单手神光动态歌词页 3x 高清实机截图"
												width="1170"
												height="2532"
												loading="lazy"
											/>
										</div>
										<figcaption>单手神光歌词舞台</figcaption>
									</figure>
								</div>
							</div>
						</article>
						</div>
					</div>
				</div>
			</section>

			<!-- Act 3: Return to Vertical — Creator & Open-Source Liner Notes Ledger -->
			<section class="section section--scrim" id="creator">
				<div class="wrap">
					<div class="creator-header">
						<div class="creator-id">
							<img
								v-if="!avatarLoadFailed"
								:src="CREATOR_PROFILE.avatarUrl"
								:alt="`${CREATOR_PROFILE.name} 头像`"
								width="64"
								height="64"
								class="creator-avatar"
								loading="lazy"
								@error="avatarLoadFailed = true"
							/>
							<span v-else class="creator-avatar creator-avatar--fallback" aria-hidden="true">
								{{ CREATOR_PROFILE.initials }}
							</span>
							<div class="creator-meta">
								<div class="creator-name-line">
									<h2 class="creator-name">{{ CREATOR_PROFILE.name }}</h2>
									<span class="creator-handle">{{ CREATOR_PROFILE.handle }}</span>
								</div>
								<p class="creator-bio">{{ CREATOR_PROFILE.bio }}</p>
							</div>
						</div>

						<div class="creator-links">
							<a
								v-for="social in CREATOR_PROFILE.socials"
								:key="social.label"
								:href="social.href"
								:target="social.href.startsWith('mailto:') ? undefined : '_blank'"
								:rel="social.href.startsWith('mailto:') ? undefined : 'noopener'"
								class="creator-link"
							>
								{{ social.label }} <span aria-hidden="true">↗</span>
							</a>
						</div>
					</div>

					<div class="oss-ledger" aria-label="作者开源项目目录">
						<a
							v-for="project in OPEN_SOURCE_PROJECTS"
							:key="project.repo"
							:href="project.url"
							target="_blank"
							rel="noopener"
							class="ledger-row"
							:class="{ 'is-featured': project.featured }"
						>
							<span class="ledger-num">{{ project.index }}</span>
							<div class="ledger-title-group">
								<strong class="ledger-name">{{ project.name }}</strong>
								<span class="ledger-stack">{{ project.stack }}</span>
							</div>
							<p class="ledger-summary">{{ project.summary }}</p>
							<span class="ledger-arrow" aria-hidden="true">↗</span>
						</a>
					</div>
				</div>
			</section>

			<!-- Act 4: Quiet Download Closing Band -->
			<section class="closing" id="download">
				<div class="wrap closing-inner">
					<h2 class="closing-title">现在就能听。</h2>
					<p class="closing-sub">在浏览器里直接打开，或安装对应系统的本地客户端。</p>

					<div class="cta-row cta-row--center">
						<div class="dl-group">
							<button class="btn-primary" type="button" @click="onBottomDesktopMain($event)">
								{{ desktopLabel }}
							</button>
							<button
								class="btn-primary btn-caret"
								type="button"
								id="bottom-desktop-trigger"
								aria-label="选择桌面端版本"
								aria-haspopup="menu"
								aria-controls="bottom-desktop-menu"
								:aria-expanded="activeMenu === 'bottom-desktop'"
								@click="onMenuTrigger('bottom-desktop', $event)"
							>
								<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
									<polyline points="6 9 12 15 18 9" />
								</svg>
							</button>
							<div class="popover popover--up" :class="{ open: activeMenu === 'bottom-desktop' }" id="bottom-desktop-menu" role="menu">
								<button class="popover-item" type="button" role="menuitem" @click="downloadMac">
									<strong>macOS (Apple Silicon)</strong>
									<span>M1 – M4 系列芯片 (.dmg)</span>
								</button>
								<button class="popover-item" type="button" role="menuitem" @click="downloadMacIntel">
									<strong>macOS (Intel)</strong>
									<span>Intel 芯片 Mac (.dmg)</span>
								</button>
								<button class="popover-item" type="button" role="menuitem" @click="downloadWindows">
									<strong>Windows 客户端</strong>
									<span>Windows 10 / 11 (x64)</span>
								</button>
							</div>
						</div>

						<div class="dl-group">
							<button class="btn-secondary" type="button" @click="onMobileMain">
								{{ mobileLabel }}
							</button>
							<button
								class="btn-secondary btn-caret"
								type="button"
								id="bottom-mobile-trigger"
								aria-label="展开移动端选项"
								aria-haspopup="menu"
								aria-controls="bottom-mobile-menu"
								:aria-expanded="activeMenu === 'bottom-mobile'"
								@click="onMenuTrigger('bottom-mobile', $event)"
							>
								<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
									<polyline points="6 9 12 15 18 9" />
								</svg>
							</button>
							<div class="popover popover--up" :class="{ open: activeMenu === 'bottom-mobile' }" id="bottom-mobile-menu" role="menu">
								<button class="popover-item" type="button" role="menuitem" @click="downloadAndroid">
									<strong>Android APK</strong>
									<span>手机与平板</span>
								</button>
								<div class="popover-item is-disabled" role="menuitem" aria-disabled="true">
									<strong>iOS 客户端</strong>
									<span>暂未上架 App Store</span>
								</div>
							</div>
						</div>

						<a class="btn-ghost" href="https://music.poche.pink" target="_blank" rel="noopener">
							在线聆听 <span aria-hidden="true">↗</span>
						</a>
					</div>
				</div>
			</section>
		</main>

		<footer class="site-footer">
			<div class="wrap footer-inner">
				<span>破破 PoTunes</span>
				<span class="footer-meta">MIT Open Source · © 2026 Purchas Raul</span>
			</div>
		</footer>

		<div class="toast" :class="{ show: Boolean(toastMessage) }" role="status" aria-live="polite">
			{{ toastMessage }}
		</div>
	</div>
</template>

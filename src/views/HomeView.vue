<template>
	<main class="min-h-screen bg-cyber-dark text-white relative overflow-hidden">
		<!-- Cyber Grid Background -->
		<div class="absolute inset-0 cyber-grid-bg z-0"></div>
		
		<!-- Gradient Orbs -->
		<div class="absolute inset-0 z-0 overflow-hidden">
			<div class="absolute w-[600px] h-[600px] bg-gradient-to-r from-cyber-pink/20 to-cyber-purple/20 rounded-full blur-[120px] -top-40 -left-40 animate-pulse"></div>
			<div class="absolute w-[500px] h-[500px] bg-gradient-to-r from-cyber-cyan/20 to-cyber-pink/20 rounded-full blur-[100px] -bottom-40 -right-40 animate-pulse" style="animation-delay: 1s;"></div>
		</div>

		<!-- Floating Circuit Elements -->
		<div class="absolute inset-0 z-10 overflow-hidden pointer-events-none">
			<svg class="absolute w-12 h-12 text-cyber-pink/20 float-rotate" style="top: 8%; left: 5%">
				<circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="1"/>
				<circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
				<line x1="24" y1="4" x2="24" y2="44" stroke="currentColor" stroke-width="1"/>
				<line x1="4" y1="24" x2="44" y2="24" stroke="currentColor" stroke-width="1"/>
			</svg>
			
			<svg class="absolute w-8 h-8 text-cyber-cyan/15 float-rotate" style="top: 15%; right: 10%; animation-delay: 0.5s;">
				<rect x="4" y="4" width="24" height="24" rx="4" fill="none" stroke="currentColor" stroke-width="1"/>
				<line x1="4" y1="16" x2="28" y2="16" stroke="currentColor" stroke-width="1"/>
			</svg>
			
			<svg class="absolute w-10 h-10 text-cyber-purple/15 float-rotate" style="bottom: 20%; left: 8%; animation-delay: 1s;">
				<polygon points="24,4 44,24 24,44 4,24" fill="none" stroke="currentColor" stroke-width="1"/>
				<circle cx="24" cy="24" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
			</svg>
			
			<svg class="absolute w-6 h-6 text-cyber-pink/10 float-rotate" style="bottom: 30%; right: 15%; animation-delay: 1.5s;">
				<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1"/>
				<line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" stroke-width="1"/>
				<line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="1"/>
			</svg>
		</div>

		<!-- Content -->
		<div class="relative z-40">
			<!-- Hero Section -->
			<section class="container mx-auto px-4 pt-24 pb-20">
				<div class="text-center max-w-4xl mx-auto">
					<!-- Glitch Title -->
					<h1 class="text-6xl md:text-8xl font-black mb-6 relative">
						<span class="relative inline-block">
							<span class="absolute inset-0 text-cyber-pink/50 glitch-text" aria-hidden="true">破破</span>
							<span class="relative bg-gradient-to-r from-cyber-pink via-cyber-purple to-cyber-cyan bg-clip-text text-transparent">
								破破
							</span>
						</span>
					</h1>
					
					<!-- Subtitle with neon underline -->
					<div class="relative inline-block mb-8">
						<p class="text-2xl md:text-3xl text-gray-300">
							欧美音乐的<span class="text-cyber-cyan neon-glow-cyan">破界之选</span>
						</p>
						<div class="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-pink via-cyber-purple to-cyber-cyan"></div>
					</div>

					<p class="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
						发现、收藏你喜爱的欧美音乐。支持多平台同步，随时随地享受高品质音乐体验。
					</p>

					<!-- Download Buttons -->
					<div class="flex flex-wrap gap-4 justify-center">
						<!-- Desktop Download -->
						<div class="relative group">
							<button
								class="relative px-8 py-4 rounded-lg font-bold text-white overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
								@click="downloadDesktopClient"
							>
								<span class="absolute inset-0 bg-gradient-to-r from-cyber-pink to-cyber-purple opacity-80"></span>
								<span class="absolute inset-0 bg-gradient-to-r from-cyber-pink to-cyber-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></span>
								<span class="relative inline-flex items-center gap-2">
									<svg v-if="isMacOS" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
										<path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
									</svg>
									<svg v-else-if="isWindows" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
										<path d="M3 12V6.75l6-1.32v6.48L3 12m17-9v8.75l-10 .15V5.21L20 3M3 13l6 .09v6.81l-6-1.15V13m17 .25V22l-10-1.91V13.1l10 .15z"/>
									</svg>
									<svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
										<path d="M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
									</svg>
									<span>{{ desktopButtonText }}</span>
								</span>
							</button>
							
							<!-- Dropdown -->
							<div class="absolute left-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
								<div class="glass rounded-lg border border-cyber-pink/30 overflow-hidden">
									<button
										class="w-full px-4 py-3 text-left hover:bg-cyber-pink/10 transition-colors inline-flex items-center gap-3"
										@click="downloadMacClient"
									>
										<svg class="w-5 h-5 text-cyber-cyan" fill="currentColor" viewBox="0 0 24 24">
											<path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
										</svg>
										<span class="text-white">macOS 版</span>
									</button>
									<button
										class="w-full px-4 py-3 text-left hover:bg-cyber-pink/10 transition-colors inline-flex items-center gap-3 border-t border-cyber-pink/20"
										@click="downloadWindowsClient"
									>
										<svg class="w-5 h-5 text-cyber-cyan" fill="currentColor" viewBox="0 0 24 24">
											<path d="M3 12V6.75l6-1.32v6.48L3 12m17-9v8.75l-10 .15V5.21L20 3M3 13l6 .09v6.81l-6-1.15V13m17 .25V22l-10-1.91V13.1l10 .15z"/>
										</svg>
										<span class="text-white">Windows 版</span>
									</button>
								</div>
							</div>
						</div>

						<!-- Mobile Download -->
						<div class="relative group">
							<button
								class="relative px-8 py-4 rounded-lg font-bold text-white overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 border border-cyber-cyan"
								@click="downloadMobileApp"
							>
								<span class="relative inline-flex items-center gap-2">
									<svg v-if="isIOS" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
										<path d="M16 2c1.1 0 2 .9 2 2v16c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h8zm-4 14c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zm3-12H9c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V5c0-.55-.45-1-1-1z"/>
									</svg>
									<svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
										<path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.59.59 0 00-.73.22l-1.8 3.12c.52-.33 1.14-.52 1.79-.52 1.79 0 2.4 1.04 2.4 1.04-.09-.52-.26-1.02-.73-1.4-.46-.38-1.04-.61-1.73-.61-.45 0-.87.1-1.25.28l-1.45-2.51c-.21-.37-.63-.54-1.05-.43-.4.11-.62.53-.48.89l1.84 3.16c-.53.35-.93.82-1.18 1.36-.24.53-.34 1.1-.28 1.68.04.27.13.53.26.77-.38.21-.78.38-1.21.5-.44.13-.91.2-1.39.21-.05-.16-.09-.31-.13-.47-.38-1.66.17-3.26 1.22-4.52 1.14-1.36 3.04-1.54 4.54-.58 1.1.7 1.65 1.95 1.44 3.18-.18 1.02-.84 1.9-1.81 2.4-.33.17-.69.28-1.06.34-.1-.26-.23-.51-.38-.74-.3-.47-.7-.87-1.17-1.18l-.01 1.57c.03.64.17 1.25.41 1.82.24.56.58 1.07 1.01 1.5.44.44.96.77 1.53 1.01.57.24 1.18.38 1.82.41.64.03 1.27-.06 1.85-.26.58-.2 1.1-.5 1.52-.89.42-.39.76-.86.99-1.38.23-.52.34-1.08.31-1.65-.02-.42-.1-.83-.23-1.22l.62-.62c.4.58.61 1.3.56 2.02-.06.87-.53 1.66-1.28 2.18-.81.56-1.86.73-2.86.46-.52-.14-1-.39-1.41-.73-.41-.34-.74-.76-.97-1.23-.23-.48-.37-1-.43-1.54-.05-.53.01-1.07.18-1.58l1.37-.96c.28-.2.34-.59.14-.88-.2-.28-.59-.34-.88-.14l-1.38.97-.76-.53c-.27-.19-.33-.58-.14-.87.19-.29.58-.36.87-.17l.78.55.97-.68c.27-.19.33-.58.14-.87-.19-.29-.58-.36-.87-.17l-.99.7c.08-.22.19-.43.32-.63l2.14-1.5c.28-.2.34-.59.14-.88-.2-.28-.59-.34-.88-.14l-2.16 1.52c-.24-.18-.51-.33-.79-.44-.28-.11-.58-.17-.88-.18-.3-.01-.6.04-.88.14-.28.1-.54.26-.77.45-.23.2-.43.43-.59.69-.16.25-.29.53-.38.82-.09.28-.14.58-.15.88v.12l-.89.63c-.24.17-.32.5-.17.76.15.26.47.38.73.29l.91-.64c.19.16.41.29.65.39.24.1.49.17.75.2.26.03.53.02.79-.02.26-.05.51-.13.74-.24.23-.11.45-.25.65-.41l1.17.82c.18.13.44.1.58-.08.14-.18.1-.44-.1-.57l-1.18-.83c.25-.26.46-.55.63-.87.17-.32.28-.66.34-1.01.06-.35.07-.71.02-1.07-.05-.35-.15-.7-.29-1.02l.62-.62c.32.48.5 1.04.51 1.62.01.57-.13 1.13-.4 1.62-.27.5-.66.92-1.13 1.23-.47.31-1.02.51-1.6.58l.08 1.76c-.02.25.07.5.26.66.19.16.45.22.7.16.25-.06.45-.22.55-.44l.06 1.3c.01.26.23.47.5.47.27 0 .49-.21.5-.47l-.01-1.27c.46.05.91.01 1.35-.13.44-.13.85-.35 1.21-.63.36-.29.67-.65.91-1.07.24-.42.41-.88.5-1.36.09-.48.1-.97.03-1.45-.07-.48-.23-.94-.47-1.36l.62-.62c.4.58.61 1.3.56 2.02-.06.87-.53 1.66-1.28 2.18-.81.56-1.86.73-2.86.46-.52-.14-1-.39-1.41-.73-.41-.34-.74-.76-.97-1.23-.23-.48-.37-1-.43-1.54z"/>
									</svg>
									<span>{{ mobileButtonText }}</span>
								</span>
							</button>
							
							<!-- Mobile Dropdown -->
							<div class="absolute left-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
								<div class="glass rounded-lg border border-cyber-cyan/30 overflow-hidden">
									<button
										class="w-full px-4 py-3 text-left hover:bg-cyber-cyan/10 transition-colors inline-flex items-center gap-3"
										@click="downloadIOSApp"
									>
										<svg class="w-5 h-5 text-cyber-pink" fill="currentColor" viewBox="0 0 24 24">
											<path d="M16 2c1.1 0 2 .9 2 2v16c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h8zm-4 14c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zm3-12H9c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V5c0-.55-.45-1-1-1z"/>
										</svg>
										<span class="text-white">TestFlight</span>
									</button>
									<button
										class="w-full px-4 py-3 text-left hover:bg-cyber-cyan/10 transition-colors inline-flex items-center gap-3 border-t border-cyber-cyan/20"
										@click="downloadAndroidApp"
									>
										<svg class="w-5 h-5 text-cyber-pink" fill="currentColor" viewBox="0 0 24 24">
											<path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.59.59 0 00-.73.22l-1.8 3.12c.52-.33 1.14-.52 1.79-.52 1.79 0 2.4 1.04 2.4 1.04-.09-.52-.26-1.02-.73-1.4-.46-.38-1.04-.61-1.73-.61-.45 0-.87.1-1.25.28l-1.45-2.51c-.21-.37-.63-.54-1.05-.43-.4.11-.62.53-.48.89l1.84 3.16c-.53.35-.93.82-1.18 1.36-.24.53-.34 1.1-.28 1.68.04.27.13.53.26.77-.38.21-.78.38-1.21.5-.44.13-.91.2-1.39.21z"/>
										</svg>
										<span class="text-white">安卓下载</span>
									</button>
								</div>
							</div>
						</div>

						<!-- Online Listen Button -->
						<button
							class="relative px-8 py-4 rounded-lg font-bold text-white overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
							@click="goToOnlinePlayer"
						>
							<span class="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-pink opacity-80"></span>
							<span class="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-pink opacity-0 hover:opacity-100 transition-opacity duration-300 blur-xl"></span>
							<span class="relative inline-flex items-center gap-2">
								<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
									<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
								</svg>
								<span>在线聆听</span>
							</span>
						</button>
					</div>
				</div>
			</section>

			<!-- Screenshots Section -->
			<section class="container mx-auto px-4 py-20">
				<div class="text-center mb-16">
					<h2 class="text-4xl font-bold mb-4">
						<span class="text-gradient">界面展示</span>
					</h2>
					<div class="w-24 h-1 bg-gradient-to-r from-cyber-pink to-cyber-cyan mx-auto"></div>
				</div>

				<!-- Mobile Screenshots -->
				<div class="mb-16">
					<h3 class="text-2xl font-bold mb-8 text-gray-300 text-center">移动端</h3>
					<div class="flex flex-wrap justify-center gap-6">
						<div
							v-for="(image, index) in mobileScreenshots"
							:key="index"
							class="w-[260px] cursor-pointer transition-all duration-300 hover:scale-105"
							:class="[mobileActiveIndex === index ? 'opacity-100' : 'opacity-50']"
							@click="mobileActiveIndex = index"
						>
							<div class="relative rounded-2xl overflow-hidden border-2 border-cyber-pink/30 hover:border-cyber-pink transition-colors">
								<div class="relative pb-[216.67%]">
									<img :src="image.url" :alt="image.alt" class="absolute inset-0 w-full h-full object-cover" />
								</div>
								<div class="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-cyber-dark to-transparent">
									<p class="text-center text-sm font-medium text-white">{{ image.alt }}</p>
								</div>
							</div>
						</div>
					</div>
				</div>

				<!-- PC Screenshots -->
				<div>
					<h3 class="text-2xl font-bold mb-8 text-gray-300 text-center">桌面端</h3>
					<div class="overflow-hidden rounded-2xl border-2 border-cyber-cyan/30">
						<div class="flex transition-transform duration-500" :style="{ transform: `translateX(-${pcActiveIndex * 100}%)` }">
							<div v-for="(image, index) in pcScreenshots" :key="index" class="w-full flex-shrink-0">
								<div class="relative pb-[56.25%]">
									<img :src="image.url" :alt="image.alt" class="absolute inset-0 w-full h-full object-cover" />
								</div>
							</div>
						</div>
						<div class="flex justify-center gap-2 p-4 bg-cyber-darkLight/80">
							<button
								v-for="(_, index) in pcScreenshots"
								:key="index"
								@click="pcActiveIndex = index"
								class="w-3 h-3 rounded-full transition-all duration-300"
								:class="[pcActiveIndex === index ? 'bg-cyber-pink w-8' : 'bg-gray-600 hover:bg-cyber-cyan']"
							></button>
						</div>
					</div>
				</div>
			</section>

			<!-- Features Section -->
			<section class="container mx-auto px-4 pb-20">
				<div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
					<div
						v-for="(feature, index) in features"
						:key="index"
						class="glass rounded-xl p-6 text-center border border-cyber-pink/20 hover:border-cyber-pink/50 transition-all duration-300 hover:transform hover:-translate-y-1"
					>
						<div class="text-3xl md:text-4xl font-bold text-gradient mb-2">{{ feature.value }}</div>
						<div class="text-gray-400 text-sm">{{ feature.label }}</div>
					</div>
				</div>
			</section>
		</div>
	</main>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { getVersionInfo } from '@/api'
import type { VersionInfo } from '@/api/types'

const isWindows = ref(false)
const isMacOS = ref(false)
const isIOS = ref(false)

const pcActiveIndex = ref(0)
const mobileActiveIndex = ref(0)

const desktopButtonText = computed(() => {
	if (isMacOS.value) return 'macOS'
	if (isWindows.value) return 'Windows'
	return '下载桌面客户端'
})

const mobileButtonText = computed(() => {
	if (isIOS.value) return 'iOS'
	return 'Android'
})

const pcScreenshots = [
	{ url: '/screenshots/pc-home.png', alt: '主界面' },
	{ url: '/screenshots/pc-nowplaying.png', alt: '播放器' },
	{ url: '/screenshots/pc-playlist.png', alt: '播放列表' },
]

const mobileScreenshots = [
	{ url: '/screenshots/mobile-home.png', alt: '发现页' },
	{ url: '/screenshots/mobile-player.png', alt: '播放器' },
	{ url: '/screenshots/mobile-lyrics.png', alt: '歌词页' },
]

const features = [
	{ value: '高达75GB', label: '音乐数量' },
	{ value: '99.9%', label: '运行稳定性' },
	{ value: '50+', label: '用户数量' },
	{ value: '4.9分', label: '用户评分' },
]

const downloadUrls = ref({
	windows: '',
	mac: '',
	android: '',
	ios: 'https://testflight.apple.com/join/LswWKGfh',
})

const getVersion = async () => {
	try {
		const response = await getVersionInfo()
		const versions = Array.isArray(response.data) ? response.data : []
		versions.forEach((item: VersionInfo) => {
			switch (item.platform) {
				case 'android':
					downloadUrls.value.android = item.a_url
					break
				case 'Windows':
					downloadUrls.value.windows = item.a_url
					break
				case 'MacOS':
					downloadUrls.value.mac = item.a_url
					break
			}
		})
	} catch (error: any) {
		console.error('获取版本信息失败:', error.message)
	}
}

const downloadMacClient = () => {
	window.open(downloadUrls.value.mac, '_blank')
}

const downloadWindowsClient = () => {
	window.open(downloadUrls.value.windows, '_blank')
}

const downloadIOSApp = () => {
	window.open(downloadUrls.value.ios, '_blank')
}

const downloadAndroidApp = () => {
	window.open(downloadUrls.value.android, '_blank')
}

const downloadDesktopClient = () => {
	if (isMacOS.value) {
		downloadMacClient()
	} else if (isWindows.value) {
		downloadWindowsClient()
	}
}

const downloadMobileApp = () => {
	if (isIOS.value) {
		downloadIOSApp()
	} else {
		downloadAndroidApp()
	}
}

const goToOnlinePlayer = () => {
	window.open('https://music.poche.pink', '_blank')
}

let pcAutoplay: number
let mobileAutoplay: number

onMounted(() => {
	const userAgent = navigator.userAgent.toLowerCase()
	isWindows.value = userAgent.includes('windows')
	isMacOS.value = userAgent.includes('mac os')
	isIOS.value = /iphone|ipad|ipod/.test(userAgent)

	pcAutoplay = window.setInterval(() => {
		pcActiveIndex.value = (pcActiveIndex.value + 1) % pcScreenshots.length
	}, 5000)

	mobileAutoplay = window.setInterval(() => {
		mobileActiveIndex.value = (mobileActiveIndex.value + 1) % mobileScreenshots.length
	}, 5000)

	getVersion()
})

onUnmounted(() => {
	clearInterval(pcAutoplay)
	clearInterval(mobileAutoplay)
})
</script>

<style scoped>
.text-gradient {
	background: linear-gradient(135deg, #ff2d95, #00f0ff, #8b5cf6);
	-webkit-background-clip: text;
	-webkit-text-fill-color: transparent;
	background-clip: text;
}

.neon-glow-cyan {
	text-shadow: 0 0 10px rgba(0, 240, 255, 0.8), 0 0 20px rgba(0, 240, 255, 0.5);
}
</style>

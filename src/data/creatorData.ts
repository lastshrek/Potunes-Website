export interface SocialLink {
	label: string
	href: string
}

export interface OpenSourceProject {
	index: string
	name: string
	repo: string
	url: string
	stack: string
	featured?: boolean
	summary: string
}

export const CREATOR_PROFILE = {
	name: 'Purchas Raul',
	handle: '@lastshrek',
	initials: 'PR',
	avatarUrl: 'https://github.com/lastshrek.png',
	bio: '独立开发者，写 TypeScript、Vue、Flutter 与 Swift。做破破，也把平时工作和生活里用得到的工具顺手开源出来。',
	socials: [
		{ label: 'GitHub', href: 'https://github.com/lastshrek' },
		{ label: 'X', href: 'https://x.com/lastshrek' },
		{ label: 'Email', href: 'mailto:dev@wotota.com' },
	] as SocialLink[],
}

export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
	{
		index: '01',
		name: 'Polayer-Desktop',
		repo: 'lastshrek/Polayer-Desktop',
		url: 'https://github.com/lastshrek/Polayer-Desktop',
		stack: 'Vue 3 · Electron · MIT',
		featured: true,
		summary: '破破桌面与 Web 开源版。包含神光歌词背景、专辑封面取色、彗星进度条与 macOS 菜单栏播控，支持离线直接运行。',
	},
	{
		index: '02',
		name: 'Polayer-Mobile',
		repo: 'lastshrek/Polayer-Mobile',
		url: 'https://github.com/lastshrek/Polayer-Mobile',
		stack: 'Flutter · MIT',
		featured: true,
		summary: '破破 iOS / Android 移动开源版。涵盖单手神光歌词、后台媒体联动、灵动岛支持与横屏车载界面。',
	},
	{
		index: '03',
		name: 't3code-relay',
		repo: 'lastshrek/t3code-relay',
		url: 'https://github.com/lastshrek/t3code-relay',
		stack: 'TypeScript',
		summary: 'T3 Code 定制分支，支持思考与执行双阶段模型接力、一键代码审查与手机远程审批。',
	},
	{
		index: '04',
		name: 'live-auto-recorder',
		repo: 'lastshrek/live-auto-recorder',
		url: 'https://github.com/lastshrek/live-auto-recorder',
		stack: 'Electron · FFmpeg',
		summary: '抖音直播开播自动监控与原画录制，支持多主播并发调度和后台静默录屏。',
	},
	{
		index: '05',
		name: 'RapooMT760Mini-Driver-Mac',
		repo: 'lastshrek/RapooMT760Mini-Driver-Mac',
		url: 'https://github.com/lastshrek/RapooMT760Mini-Driver-Mac',
		stack: 'Swift',
		summary: '雷柏 MT760 mini macOS 免驱伴侣，通过软件切换 2.4G / 蓝牙通道并自定义侧键。',
	},
	{
		index: '06',
		name: 'MG4-APK-Injector-Mac',
		repo: 'lastshrek/MG4-APK-Injector-Mac',
		url: 'https://github.com/lastshrek/MG4-APK-Injector-Mac',
		stack: 'Python',
		summary: 'MG4 车机应用商店 APK 直投工具，macOS 同局域网免 Root 直装应用。',
	},
]

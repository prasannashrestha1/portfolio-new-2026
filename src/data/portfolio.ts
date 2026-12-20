// All site content lives here. Edit this file to update copy, links and images.
// Values in [brackets] are placeholders carried over from the original design.

import type { ImageMetadata } from 'astro';
import bushTuckerShot from '../assets/work/bush-tucker-blends.png';
import dearThriveShot from '../assets/work/dear-thrive.webp';
import actionBookletsShot from '../assets/work/action-booklets.webp';
import footyGptShot from '../assets/work/footygpt.png';
import clockitupCover from '../assets/work/clockitup.webp';
import calsetsCover from '../assets/work/calsets.webp';
import chatgptCloneCover from '../assets/work/chatgpt-clone.avif';
import profilePhoto from '../assets/prasanna.jpg';
// Square tiles cut from each company's logo (the mark only; the role title names the company).
import lightningVenturesLogo from '../assets/logos/lightning-ventures.png';
import zStudiooLogo from '../assets/logos/z-studioo-mark.png';
import techCentralLogo from '../assets/logos/tech-central.png';

export const profile = {
	name: 'Prasanna Shrestha',
	role: 'Full-Stack Bubble & AI Developer',
	since: 'Building on Bubble.io since 2024',
	timezone: 'Asia/Kathmandu',
	timezoneLabel: 'GMT+5:45',
	location: 'Nepal · Remote-friendly',
	// Opens a WhatsApp chat (app on phones, WhatsApp Web on computers).
	phone: { label: '+977 9860270060', href: 'https://wa.me/9779860270060' },
	website: {
		label: 'www.prasannashrestha230.com.np',
		short: 'prasannashrestha230.com.np',
		href: 'https://www.prasannashrestha230.com.np',
	},
	email: { label: 'shresthaprasanna230@gmail.com', href: 'mailto:shresthaprasanna230@gmail.com' },
	photo: profilePhoto as ImageMetadata | null,
	socials: [
		{ label: 'Upwork', href: 'https://www.upwork.com/freelancers/~01e43c628e8b8a9e01' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/prasanna-shrestha-7673261a0/' },
		{ label: 'GitHub', href: 'https://github.com/prasannashrestha1' },
	],
};

// The contact form sends its messages through Web3Forms (https://web3forms.com).
// Get a free access key there with the email address that should receive the messages,
// then paste it below. The key is meant to sit in the page, so it is safe to commit.
export const contactForm = {
	accessKey: '',
};

export const sections = [
	{ id: 'about', label: 'About' },
	{ id: 'work', label: 'Work' },
	{ id: 'experience', label: 'Experience' },
	{ id: 'stack', label: 'Stack' },
	{ id: 'contact', label: 'Contact' },
];

export const stats = [
	{ value: '9+', label: ['Apps launched', 'on Bubble.io'] },
	{ value: '2', label: ['AI apps', 'launched'] },
];

export interface FeaturedProject {
	id: string;
	initial: string;
	name: string;
	description: string;
	company: string;
	builtWith: string;
	live: { label: string; href: string };
	visual: {
		surface: string; // background + text colour classes
		labelTone: string;
		label: string;
		screenshot: {
			src: ImageMetadata;
			alt: string;
			/** 'wide' = desktop page (full width of the panel); 'tall' = phone-style screen (centred). */
			shape: 'wide' | 'tall';
		};
	};
}

export const featured: FeaturedProject[] = [
	{
		id: 'work',
		initial: 'B',
		name: 'Bush Tucker Blends',
		description:
			'A tracking application for gut health medications. I was part of the Lightning Ventures team that built and launched it, working on product logic, workflows and responsive interfaces.',
		company: 'Lightning Ventures',
		builtWith: 'Bubble.io',
		live: { label: 'app.bushtuckerblends.com', href: 'https://app.bushtuckerblends.com/login' },
		visual: {
			surface: 'bg-accent text-ink',
			labelTone: '',
			label: 'Bubble.io · health tracking',
			screenshot: {
				src: bushTuckerShot,
				alt: 'Bush Tucker Blends app: step 1 of 3, "What are you taking?", a list of blends to pick from',
				shape: 'tall',
			},
		},
	},
	{
		id: 'work-actionbooklets',
		initial: 'A',
		name: 'Action Booklets',
		description:
			'A training and support platform where people buy and work through interactive activity booklets to build real-world skills, with progress records and evidence uploads. Built and launched by the Lightning Ventures team on Bubble.io.',
		company: 'Lightning Ventures',
		builtWith: 'Bubble.io',
		live: { label: 'actionbooklets.com', href: 'https://actionbooklets.com/' },
		visual: {
			surface: 'bg-[#E3F0FA] text-ink', // light tint of the Action Booklets blue
			labelTone: 'text-[#0E4C6E]',
			label: 'Bubble.io · training platform',
			screenshot: {
				src: actionBookletsShot,
				alt: 'Action Booklets home page: "Meaningful Activities. Real-World Skills. Progress You Can See." beside the Action Booklets logo',
				shape: 'wide',
			},
		},
	},
	{
		id: 'work-dearthrive',
		initial: 'D',
		name: 'Dear Thrive',
		description:
			'A booking application for coaches and advisors, built and launched by the Lightning Ventures team on Bubble.io.',
		company: 'Lightning Ventures',
		builtWith: 'Bubble.io',
		live: { label: 'dearthrive.com', href: 'https://dearthrive.com/' },
		visual: {
			surface: 'bg-[#ECE6FF] text-ink', // light tint of the Dear Thrive violet
			labelTone: 'text-[#5B3FD1]',
			label: 'Bubble.io · bookings',
			screenshot: {
				src: dearThriveShot,
				alt: 'Dear Thrive home page: "Advisory and Coaching support on demand" over a purple gradient',
				shape: 'wide',
			},
		},
	},
	{
		id: 'work-footygpt',
		initial: 'F',
		name: 'FootyGPT',
		description:
			'An AI football assistant. I played a lead and associate development role at Z Studioo in creating and launching it on Bubble.io.',
		company: 'Z Studioo',
		builtWith: 'Bubble.io | AI integration',
		live: { label: 'footygpt.com', href: 'https://footygpt.com/' },
		visual: {
			surface: 'bg-[#D9D9D9] text-ink',
			labelTone: 'text-[#333333]',
			label: 'Bubble.io · AI assistant',
			screenshot: {
				src: footyGptShot,
				alt: 'FootyGPT chat screen: "Your AI football betting assistant" with a question box',
				shape: 'wide',
			},
		},
	},
];

/** Slides in the Projects worked section: each featured project, then More apps, then Academic. */
export const workSlideCount = featured.length + 2;

export interface MoreApp {
	name: string;
	category: string;
	description: string;
	link: { label: string; href: string };
	image: { src: ImageMetadata; alt: string; position?: 'left' | 'center' } | null;
}

export const moreApps: MoreApp[] = [
	{
		name: 'Clockitup',
		category: 'Time tracking',
		description: 'A time tracking and attendance management application.',
		link: { label: 'clockitup.io', href: 'https://clockitup.io/' },
		image: { src: clockitupCover, alt: 'Clockitup reports screen on a tablet: check-in times, hours worked and a timesheet' },
	},
	{
		name: 'Calsets',
		category: 'Appointments',
		description: 'An appointment booker application with a custom admin dashboard.',
		link: { label: 'calsets.com', href: 'https://calsets.com/' },
		image: { src: calsetsCover, alt: 'Calsets (Bookslot) admin dashboard on a laptop: bookings, revenue chart and upcoming appointments' },
	},
	{
		name: 'ChatGPT Clone',
		category: 'AI chat',
		description: 'A ChatGPT clone using the OpenAI API, built on Bubble.io.',
		link: {
			label: 'View on Bubble',
			href: 'https://bubble.io/template/chatgpt-clone--chatgpt-4-1677790119838x753798670644936700',
		},
		// The cover is wider than the card's 4:3 frame; keep its left side (the title) in view.
		image: {
			src: chatgptCloneCover,
			alt: 'ChatGPT Clone with ChatGPT 4 template by Studioo, shown on a phone and a laptop',
			position: 'left' as const,
		},
	},
];

export const academic = [
	{
		tag: 'Academic · MERN stack',
		name: 'Ecommerce Website',
		description: 'An online store designed and developed with the MERN stack.',
		href: 'https://ecommerce-withmern-phi.vercel.app/',
		dark: false,
	},
	{
		tag: 'Academic · MERN stack',
		name: 'Doctor Appointment',
		description: 'A responsive doctor appointment booker dashboard for managing appointments.',
		href: 'https://mern-doctor-appointment-frontend-xvl4.onrender.com/',
		dark: false,
	},
	{
		tag: 'Z Studioo · internal',
		name: 'Marketplace Works',
		description: '3+ internal marketplace projects built on Bubble.io.',
		href: null as string | null,
		dark: true,
	},
];

export const experience: { title: string; dates: string; description: string; tags: string[]; logo: ImageMetadata | null }[] = [
	{
		title: 'Full Stack Bubble Developer · Lightning Ventures',
		dates: 'Mar 2026 — Nov 2026',
		description:
			'Part of the development team building and launching web apps on Bubble.io, contributing to product logic, workflows and responsive interfaces. Also built automated workflows and integrations to streamline processes. Apps delivered: Bush Tucker Blends, Action Booklets and Dear Thrive.',
		tags: ['Bubble.io', 'Workflows', 'Automation', 'Integrations'],
		logo: lightningVenturesLogo,
	},
	{
		title: 'Full Stack Bubble Developer · Z Studioo',
		dates: 'Apr 2024 — Nov 2025 · Remote',
		description:
			'Built and launched web apps from the ground up on Bubble.io, owning product logic. Turned Figma prototypes into responsive, production-quality interfaces; designed scalable databases, custom states, reusable components and backend workflows; integrated REST/JSON APIs; and tested and debugged for reliability. Apps: FootyGPT, Clockitup, Calsets, ChatGPT Clone and 3+ marketplace projects.',
		tags: ['Figma to Bubble', 'Database design', 'Backend workflows', 'REST APIs', 'Testing'],
		logo: zStudiooLogo,
	},
	{
		title: 'Junior Technical Editor · Tech Central',
		dates: 'May 2022 — Jan 2023 · On-site',
		description:
			'Proofread, revised and edited technical documents for clarity and precision, worked with technical writers to keep facts, dates and statistics accurate, and designed featured images for articles.',
		tags: ['Technical editing', 'Fact-checking', 'Image design'],
		logo: techCentralLogo,
	},
];

export interface SkillTag {
	label: string;
	/**
	 * Icon shown in the tag: 'si:<slug>' for a brand logo from Simple Icons (simpleicons.org),
	 * or 'lucide:<Name>' for a generic icon from Lucide (lucide.dev/icons).
	 */
	icon?: string;
	/** Path to your own logo image (e.g. in /public); used instead of `icon`. */
	image?: string;
}

const tag = (label: string, icon: string): SkillTag => ({ label, icon });

// Brands missing from Simple Icons (their owners asked for removal) use a fitting Lucide icon:
// OpenAI, Java, SendGrid, Avada, ACF Pro and All in One SEO. Drop an official logo file in
// /public and set `image` to use it instead.
export const skills: { title: string; tags: SkillTag[] }[] = [
	{
		title: 'Bubble.io',
		tags: [
			tag('Workflows', 'lucide:Workflow'),
			tag('Conditionals', 'lucide:Split'),
			tag('Data types', 'lucide:Database'),
			tag('Reusable components', 'lucide:Component'),
			tag('Responsive design', 'lucide:MonitorSmartphone'),
			tag('API integration', 'lucide:Plug'),
			tag('Database optimization', 'lucide:DatabaseZap'),
		],
	},
	{
		title: 'AI development',
		tags: [
			tag('OpenAI API', 'lucide:BrainCircuit'),
			tag('Gemini API', 'si:googlegemini'),
			tag('AI integration', 'lucide:Sparkles'),
			tag('AI assistants', 'lucide:Bot'),
			tag('Chat apps', 'lucide:MessageSquare'),
		],
	},
	{
		title: 'Code',
		tags: [
			tag('React.js', 'si:react'),
			tag('Next.js', 'si:nextdotjs'),
			tag('Node.js', 'si:nodedotjs'),
			tag('Express.js', 'si:express'),
			tag('Java', 'lucide:Coffee'),
			tag('HTML', 'si:html5'),
			tag('CSS', 'si:css'),
			tag('JavaScript', 'si:javascript'),
		],
	},
	{
		title: 'APIs & integrations',
		tags: [
			tag('Stripe', 'si:stripe'),
			tag('SendGrid', 'lucide:Mail'),
			tag('Webhooks', 'lucide:Webhook'),
			tag('REST APIs', 'lucide:Server'),
			tag('JSON', 'lucide:Braces'),
		],
	},
	{
		title: 'WordPress',
		tags: [
			tag('WordPress', 'si:wordpress'),
			tag('Avada', 'lucide:LayoutTemplate'),
			tag('Elementor', 'si:elementor'),
			tag('ACF Pro', 'lucide:ListChecks'),
			tag('Yoast SEO', 'si:yoast'),
			tag('All in One SEO', 'lucide:SearchCheck'),
		],
	},
	{
		title: 'Tools & deployment',
		tags: [
			tag('GitHub', 'si:github'),
			tag('Vercel', 'si:vercel'),
			tag('Figma', 'si:figma'),
			tag('Google Search Console', 'si:googlesearchconsole'),
			tag('Cloud hosting', 'lucide:Cloud'),
		],
	},
	{
		title: 'Soft skills',
		tags: [
			tag('Problem-solving', 'lucide:Puzzle'),
			tag('Communication', 'lucide:MessagesSquare'),
			tag('Team collaboration', 'lucide:Users'),
			tag('Time management', 'lucide:Clock'),
			tag('Remote work', 'lucide:Laptop'),
			tag('Adaptability', 'lucide:RefreshCw'),
		],
	},
];

export const footerColumns = [
	{
		title: 'Pages',
		links: [
			{ label: 'Home', href: '#top' },
			{ label: 'About', href: '#about' },
			{ label: 'Work', href: '#work' },
			{ label: 'Experience', href: '#experience' },
			{ label: 'Skills', href: '#stack' },
			{ label: 'Contact', href: '#contact' },
		],
	},
	{
		title: 'Projects',
		links: [
			{ label: 'Bush Tucker Blends', href: '#work' },
			{ label: 'Action Booklets', href: '#work-actionbooklets' },
			{ label: 'Dear Thrive', href: '#work-dearthrive' },
			{ label: 'FootyGPT', href: '#work-footygpt' },
			{ label: 'Clockitup', href: '#more-projects' },
			{ label: 'Calsets', href: '#more-projects' },
			{ label: 'Academic', href: '#academic-projects' },
		],
	},
	{
		title: 'Experience',
		links: [
			{ label: 'Lightning Ventures', href: '#experience' },
			{ label: 'Z Studioo', href: '#experience' },
			{ label: 'Tech Central', href: '#experience' },
			{ label: 'Education', href: '#about' },
		],
	},
];

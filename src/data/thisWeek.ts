import { weeklyPicks } from './weeklyPicks';

export const thisWeek = {
	weekOf: 'Week of May 20, 2026',
	title: 'This week on astutus.ai',
	summary:
		'A quick loop for staying sharp: try one tool, understand one useful idea, read one signal, and leave with one better question.',
	picks: weeklyPicks,
	lesson: {
		label: '5-minute lesson',
		title: 'What should I never paste into AI?',
		copy: 'A fast privacy check for personal details, customer information, documents, and anything that should not leave your control.',
		href: '/learn/ai-privacy/',
		cta: 'Take the lesson',
	},
	article: {
		label: 'Plain-English explainer',
		title: 'What is prompting, and why does it matter?',
		copy: 'A simple explanation of how better requests lead to better AI output, with examples you can use right away.',
		href: '/articles/what-is-prompting/',
		cta: 'Read the article',
	},
	signal: {
		label: 'AI signal',
		title: 'AI is moving into everyday tools.',
		copy: 'The trend to watch is not just smarter chatbots. It is AI showing up inside phones, browsers, office tools, search, and daily workflows.',
		href: '/news/',
		cta: 'Visit the news room',
	},
	question: {
		label: "Quinn's question",
		title: 'What did AI make easier this week, and what did it make more confusing?',
		copy: 'A good weekly habit is noticing both: where AI saved time, and where you still needed judgment, context, or a second source.',
	},
};

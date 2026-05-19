export type WeeklyPick = {
	label: string;
	title: string;
	copy: string;
	shortCopy: string;
	href: string;
	cta: string;
	image: string;
	alt: string;
	vibe: string;
};

export const weeklyPicks: WeeklyPick[] = [
	{
		label: "Quinn's pick",
		title: 'AI Dungeon makes AI feel playful.',
		copy: 'AI Dungeon is a fun way to see AI as a creative partner instead of a productivity tool. You can start an adventure, steer the story with your choices, and customize the setting so the game becomes your own weird little world. Quinn likes it because the best way to understand AI sometimes starts with play.',
		shortCopy: 'A playful way to see AI as a creative partner. Start an adventure, steer the story, and customize the world until it feels like your own.',
		href: 'https://aidungeon.com/',
		cta: 'Play AI Dungeon',
		image: '/quinn-questioning.png',
		alt: 'Quinn thinking about a playful AI pick',
		vibe: 'Play with it',
	},
	{
		label: "Professor Tutus' pick",
		title: 'Perplexity is better than the hype.',
		copy: 'Perplexity is worth trying because it feels less like a magic chatbot and more like a useful research starting point. For an everyday user, it can help compare options, understand a confusing topic, plan a trip, check what is current, and follow source links without opening ten tabs. The ASTUTE move is to use it for direction and sources, then still verify anything important.',
		shortCopy: 'A practical research starting point for everyday questions. Use it to compare options, understand topics, check what is current, and follow sources.',
		href: 'https://www.perplexity.ai/',
		cta: 'Visit Perplexity',
		image: '/professor-tutus.png',
		alt: 'Professor Tutus explaining a practical AI pick',
		vibe: 'Use it wisely',
	},
];

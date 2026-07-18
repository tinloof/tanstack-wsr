export type Dish = {
	name: string;
	description: string;
	price: number;
};

export type MenuSection = {
	title: string;
	dishes: Dish[];
};

/**
 * The whole menu, as plain data. A restaurant menu is the same for everyone and
 * rarely changes — a perfect fit for worker-side rendering: the `/menu` route is
 * flagged `wsr: true`, so on a hard load the service worker renders this on-device
 * (instant, offline, zero flash) instead of hitting the origin.
 */
export const MENU: MenuSection[] = [
	{
		title: "Starters",
		dishes: [
			{
				name: "Focaccia & Olive Oil",
				description: "Rosemary focaccia, cold-pressed oil, aged balsamic.",
				price: 6,
			},
			{
				name: "Burrata",
				description: "Creamy burrata, heirloom tomatoes, basil, sea salt.",
				price: 12,
			},
			{
				name: "Soup of the Day",
				description: "Ask your server — always seasonal, always made fresh.",
				price: 8,
			},
		],
	},
	{
		title: "Mains",
		dishes: [
			{
				name: "Handmade Tagliatelle",
				description: "Slow-braised ragù, parmesan, cracked black pepper.",
				price: 18,
			},
			{
				name: "Wood-Fired Margherita",
				description: "San Marzano tomato, buffalo mozzarella, fresh basil.",
				price: 15,
			},
			{
				name: "Roasted Sea Bream",
				description: "Whole bream, lemon, capers, charred greens.",
				price: 24,
			},
			{
				name: "Wild Mushroom Risotto",
				description: "Carnaroli rice, porcini, thyme, aged pecorino.",
				price: 17,
			},
		],
	},
	{
		title: "Desserts",
		dishes: [
			{
				name: "Tiramisù",
				description: "Espresso-soaked savoiardi, mascarpone, cocoa.",
				price: 9,
			},
			{
				name: "Affogato",
				description: "Vanilla gelato drowned in a shot of hot espresso.",
				price: 7,
			},
		],
	},
	{
		title: "Drinks",
		dishes: [
			{
				name: "House Red / White",
				description: "A generous glass of our rotating house pour.",
				price: 8,
			},
			{
				name: "Espresso",
				description: "Single origin, pulled to order.",
				price: 3,
			},
			{
				name: "Sparkling Water",
				description: "500ml, chilled.",
				price: 4,
			},
		],
	},
];

import {
	FaFacebookF,
	FaInstagram,
	FaTiktok,
} from 'react-icons/fa6';

export type NavbarLinkItem =
	| { id: number; title: string; href: string; children?: never }
	| {
		id: number;
		title: string;
		href?: string;
		children: { title: string; href: string }[];
	};

const slugify = (value: string) =>
	value
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/ñ/g, 'n')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '');

const categoryHref = (slugOrName: string) =>
	`/productos?categoria=${encodeURIComponent(slugify(slugOrName))}`;

export const navbarLinks: NavbarLinkItem[] = [
	{ id: 1, title: 'YerbaMate', href: categoryHref('yerba-mate') },
	{ id: 2, title: 'Mates', href: categoryHref('mates') },
	{ id: 3, title: 'Termos', href: categoryHref('termos') },
	{ id: 4, title: 'Accesorios', href: categoryHref('accesorios') },
	{
		id: 5,
		title: 'Ofertas',
		children: [
			{ title: 'Sets de Regalo', href: categoryHref('sets-de-regalo') },
			{ title: 'Liquidación', href: categoryHref('liquidacion') },
		],
	},
];

export const socialLinks = [
	{
		id: 1,
		title: 'Facebook',
		href: 'https://www.facebook.com',
		icon: <FaFacebookF />,
	},
	{
		id: 3,
		title: 'Instagram',
		href: 'https://www.instagram.com',
		icon: <FaInstagram />,
	},
	{
		id: 4,
		title: 'Tiktok',
		href: 'https://www.tiktok.com',
		icon: <FaTiktok />,
	},
];

export const dashboardLinks = [
	{ id: 1, title: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
	{ id: 2, title: 'Productos', href: '/dashboard/productos', icon: 'inventory_2' },
	{ id: 3, title: 'Pedidos', href: '/dashboard/ordenes', icon: 'shopping_bag', badge: true },
	{ id: 4, title: 'Clientes', href: '/dashboard/clientes', icon: 'people' },
];

export const dashboardReportLinks = [
	{ id: 5, title: 'Ventas', href: '/dashboard/ventas', icon: 'bar_chart' },
];

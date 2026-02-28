import { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { navbarLinks, type NavbarLinkItem } from '../../constants/links';
import {
	HiOutlineSearch,
	HiOutlineShoppingBag,
} from 'react-icons/hi';
import { FaBarsStaggered } from 'react-icons/fa6';
import { MdOutlineExpandMore } from 'react-icons/md';
import { Logo } from './Logo';
import { useGlobalStore } from '../../store/global.store';
import { useCartStore } from '../../store/cart.store';
import { useCustomer, useUser } from '../../hooks';
import { LuLoader2 } from 'react-icons/lu';

function isDropdownLink(
	link: NavbarLinkItem
): link is NavbarLinkItem & { children: { title: string; href: string }[] } {
	return 'children' in link && Array.isArray(link.children);
}

export const Navbar = () => {
	const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);
	const navRef = useRef<HTMLDivElement>(null);

	const openSheet = useGlobalStore(state => state.openSheet);
	const totalItemsInCart = useCartStore(state => state.totalItemsInCart);
	const setActiveNavMobile = useGlobalStore(state => state.setActiveNavMobile);
	const { session, isLoading } = useUser();
	const userId = session?.user.id;
	const { data: customer } = useCustomer(userId);

	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (navRef.current && !navRef.current.contains(e.target as Node)) {
				setOpenDropdownId(null);
			}
		}
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const initials = customer?.full_name
		? customer.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
		: session?.user?.email?.[0]?.toUpperCase() ?? 'U';

	return (
		<header className="sticky top-0 z-50 bg-[#FAF6F0]">
			{/* ── Announcement bar ── */}
			<div
				className="flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-widest text-white"
				style={{ background: '#3B2410' }}
			>
				ENVÍOS A TODO ARGENTINA &nbsp;•&nbsp; 3 CUOTAS SIN INTERÉS
			</div>

			{/* ── Main navbar ── */}
			<nav className="border-b border-[#C4965A]/15 bg-[#FAF6F0]">
				<div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
					{/* Logo with text */}
					<Link to="/" className="flex shrink-0 items-center gap-2.5">
						<div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-sm">
							<img
								src="/logo-santiago.png"
								alt="SantiagoMates"
								className="h-full w-full object-contain"
								onError={(e) => { (e.target as HTMLImageElement).src = '/logo-jireh.png'; }}
							/>
						</div>
						<span
							className="text-lg font-bold text-[#1A0F07]"
							style={{ fontFamily: "'Playfair Display', serif" }}
						>
							SantiagoMates
						</span>
					</Link>

					{/* Center nav */}
					<nav
						ref={navRef}
						className="hidden md:flex items-center gap-0.5"
					>
						{navbarLinks.map(link => {
							if (isDropdownLink(link)) {
								const isOpen = openDropdownId === link.id;
								return (
									<div key={link.id} className="relative">
										<button
											type="button"
											onClick={() => setOpenDropdownId(prev => prev === link.id ? null : link.id)}
											className="flex items-center gap-0.5 rounded-md px-4 py-2 text-sm font-medium text-[#3B2410] hover:bg-[#C4965A]/10 transition-colors"
										>
											{link.title}
											<MdOutlineExpandMore className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
										</button>
										{isOpen && (
											<div className="absolute left-0 top-full mt-1 min-w-[180px] rounded-xl border border-[#C4965A]/20 bg-white py-2 shadow-lg">
												{link.children.map(child => (
													<Link
														key={child.href}
														to={child.href}
														className="block px-4 py-2 text-sm text-[#3B2410] hover:bg-[#C4965A]/10 transition-colors"
														onClick={() => setOpenDropdownId(null)}
													>
														{child.title}
													</Link>
												))}
											</div>
										)}
									</div>
								);
							}
							const isHashLink = link.href?.includes('#');
							if (isHashLink) {
								return (
									<Link
										key={link.id}
										to={link.href!}
										className="rounded-md px-4 py-2 text-sm font-medium text-[#3B2410] hover:bg-[#C4965A]/10 transition-colors"
									>
										{link.title}
									</Link>
								);
							}
							return (
								<NavLink
									key={link.id}
									to={link.href!}
									className={({ isActive }) =>
										`rounded-md px-4 py-2 text-sm font-medium transition-colors ${isActive
											? 'text-primary font-semibold'
											: 'text-[#3B2410] hover:bg-[#C4965A]/10'
										}`
									}
								>
									{link.title}
								</NavLink>
							);
						})}
					</nav>

					{/* Right icons */}
					<div className="flex items-center gap-1">
						<button
							onClick={() => openSheet('search')}
							className="flex h-9 w-9 items-center justify-center rounded-full text-[#3B2410] hover:bg-[#C4965A]/15 transition-colors"
						>
							<HiOutlineSearch size={19} />
						</button>

						<button
							className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#3B2410] hover:bg-[#C4965A]/15 transition-colors"
							onClick={() => openSheet('cart')}
						>
							<HiOutlineShoppingBag size={19} />
							{totalItemsInCart > 0 && (
								<span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
									{totalItemsInCart}
								</span>
							)}
						</button>

						{isLoading ? (
							<LuLoader2 className="animate-spin text-primary mx-1" size={20} />
						) : session ? (
							<Link to="/account">
								<div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
									{initials}
								</div>
							</Link>
						) : (
							<Link
								to="/login"
								className="ml-1 rounded-lg border border-[#C4965A]/40 bg-transparent px-3 py-1.5 text-xs font-semibold text-primary hover:bg-[#C4965A]/10 transition-colors"
							>
								Ingresar
							</Link>
						)}

						<button
							className="md:hidden flex h-9 w-9 items-center justify-center rounded-full bg-[#C4965A]/15 text-primary hover:bg-primary hover:text-white transition-colors ml-1"
							onClick={() => setActiveNavMobile(true)}
						>
							<FaBarsStaggered size={16} />
						</button>
					</div>
				</div>
			</nav>
		</header>
	);
};

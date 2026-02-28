import { useState } from 'react';
import { IoMdClose } from 'react-icons/io';
import { MdOutlineExpandMore } from 'react-icons/md';
import { useGlobalStore } from '../../store/global.store';
import { Link, NavLink } from 'react-router-dom';
import { navbarLinks, type NavbarLinkItem } from '../../constants/links';

function isDropdownLink(
	link: NavbarLinkItem
): link is NavbarLinkItem & { children: { title: string; href: string }[] } {
	return 'children' in link && Array.isArray(link.children);
}

export const NavbarMobile = () => {
	const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);
	const setActiveNavMobile = useGlobalStore(state => state.setActiveNavMobile);

	return (
		<div className="fixed inset-0 z-50 flex h-screen w-screen flex-col bg-[#FAF6F0] animate-slide-in-left overflow-y-auto">
			{/* Header */}
			<div className="flex items-center justify-between border-b border-[#C4965A]/15 px-5 py-4">
				<Link
					to="/"
					className="flex items-center gap-2"
					onClick={() => setActiveNavMobile(false)}
				>
					<div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded">
						<img
							src="/logo-santiago.png"
							alt="SantiagoMates"
							className="h-full w-full object-contain"
							onError={(e) => { (e.target as HTMLImageElement).src = '/logo-jireh.png'; }}
						/>
					</div>
					<span
						className="text-base font-bold text-[#1A0F07]"
						style={{ fontFamily: "'Playfair Display', serif" }}
					>
						SantiagoMates
					</span>
				</Link>
				<button
					type="button"
					className="flex h-8 w-8 items-center justify-center rounded-full text-[#3B2410] hover:bg-[#C4965A]/15"
					onClick={() => setActiveNavMobile(false)}
				>
					<IoMdClose size={20} />
				</button>
			</div>

			{/* Announcement */}
			<div className="bg-[#3B2410] py-2 text-center text-xs font-semibold tracking-widest text-[#EDD9AB]">
				ENVÍOS A TODO ARGENTINA &nbsp;•&nbsp; 3 CUOTAS SIN INTERÉS
			</div>

			{/* Nav Links */}
			<nav className="flex flex-col px-4 py-6 gap-0.5">
				{navbarLinks.map(item => {
					if (isDropdownLink(item)) {
						const isOpen = openDropdownId === item.id;
						return (
							<div key={item.id} className="w-full">
								<button
									type="button"
									onClick={() => setOpenDropdownId(isOpen ? null : item.id)}
									className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-[#1A0F07] hover:bg-[#C4965A]/10 hover:text-primary transition-colors"
								>
									{item.title}
									<MdOutlineExpandMore
										className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
									/>
								</button>
								{isOpen && (
									<div className="flex flex-col gap-0.5 px-4 pb-2">
										{item.children.map(child => (
											<Link
												key={child.href}
												to={child.href}
												className="rounded-lg py-2 pl-4 text-sm font-medium text-[#6B5744] hover:text-primary transition-colors"
												onClick={() => { setActiveNavMobile(false); setOpenDropdownId(null); }}
											>
												{child.title}
											</Link>
										))}
									</div>
								)}
							</div>
						);
					}
					return (
						<NavLink
							key={item.id}
							to={item.href!}
							className={({ isActive }) =>
								`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${isActive
									? 'bg-[#C4965A]/15 text-primary'
									: 'text-[#1A0F07] hover:bg-[#C4965A]/10 hover:text-primary'
								}`
							}
							onClick={() => setActiveNavMobile(false)}
						>
							{item.title}
						</NavLink>
					);
				})}
			</nav>
		</div>
	);
};

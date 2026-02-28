import { NavLink } from 'react-router-dom';
import { dashboardLinks, dashboardReportLinks } from '../../constants/links';
import { IoLogOutOutline } from 'react-icons/io5';
import { signOut } from '../../actions';
import { useCartStore } from '../../store/cart.store';

export const Sidebar = () => {
	const handleLogout = async () => {
		await signOut();
	};
	// Use pending orders count if available, otherwise show a placeholder
	const pendingCount = 12; // TODO: connect to real data

	return (
		<div
			className="fixed left-0 top-0 flex h-screen w-[220px] flex-col"
			style={{ background: '#1A0F07' }}
		>
			{/* Logo */}
			<div className="flex items-center gap-3 px-5 py-5 border-b border-white/5">
				<div className="flex h-9 w-9 items-center justify-center rounded-lg overflow-hidden bg-[#C4965A]/20 shrink-0">
					<img
						src="/logo-santiago.png"
						alt="SantiagoMates"
						className="h-full w-full object-contain brightness-0 invert opacity-80"
						onError={(e) => { (e.target as HTMLImageElement).src = '/logo-jireh.png'; }}
					/>
				</div>
				<div>
					<p
						className="text-sm font-bold text-white leading-tight"
						style={{ fontFamily: "'Playfair Display', serif" }}
					>
						SantiagoMates
					</p>
					<p className="text-[10px] font-medium uppercase tracking-widest text-[#C4965A]/60">
						Admin Panel
					</p>
				</div>
			</div>

			{/* Main nav */}
			<nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
				{dashboardLinks.map(link => (
					<NavLink
						key={link.id}
						to={link.href}
						end={link.href === '/dashboard'}
						className={({ isActive }) =>
							`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive
								? 'bg-primary text-white'
								: 'text-white/60 hover:bg-white/5 hover:text-white'
							}`
						}
					>
						<span className="material-icons-outlined text-[18px]">{link.icon}</span>
						<span className="flex-1">{link.title}</span>
						{link.badge && pendingCount > 0 && (
							<span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-white">
								{pendingCount}
							</span>
						)}
					</NavLink>
				))}

				{/* Reports section */}
				<p className="mt-6 mb-1 px-3 text-[10px] font-bold uppercase tracking-widest text-white/30">
					Reportes
				</p>
				{dashboardReportLinks.map(link => (
					<NavLink
						key={link.id}
						to={link.href}
						className={({ isActive }) =>
							`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive
								? 'bg-primary text-white'
								: 'text-white/60 hover:bg-white/5 hover:text-white'
							}`
						}
					>
						<span className="material-icons-outlined text-[18px]">{link.icon}</span>
						{link.title}
					</NavLink>
				))}
			</nav>

			{/* Dark mode toggle + logout */}
			<div className="border-t border-white/5 px-3 py-4 space-y-2">
				<button
					type="button"
					className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white transition-colors"
				>
					<span className="material-icons-outlined text-[18px]">dark_mode</span>
					Modo Oscuro
				</button>
				<button
					type="button"
					className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
					onClick={handleLogout}
				>
					<IoLogOutOutline size={18} />
					Cerrar sesión
				</button>
			</div>
		</div>
	);
};

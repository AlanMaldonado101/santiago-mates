import { NavLink, Outlet, Navigate, useNavigate } from 'react-router-dom';
import { signOut } from '../actions';
import { useRoleUser, useUser, useCustomer } from '../hooks';
import { useEffect } from 'react';
import { supabase } from '../supabase/client';
import { Loader } from '../components/shared/Loader';
import { HiOutlineExternalLink } from 'react-icons/hi';

const accountLinks = [
	{ id: 'dashboard', title: 'Panel de Control', href: '/account', icon: 'dashboard', end: true },
	{ id: 'pedidos', title: 'Mis Pedidos', href: '/account/pedidos', icon: 'shopping_bag', end: false },
	{ id: 'direcciones', title: 'Mis Direcciones', href: '/account/direcciones', icon: 'location_on', end: false },
	{ id: 'favoritos', title: 'Lista de Deseos', href: '/account/favoritos', icon: 'favorite_border', end: false },
];

export const ClientLayout = () => {

	const { session, isLoading: isLoadingSession } = useUser();
	const userId = session?.user.id;
	const { data: customer, isLoading: isLoadingCustomer } = useCustomer(userId);
	const { data: role, isLoading: isLoadingRole } = useRoleUser(userId);

	const navigate = useNavigate();

	useEffect(() => {
		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((event, _session) => {
			if (event === 'SIGNED_OUT') {
				navigate('/login', { replace: true });
			}
		});
		return () => { subscription.unsubscribe(); };
	}, [navigate]);

	if (isLoadingSession || isLoadingRole || isLoadingCustomer) return <Loader />;
	if (!session) return <Navigate to="/login" replace />;

	const handleLogout = async () => { await signOut(); };

	// displayName available for future use
	void customer?.full_name;

	return (
		<div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
			<div className="flex gap-8 lg:gap-10">

				{/* ── Sidebar ── */}
				<aside className="shrink-0 w-48">
					<div className="sticky top-24">
						<p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-[#C4965A]">
							Mi Cuenta
						</p>

						<nav className="space-y-0.5">
							{accountLinks.map(link => (
								<NavLink
									key={link.id}
									to={link.href}
									end={link.end}
									className={({ isActive }) =>
										`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive
											? 'bg-primary text-white'
											: 'text-[#6B5744] hover:bg-[#C4965A]/10 hover:text-primary'
										}`
									}
								>
									<span className={`material-icons-outlined text-[16px]`}>{link.icon}</span>
									{link.title}
								</NavLink>
							))}

							{role === 'admin' && (
								<NavLink
									to="/dashboard/productos"
									className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-[#6B5744] hover:bg-[#C4965A]/10 hover:text-primary transition-colors"
								>
									<HiOutlineExternalLink className="h-4 w-4" />
									Dashboard
								</NavLink>
							)}

							<div className="pt-3 mt-2 border-t border-[#E2CAA8]/50">
								<button
									type="button"
									onClick={handleLogout}
									className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors w-full text-left"
								>
									<span className="material-icons-outlined text-[16px]">logout</span>
									Cerrar Sesión
								</button>
							</div>
						</nav>
					</div>
				</aside>

				{/* ── Main content ── */}
				<main className="min-w-0 flex-1">
					<Outlet />
				</main>
			</div>
		</div>
	);
};

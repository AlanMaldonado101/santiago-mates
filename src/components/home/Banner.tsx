import { Link } from 'react-router-dom';

export const Banner = () => {
	return (
		<section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
			<div className="relative overflow-hidden rounded-3xl"
				style={{
					background: 'linear-gradient(135deg, #3B2410 0%, #5C3D1E 45%, #7A5230 100%)',
				}}
			>
				{/* Decorative blobs */}
				<div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#C4965A]/20 blur-3xl" />
				<div className="pointer-events-none absolute bottom-0 right-1/3 h-40 w-40 rounded-full bg-[#EDD9AB]/15 blur-2xl" />
				<div className="pointer-events-none absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-[#C4965A]/10 blur-3xl" />

				{/* Subtle pattern overlay */}
				<div
					className="pointer-events-none absolute inset-0 opacity-5"
					style={{
						backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
					}}
				/>

				<div className="relative z-10 grid gap-8 px-8 py-12 sm:px-12 sm:py-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:px-16 lg:py-20 items-center">
					{/* Left: Text content */}
					<div className="max-w-xl">
						<div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C4965A]/40 bg-[#C4965A]/15 px-4 py-1.5">
							<span className="h-2 w-2 rounded-full bg-[#C4965A]" />
							<span className="text-xs font-bold uppercase tracking-widest text-[#EDD9AB]">
								Artesanía Argentina
							</span>
						</div>

						<h1 className="mb-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
							style={{ fontFamily: "'Playfair Display', serif" }}
						>
							El mate que
							<br />
							<span className="italic text-[#EDD9AB]">mereces</span>
							<br />
							tomar
						</h1>

						<p className="mb-8 max-w-md text-base text-[#C4965A]/90 sm:text-lg leading-relaxed">
							Artesanía tradicional para el verdadero matero. Mates, bombillas y yerbas premium diseñados para durar toda la vida.
						</p>

						<div className="flex flex-wrap gap-4">
							<Link
								to="/productos"
								className="rounded-xl bg-[#C4965A] px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#b8844a] hover:scale-[1.02] hover:shadow-xl"
							>
								Ver Productos
							</Link>
							<Link
								to="/nosotros"
								className="rounded-xl border border-white/25 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20"
							>
								Nuestra Historia
							</Link>
						</div>

						{/* Stats row */}
						<div className="mt-10 flex gap-8">
							{[
								{ value: '500+', label: 'Productos' },
								{ value: '10K+', label: 'Clientes' },
								{ value: '4.9★', label: 'Valoración' },
							].map(stat => (
								<div key={stat.label}>
									<p className="text-2xl font-extrabold text-white">{stat.value}</p>
									<p className="text-xs text-[#C4965A]/80 font-medium">{stat.label}</p>
								</div>
							))}
						</div>
					</div>

					{/* Right: Logo / visual */}
					<div className="relative flex justify-center">
						<div className="relative h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-white/10 border border-white/15 flex items-center justify-center overflow-hidden shadow-2xl backdrop-blur-sm">
							<img
								src="/logo-santiago.png"
								alt="SantiagoMates"
								className="h-56 w-56 object-contain drop-shadow-lg brightness-0 invert"
								onError={(e) => {
									(e.target as HTMLImageElement).src = '/logo-jireh.png';
									(e.target as HTMLImageElement).className = 'h-56 w-56 object-contain';
								}}
							/>
						</div>
						{/* Decorative ring */}
						<div className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#C4965A]/20 scale-110" />
						<div className="pointer-events-none absolute -left-4 -top-4 h-14 w-14 rounded-full bg-[#EDD9AB]/20 blur-xl" />
						<div className="pointer-events-none absolute -right-4 -bottom-4 h-20 w-20 rounded-full bg-[#C4965A]/30 blur-2xl" />
					</div>
				</div>
			</div>
		</section>
	);
};

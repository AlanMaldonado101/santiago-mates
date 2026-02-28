export const Newsletter = () => {
	return (
		<section className="py-16" style={{ background: 'linear-gradient(180deg, #FAF6F0 0%, #F0E6D3 100%)' }}>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div
					className="relative overflow-hidden rounded-3xl px-8 py-14 text-center sm:px-16"
					style={{ background: 'linear-gradient(135deg, #3B2410 0%, #5C3D1E 60%, #7A5230 100%)' }}
				>
					{/* Blobs */}
					<div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-[#C4965A]/20 blur-3xl" />
					<div className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-[#EDD9AB]/15 blur-3xl" />

					<div className="relative z-10 mx-auto max-w-xl">
						<div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#C4965A]/20 border border-[#C4965A]/30">
							<span className="material-icons-outlined text-3xl text-[#EDD9AB]">
								mail
							</span>
						</div>
						<h2
							className="mb-3 text-3xl font-extrabold text-white sm:text-4xl"
							style={{ fontFamily: "'Playfair Display', serif" }}
						>
							Únete a nuestra comunidad
						</h2>
						<p className="mb-8 text-base text-[#C4965A]/80 leading-relaxed">
							Suscríbete y recibe ofertas exclusivas, tips materos y acceso anticipado a nuestras novedades.
						</p>
						<form className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
							<input
								type="email"
								placeholder="Tu correo electrónico"
								className="flex-1 rounded-xl border-none bg-white/10 px-5 py-3.5 text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-[#C4965A] transition"
							/>
							<button
								type="button"
								className="rounded-xl bg-[#C4965A] px-7 py-3.5 font-bold text-white shadow-lg transition-all hover:bg-[#b8844a] hover:shadow-xl whitespace-nowrap"
							>
								Suscribirme
							</button>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
};

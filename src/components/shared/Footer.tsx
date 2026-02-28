import { Link } from 'react-router-dom';
import { socialLinks } from '../../constants/links';

export const Footer = () => {
	return (
		<footer className="border-t border-[#E2CAA8]/40 bg-white pt-14 pb-6 text-[#6B5744]">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-[2fr_1fr_1fr_2fr]">

					{/* Brand column */}
					<div>
						<div className="mb-4 flex items-center gap-2.5">
							<div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded bg-[#C4965A]/20 p-1">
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
						</div>
						<p className="mb-5 text-sm leading-relaxed text-[#6B5744]">
							Especialistas en la cultura del mate. Ofrecemos la mejor selección de yerbas, mates imperiales y accesorios de alta calidad.
						</p>
						<div className="flex gap-3">
							{socialLinks.map(link => (
								<a
									key={link.id}
									href={link.href}
									target="_blank"
									rel="noreferrer"
									className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0E6D3] text-[#5C3D1E] transition-all hover:bg-primary hover:text-white"
								>
									{link.icon}
								</a>
							))}
						</div>
					</div>

					{/* TIENDA */}
					<div>
						<h5 className="mb-5 text-xs font-bold uppercase tracking-widest text-[#1A0F07]">
							Tienda
						</h5>
						<ul className="space-y-3 text-sm">
							{['YerbaMate', 'Bombillas', 'Mates de Madera', 'Sets de Regalo'].map(item => (
								<li key={item}>
									<Link to="/productos" className="transition-colors hover:text-primary">
										{item}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* SOPORTE */}
					<div>
						<h5 className="mb-5 text-xs font-bold uppercase tracking-widest text-[#1A0F07]">
							Soporte
						</h5>
						<ul className="space-y-3 text-sm">
							{[
								'Preguntas Frecuentes',
								'Envíos y Retiros',
								'Garantía y Devoluciones',
								'Contacto',
							].map(item => (
								<li key={item}>
									<Link to="#" className="transition-colors hover:text-primary">
										{item}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* NEWSLETTER */}
					<div>
						<h5 className="mb-5 text-xs font-bold uppercase tracking-widest text-[#1A0F07]">
							Newsletter
						</h5>
						<p className="mb-4 text-sm leading-relaxed text-[#6B5744]">
							Recibe ofertas exclusivas y novedades de la cultura del mate.
						</p>
						<form className="flex gap-2">
							<input
								type="email"
								placeholder="Tu email"
								className="flex-1 rounded-lg border border-[#E2CAA8] bg-white px-4 py-2 text-sm text-[#1A0F07] placeholder-[#C4965A]/60 outline-none focus:border-[#C4965A] focus:ring-1 focus:ring-[#C4965A] transition"
							/>
							<button
								type="button"
								className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white hover:bg-primary-light transition-colors"
							>
								<span className="material-icons-outlined text-sm">send</span>
							</button>
						</form>
					</div>
				</div>

				{/* Bottom bar */}
				<div className="flex flex-col items-center gap-3 border-t border-[#E2CAA8]/40 pt-6 text-xs text-[#C4965A]/70 md:flex-row md:justify-between">
					<p>© 2024 SantiagoMates. Todos los derechos reservados.</p>
					<div className="flex items-center gap-1">
						<span className="material-icons-outlined text-sm text-[#C4965A]/50">lock</span>
						<Link to="#" className="hover:text-primary transition-colors">Políticas de Privacidad</Link>
						<span className="mx-2 text-[#C4965A]/30">•</span>
						<Link to="#" className="hover:text-primary transition-colors">Términos y Condiciones</Link>
					</div>
				</div>
			</div>
		</footer>
	);
};

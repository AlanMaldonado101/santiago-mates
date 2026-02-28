import { Link } from 'react-router-dom';
import { FeatureGrid } from '../components/home/FeatureGrid';
import { ProductGrid } from '../components/home/ProductGrid';
import { MateTips } from '../components/home/MateTips';
import { ProductGridSkeleton } from '../components/skeletons/ProductGridSkeleton';
import { prepareProducts } from '../helpers';
import { useCategories, useHomeProducts } from '../hooks';

// Category images mapping for SantiagoMates
const categoryImages: Record<string, string> = {
	'yerba-mate': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200&h=200&fit=crop',
	'yerba': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200&h=200&fit=crop',
	'mates': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
	'mate': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
	'termos': 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=200&h=200&fit=crop',
	'termo': 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=200&h=200&fit=crop',
	'bombillas': 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=200&h=200&fit=crop',
	'bombilla': 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=200&h=200&fit=crop',
	'accesorios': 'https://images.unsplash.com/photo-1504387432042-8aca549e4729?w=200&h=200&fit=crop',
};

const bgColors = [
	'bg-[#F0E6D3]',
	'bg-[#E8F0E6]',
	'bg-[#EAE0F0]',
	'bg-[#F0EAE0]',
	'bg-[#E0EAF0]',
	'bg-[#F0E0E8]',
];

const getCategoryImage = (slug: string) => {
	const key = Object.keys(categoryImages).find(k => slug.toLowerCase().includes(k));
	return key ? categoryImages[key] : null;
};

export const HomePage = () => {
	const { recentProducts, popularProducts, isLoading } = useHomeProducts();
	const { categories, isLoading: isLoadingCategories } = useCategories();

	const preparedRecentProducts = prepareProducts(recentProducts);
	const preparedPopularProducts = prepareProducts(popularProducts);

	return (
		<div>
			{/* ── Categorías ── */}
			<section id="categorias" className="py-14 scroll-mt-28">
				<div className="mb-8 flex items-center justify-between">
					<h2
						className="text-2xl font-extrabold text-[#1A0F07] sm:text-3xl"
						style={{ fontFamily: "'Playfair Display', serif" }}
					>
						Categorías Imperdibles
					</h2>
					<Link
						to="/productos"
						className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
					>
						Ver todo
						<span className="material-icons-outlined text-base">arrow_forward</span>
					</Link>
				</div>

				<div className="grid grid-cols-3 gap-6 sm:grid-cols-4 md:grid-cols-6">
					{isLoadingCategories
						? Array.from({ length: 6 }).map((_, i) => (
							<div key={i} className="flex flex-col items-center gap-3">
								<div className="aspect-square w-full animate-pulse rounded-full bg-[#C4965A]/15" />
								<div className="h-3 w-20 animate-pulse rounded bg-[#C4965A]/15" />
							</div>
						))
						: categories.slice(0, 6).map((cat, idx) => {
							const catImage = getCategoryImage(cat.slug || cat.name);
							const bg = bgColors[idx % bgColors.length];
							return (
								<Link
									key={cat.id}
									to={`/productos?categoria=${encodeURIComponent(cat.slug)}`}
									className="group flex flex-col items-center gap-3 text-center"
								>
									<div
										className={`relative aspect-square w-full overflow-hidden rounded-full transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg ${bg}`}
									>
										{catImage ? (
											<img
												src={catImage}
												alt={cat.name}
												className="h-full w-full object-cover"
											/>
										) : (
											<div className="flex h-full w-full items-center justify-center">
												<span className="material-icons-outlined text-4xl text-primary/50">
													local_cafe
												</span>
											</div>
										)}
									</div>
									<span className="text-[11px] font-bold uppercase tracking-wider text-[#1A0F07]">
										{cat.name}
									</span>
								</Link>
							);
						})}
				</div>
			</section>

			{/* ── Novedades ── */}
			<div id="novedades" className="scroll-mt-28">
				{isLoading ? (
					<ProductGridSkeleton numberOfProducts={4} />
				) : (
					<ProductGrid
						title="Novedades en Santiago"
						products={preparedRecentProducts}
					/>
				)}
			</div>

			{/* ── Destacados ── */}
			<div id="destacado" className="scroll-mt-28">
				{isLoading ? (
					<ProductGridSkeleton numberOfProducts={4} />
				) : (
					<ProductGrid
						title="Los Más Vendidos"
						products={preparedPopularProducts}
					/>
				)}
			</div>

			{/* ── Features (flat style) ── */}
			<FeatureGrid />

			{/* ── Tips Materos ── */}
			<section className="py-2 bg-[#FAF6F0]">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<MateTips />
				</div>
			</section>

			{/* ── Promo Tiles ── */}
			<section
				id="ofertas"
				className="grid scroll-mt-28 grid-cols-1 gap-6 py-12 md:grid-cols-2"
			>
				{/* Tile 1 */}
				<div className="relative flex items-center overflow-hidden rounded-2xl bg-[#3B2410] p-10">
					<div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#C4965A]/15 to-transparent" />
					<div className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-[#C4965A]/20 blur-2xl" />
					<div className="relative z-10 max-w-xs">
						<span className="mb-4 inline-block rounded-full bg-[#C4965A]/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#EDD9AB]">
							Artesanal
						</span>
						<h3
							className="mb-3 text-2xl font-extrabold text-white sm:text-3xl"
							style={{ fontFamily: "'Playfair Display', serif" }}
						>
							Sets Materos<br />Completos
						</h3>
						<p className="mb-6 text-sm text-[#C4965A]/80">
							Todo lo que necesitas para vivir el ritual del mate. Mate + bombilla + termo.
						</p>
						<Link
							to="/productos"
							className="inline-block rounded-xl bg-[#C4965A] px-6 py-3 font-bold text-white transition-all hover:bg-[#b8844a] hover:scale-[1.02]"
						>
							Ver Sets
						</Link>
					</div>
				</div>

				{/* Tile 2 */}
				<div className="relative flex items-center overflow-hidden rounded-2xl bg-[#F5ECD7] p-10">
					<div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#C4965A]/20 blur-2xl" />
					<span className="material-icons-outlined pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 text-[9rem] text-[#C4965A]/15">
						eco
					</span>
					<div className="relative z-10 max-w-xs">
						<span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
							Ofertas
						</span>
						<h3
							className="mb-3 text-2xl font-extrabold text-[#1A0F07] sm:text-3xl"
							style={{ fontFamily: "'Playfair Display', serif" }}
						>
							Yerbas<br />Seleccionadas
						</h3>
						<p className="mb-6 text-sm text-[#6B5744]">
							Las mejores marcas de yerba mate uruguaya y argentina. Calidad premium a tu puerta.
						</p>
						<Link
							to="/productos"
							className="inline-block rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-md transition-all hover:bg-primary-light hover:scale-[1.02] hover:shadow-lg"
						>
							Ver Yerbas
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
};

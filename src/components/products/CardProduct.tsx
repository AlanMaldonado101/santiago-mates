import { useState } from 'react';
import { Link } from 'react-router-dom';
import { VariantProduct } from '../../interfaces';
import { formatPrice } from '../../helpers';
import { useCartStore } from '../../store/cart.store';
import toast from 'react-hot-toast';

interface Props {
	img: string;
	name: string;
	price: number;
	slug: string;
	colors: { name: string; color: string }[];
	variants: VariantProduct[];
	variant?: 'default' | 'catalog';
	category?: string;
	badge?: string;
}

export const CardProduct = ({
	img,
	name,
	price,
	slug,
	colors,
	variants,
	variant = 'default',
	category,
	badge,
}: Props) => {
	const [activeColor, setActiveColor] = useState(colors[0]);
	const addItem = useCartStore(state => state.addItem);

	const selectedVariant = variants.find(v => v.color === activeColor?.color);
	const stock = selectedVariant?.stock ?? 0;

	const handleAddClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		if (selectedVariant && selectedVariant.stock > 0) {
			addItem({
				variantId: selectedVariant.id,
				productId: slug,
				name,
				image: img,
				color: activeColor.name,
				storage: selectedVariant.storage,
				price: selectedVariant.price,
				quantity: 1,
			});
			toast.success('Producto añadido al carrito', { position: 'bottom-right' });
		} else {
			toast.error('Producto agotado', { position: 'bottom-right' });
		}
	};

	const badgeLabel = badge ?? (stock === 0 ? 'AGOTADO' : null);

	// ── Shared image block ──
	const imageBlock = (
		<div className="relative overflow-hidden" style={{ aspectRatio: '1 / 1.1' }}>
			{img ? (
				<img
					src={img}
					alt={name}
					className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
					onError={(e) => {
						(e.currentTarget as HTMLImageElement).src = '/logo-santiago.png';
						(e.currentTarget as HTMLImageElement).className =
							'h-full w-full object-contain p-10 opacity-20';
					}}
				/>
			) : (
				<div className="flex h-full w-full items-center justify-center bg-[#F0E6D3]/50">
					<span className="material-icons-outlined text-6xl text-primary/20">image</span>
				</div>
			)}

			{/* Wishlist */}
			<button
				type="button"
				onClick={e => e.preventDefault()}
				className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm text-[#C4965A]/50 transition-colors hover:text-red-400"
			>
				<span className="material-icons-outlined text-base">favorite_border</span>
			</button>

			{/* Badge */}
			{badgeLabel && (
				<span
					className={`absolute left-3 top-3 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ${badgeLabel === 'AGOTADO' ? 'bg-red-500' : 'bg-[#3B6E3A]'
						}`}
				>
					{badgeLabel}
				</span>
			)}
			{!badgeLabel && badge && (
				<span className="absolute left-3 top-3 rounded bg-[#3B6E3A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
					{badge}
				</span>
			)}
		</div>
	);

	// ── Shared info block ──
	const infoBlock = (
		<div className="bg-white p-4">
			{category && (
				<p className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-[#C4965A]">
					{category}
				</p>
			)}
			<Link to={`/productos/${slug}`} className="block">
				<h3 className="mb-3 text-sm font-bold leading-snug text-[#1A0F07] transition-colors group-hover:text-primary line-clamp-2">
					{name}
				</h3>
			</Link>

			<div className="flex items-center justify-between">
				<span className="text-base font-extrabold text-[#1A0F07]">
					{formatPrice(price)}
				</span>
				<button
					type="button"
					onClick={handleAddClick}
					disabled={stock === 0}
					title="Agregar al carrito"
					className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/20 bg-primary/8 text-primary transition-all hover:bg-primary hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
				>
					<span className="material-icons-outlined text-[16px]">add_shopping_cart</span>
				</button>
			</div>

			{/* Color swatches – only if more than 1 color */}
			{colors.length > 1 && (
				<div className="mt-2.5 flex gap-1.5">
					{colors.map(color => (
						<button
							key={color.color}
							type="button"
							onClick={() => setActiveColor(color)}
							className={`h-4 w-4 rounded-full border-2 transition-all ${activeColor?.color === color.color
									? 'border-primary scale-110'
									: 'border-transparent hover:border-primary/40'
								}`}
							style={{ backgroundColor: color.color }}
							title={color.name}
						/>
					))}
				</div>
			)}
		</div>
	);

	if (variant === 'catalog') {
		return (
			<div className="group overflow-hidden rounded-2xl shadow-sm transition-all duration-300 hover:shadow-lg bg-[#F7F3ED]">
				<Link to={`/productos/${slug}`} className="block">
					{imageBlock}
				</Link>
				{infoBlock}
			</div>
		);
	}

	return (
		<div className="group overflow-hidden rounded-2xl shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 bg-[#F7F3ED]">
			<Link to={`/productos/${slug}`} className="block">
				{imageBlock}
			</Link>
			{infoBlock}
		</div>
	);
};

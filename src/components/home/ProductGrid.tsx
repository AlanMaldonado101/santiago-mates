import { Link } from 'react-router-dom';
import { PreparedProducts } from '../../interfaces';
import { CardProduct } from '../products/CardProduct';

interface Props {
	title: string;
	products: PreparedProducts[];
}

export const ProductGrid = ({ title, products }: Props) => {
	return (
		<section className="py-12">
			<div className="mb-8 flex items-end justify-between">
				<div>
					<h2
						className="text-2xl font-extrabold text-[#1A0F07] sm:text-3xl"
						style={{ fontFamily: "'Playfair Display', serif" }}
					>
						{title}
					</h2>
					<div className="mt-1.5 h-0.5 w-12 rounded-full bg-[#C4965A]" />
				</div>
				<Link
					to="/productos"
					className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
				>
					Ver todo
					<span className="material-icons-outlined text-base">arrow_forward</span>
				</Link>
			</div>
			<div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{products.map(product => (
					<CardProduct
						key={product.id}
						name={product.name}
						price={product.price}
						colors={product.colors}
						img={product.images[0]}
						slug={product.slug}
						variants={product.variants}
					/>
				))}
			</div>
		</section>
	);
};

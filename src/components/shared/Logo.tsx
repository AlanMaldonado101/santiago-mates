import { Link } from 'react-router-dom';

interface Props {
	isDashboard?: boolean;
}

export const Logo = ({ isDashboard }: Props) => {
	return (
		<Link
			to="/"
			className={`flex flex-shrink-0 items-center gap-2 transition-all ${isDashboard ? 'hover:scale-105' : ''
				}`}
		>
			<div className="flex h-10 w-10 items-center justify-center overflow-hidden sm:h-12 sm:w-12">
				<img
					src="/logo-santiago.png"
					alt="SantiagoMates"
					className="h-full w-full object-contain"
					onError={(e) => {
						// fallback: show logo-jireh if santiago not found yet
						(e.target as HTMLImageElement).src = '/logo-jireh.png';
					}}
				/>
			</div>
			{isDashboard && (
				<span className="text-xl font-bold tracking-tight text-primary font-serif">
					SantiagoMates
				</span>
			)}
		</Link>
	);
};

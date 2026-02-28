const features = [
	{
		icon: 'local_shipping',
		title: 'Despachos Express',
		desc: 'Entregas el mismo día en CABA y despachos a todo Argentina en 48h.',
	},
	{
		icon: 'verified_user',
		title: 'Calidad Premium',
		desc: 'Seleccionamos los mejores cueros y maderas para una experiencia única.',
	},
	{
		icon: 'eco',
		title: 'Sustentabilidad',
		desc: 'Promovemos el uso de materiales naturales y biodegradables.',
	},
];

export const FeatureGrid = () => {
	return (
		<section className="border-t border-b border-[#E2CAA8]/30 py-12 bg-white">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
					{features.map(feat => (
						<div key={feat.title} className="flex flex-col items-center px-4">
							<span className="material-icons-outlined mb-4 text-3xl text-[#3B2410]">
								{feat.icon}
							</span>
							<h4 className="mb-2 text-base font-bold text-[#1A0F07]">
								{feat.title}
							</h4>
							<p className="text-sm leading-relaxed text-[#6B5744] max-w-xs">
								{feat.desc}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

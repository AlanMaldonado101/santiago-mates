import { Link } from 'react-router-dom';

const tips = [
    {
        id: 1,
        category: 'Cuidado',
        title: 'Cómo curar tu primer mate de madera',
        excerpt: 'El curado es esencial para que el mate no se raje y tome el sabor de la yerba. Descubre el proceso fundamental...',
        img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop',
        slug: '#',
    },
    {
        id: 2,
        category: 'Salud',
        title: 'Beneficios de la Yerba Mate para la salud',
        excerpt: 'Conoce las propiedades antioxidantes y energizantes de esta infusión milenaria que conquista el mundo...',
        img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
        slug: '#',
    },
    {
        id: 3,
        category: 'Tips',
        title: 'La temperatura ideal del agua',
        excerpt: 'Nunca uses agua hirviendo. Te explicamos por qué 75°C–80°C es la temperatura perfecta para un mate sabroso...',
        img: 'https://images.unsplash.com/photo-1504387432042-8aca549e4729?w=400&h=300&fit=crop',
        slug: '#',
    },
    {
        id: 4,
        category: 'Recetas',
        title: 'Tereré: El mate frío del verano',
        excerpt: 'Refrescantes recetas de tereré con frutas cítricas y yerba seleccionada para los días más calurosos...',
        img: 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=400&h=300&fit=crop',
        slug: '#',
    },
];

export const MateTips = () => {
    return (
        <section className="py-14">
            <div className="mb-10 text-center">
                <h2
                    className="text-3xl font-extrabold text-[#1A0F07] sm:text-4xl"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    Tips Materos
                </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {tips.map(tip => (
                    <Link
                        key={tip.id}
                        to={tip.slug}
                        className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
                    >
                        {/* Image */}
                        <div className="relative h-44 overflow-hidden bg-[#F0E6D3]/40">
                            <img
                                src={tip.img}
                                alt={tip.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                }}
                            />
                        </div>

                        {/* Content */}
                        <div className="flex flex-1 flex-col p-4">
                            <h3 className="mb-2 text-sm font-bold leading-snug text-[#1A0F07] group-hover:text-primary transition-colors line-clamp-2">
                                {tip.title}
                            </h3>
                            <p className="mb-3 text-xs leading-relaxed text-[#6B5744] line-clamp-3">
                                {tip.excerpt}
                            </p>
                            <span className="mt-auto text-[10px] font-bold uppercase tracking-widest text-primary">
                                Leer más
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

import { Coffee, Heart, BookOpen, Dice5 } from 'lucide-react';

const features = [
  {
    icon: Coffee,
    title: 'Кофе с душой',
    description: 'Свежая обжарка, отборные зёрна, ручной труд',
  },
  {
    icon: Heart,
    title: 'Сделано с любовью',
    description: 'Каждый напиток — как для лучшего друга',
  },
  {
    icon: BookOpen,
    title: 'Школа бариста',
    description: 'Учим варить дома лучше, чем в сетях',
  },
  {
    icon: Dice5,
    title: 'Вечера настолок',
    description: 'Кофе, друзья и хорошие игры',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28"
      style={{ background: '#FFF3E0' }}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: '#3E2723' }}
          >
            Мы — команда, которая любит кофе и людей
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#5D4037' }}>
            «Варим кофе и не только» — это место, где рождается вдохновение.
            Мы не просто готовим кофе, мы делимся культурой, знаниями и теплом.
          </p>
        </div>

        {/* Image + Features grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Interior photo */}
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src="/images/about-interior.jpg"
              alt="Интерьер кофейни"
              className="w-full h-80 md:h-96 object-cover"
            />
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                style={{ background: '#D7CCC8' }}
              >
                <feature.icon
                  size={32}
                  className="mb-3"
                  style={{ color: '#B71C1C' }}
                />
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: '#3E2723' }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm" style={{ color: '#5D4037' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="mt-16 text-center">
          <blockquote
            className="text-xl md:text-2xl italic font-light"
            style={{ color: '#3E2723' }}
          >
            «Мы не просто продаём кофе. Мы учим людей получать от него удовольствие.»
          </blockquote>
        </div>
      </div>
    </section>
  );
}

import { Clock, Users, Star } from 'lucide-react';

interface EventCard {
  title: string;
  description: string;
  duration: string;
  price: string;
  level: string;
  image?: string;
}

const events: EventCard[] = [
  {
    title: 'Кофе дома',
    description: 'Научим варить вкусный кофе без дорогого оборудования. Воронка, френч-пресс, гейзер — выбирай свой метод.',
    duration: '2 часа',
    price: '2 500 ₽',
    level: 'Начинающий',
  },
  {
    title: 'Ароматы мира',
    description: 'Кофейное путешествие: пробуем зёрна из Эфиопии, Колумбии, Бразилии и Кении. Учимся различать вкусы.',
    duration: '2 часа',
    price: '3 000 ₽',
    level: 'Любой',
  },
  {
    title: 'Латте-арт вечеринка',
    description: 'Вечер творчества: учимся рисовать сердца, розетты и тюльпаны на кофе. Идеально для компании друзей.',
    duration: '3 часа',
    price: '3 500 ₽',
    level: 'Средний',
    image: '/images/masterclass.jpg',
  },
  {
    title: 'Каппинг',
    description: 'Профессиональная дегустация кофе. Учимся оценивать аромат, кислотность, тело и послевкусие.',
    duration: '2 часа',
    price: '2 800 ₽',
    level: 'Любой',
  },
  {
    title: 'Профи-бариста',
    description: 'Полный курс: от зерна до чашки. Эспрессо, молочные напитки, латте-арт и работа с оборудованием.',
    duration: '8 часов',
    price: '8 000 ₽',
    level: 'Продвинутый',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-20 md:py-28" style={{ background: '#FFF3E0' }}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#3E2723' }}>
            Мастер-классы и события
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#5D4037' }}>
            Учим варить кофе, который вызывает улыбку. От новичка до домашнего бариста.
          </p>
        </div>

        {/* Events grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <div
              key={event.title}
              className={`rounded-3xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                index === 2 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''
              }`}
              style={{ background: '#D7CCC8' }}
            >
              {event.image && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold" style={{ color: '#3E2723' }}>
                    {event.title}
                  </h3>
                  <span
                    className="text-lg font-bold"
                    style={{ color: '#B71C1C' }}
                  >
                    {event.price}
                  </span>
                </div>
                <p className="text-sm mb-4" style={{ color: '#5D4037' }}>
                  {event.description}
                </p>
                <div className="flex items-center gap-4 text-xs" style={{ color: '#3E2723' }}>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {event.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star size={14} />
                    {event.level}
                  </span>
                </div>
                <button
                  className="w-full mt-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 hover:shadow-md"
                  style={{
                    background: 'linear-gradient(135deg, #B71C1C, #3E2723)',
                    color: '#FFF3E0',
                  }}
                >
                  Записаться
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-12 p-6 rounded-2xl text-center" style={{ background: 'rgba(62,39,35,0.05)' }}>
          <p className="text-sm" style={{ color: '#5D4037' }}>
            <Users size={16} className="inline mr-1" />
            Группы до 6 человек. Индивидуальные занятия — по запросу.
            Подарочные сертификаты доступны у бариста.
          </p>
        </div>
      </div>
    </section>
  );
}

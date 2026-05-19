import { Check, Truck, Gift, Coffee } from 'lucide-react';

const plans = [
  {
    name: 'Пробный',
    frequency: '1 раз',
    volume: '3 × 100 г',
    price: '1 200 ₽',
    features: ['3 сорта в зёрнах', 'Карточка сортов', 'Рецепт бариста', 'Пробник в подарок'],
    popular: false,
  },
  {
    name: 'Еженедельный',
    frequency: 'Каждую неделю',
    volume: '3 × 100 г',
    price: '1 200 ₽',
    features: ['3 сорта в зёрнах', 'Карточка сортов', 'Рецепт бариста', 'Стикер в подарок', 'Скидка 15% в кофейне'],
    popular: true,
  },
  {
    name: 'Месячный',
    frequency: 'Раз в месяц',
    volume: '3 × 250 г',
    price: '2 500 ₽',
    features: ['3 сорта в зёрнах', 'Карточка сортов', 'Рецепт бариста', 'Подарок каждый месяц', 'Скидка 15% в кофейне', 'Бесплатная доставка'],
    popular: false,
  },
];

export default function Subscription() {
  return (
    <section id="subscription" className="py-20 md:py-28" style={{ background: '#D7CCC8' }}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#3E2723' }}>
            Кофе с доставкой
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#5D4037' }}>
            Свежайший кофе у вас дома каждую неделю. Обжарка по понедельникам — отправка во вторник.
          </p>
        </div>

        {/* Image + Info */}
        <div className="grid md:grid-cols-2 gap-8 mb-12 items-center">
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src="/images/subscription.jpg"
              alt="Подписка на кофе"
              className="w-full h-72 object-cover"
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold" style={{ color: '#3E2723' }}>
              Пакет недели
            </h3>
            <p className="" style={{ color: '#5D4037' }}>
              Каждую неделю — новый сет из 3 сортов + рецепт бариста. Мы отбираем лучшие зёрна
              со всего мира и обжариваем их небольшими партиями.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Coffee, text: 'Свежая обжарка' },
                { icon: Truck, text: 'Доставка по РФ' },
                { icon: Gift, text: 'Подарки в пакете' },
                { icon: Check, text: 'Отмена в любой момент' },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 p-3 rounded-xl"
                  style={{ background: 'rgba(255,243,224,0.5)' }}
                >
                  <item.icon size={18} style={{ color: '#2E7D32' }} />
                  <span className="text-sm font-medium" style={{ color: '#3E2723' }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="relative rounded-3xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              style={{
                background: '#FFF3E0',
                boxShadow: plan.popular ? '0 0 0 2px #B71C1C, 0 4px 6px rgba(0,0,0,0.1)' : '0 4px 6px rgba(0,0,0,0.1)',
              }}
            >
              {plan.popular && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold"
                  style={{ background: '#B71C1C', color: '#FFF3E0' }}
                >
                  Популярный
                </div>
              )}
              <h4 className="text-xl font-bold mb-1" style={{ color: '#3E2723' }}>
                {plan.name}
              </h4>
              <p className="text-sm mb-1" style={{ color: '#5D4037' }}>
                {plan.frequency} · {plan.volume}
              </p>
              <p className="text-2xl font-bold mb-4" style={{ color: '#B71C1C' }}>
                {plan.price}
              </p>
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm" style={{ color: '#5D4037' }}>
                    <Check size={16} className="mt-0.5 shrink-0" style={{ color: '#2E7D32' }} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className="w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-300 hover:shadow-md"
                style={{
                  background: plan.popular
                    ? 'linear-gradient(135deg, #B71C1C, #3E2723)'
                    : '#3E2723',
                  color: '#FFF3E0',
                }}
              >
                Оформить
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

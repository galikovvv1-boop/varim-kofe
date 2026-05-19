import { useState } from 'react';

interface MenuItem {
  name: string;
  description?: string;
  price: string;
  badge?: string;
}

const coffeeClassic: MenuItem[] = [
  { name: 'Эспрессо', description: '30 мл · Концентрированная классика', price: '120 ₽' },
  { name: 'Доппио', description: '60 мл · Двойная порция', price: '150 ₽' },
  { name: 'Капучино', description: '200 мл · Идеальная пенка', price: '180 ₽' },
  { name: 'Латте', description: '250 мл · Мягкий и нежный', price: '190 ₽' },
  { name: 'Флэт уайт', description: '180 мл · Австралийская классика', price: '200 ₽' },
  { name: 'Раф', description: '250 мл · Сливочный ванильный', price: '220 ₽' },
  { name: 'Американо', description: 'Эспрессо + вода', price: '150 ₽' },
  { name: 'Макиато', description: 'Эспрессо с молочной пенкой', price: '160 ₽' },
];

const signatureDrinks: MenuItem[] = [
  { name: 'Вишнёвый американо', description: 'Эспрессо + вишнёвый сироп + содовая', price: '280 ₽', badge: 'хит' },
  { name: 'Раф с лавандой', description: 'С лавандовым сиропом ручной работы', price: '260 ₽', badge: 'new' },
  { name: 'Медовый капучино', description: 'С гречишным мёдом и корицей', price: '240 ₽' },
  { name: 'Матча-латте', description: 'Японский зелёный чай на молоке', price: '250 ₽', badge: 'new' },
  { name: 'Какао с перцем', description: 'Горячее какао с чили', price: '220 ₽' },
  { name: 'Золотое молоко', description: 'Куркума, имбирь, мёд', price: '230 ₽' },
];

const desserts: MenuItem[] = [
  { name: 'Чизкейк Нью-Йорк', description: 'С ягодным соусом', price: '320 ₽' },
  { name: 'Тирамису', description: 'Итальянская классика', price: '350 ₽' },
  { name: 'Медовик', description: 'Наш фирменный, 8 коржей', price: '280 ₽' },
  { name: 'Брауни', description: 'С грецким орехом', price: '250 ₽' },
  { name: 'Канеле', description: 'Французские мини-кексы', price: '180 ₽' },
  { name: 'Круассан', description: 'Классический / миндальный', price: '150 / 200 ₽' },
];

const MenuCard = ({ title, items, image }: { title: string; items: MenuItem[]; image?: string }) => (
  <div
    className="rounded-3xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl"
    style={{ background: '#FFF3E0' }}
  >
    {image && (
      <div className="h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
    )}
    <div className="p-6">
      <h3 className="text-xl font-bold mb-4" style={{ color: '#3E2723' }}>
        {title}
      </h3>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.name} className="flex justify-between items-start gap-2">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-medium" style={{ color: '#3E2723' }}>
                  {item.name}
                </span>
                {item.badge && (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: item.badge === 'new' ? '#2E7D32' : '#B71C1C',
                      color: '#FFF3E0',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              {item.description && (
                <p className="text-xs mt-0.5" style={{ color: '#5D4037' }}>
                  {item.description}
                </p>
              )}
            </div>
            <span className="font-semibold whitespace-nowrap" style={{ color: '#B71C1C' }}>
              {item.price}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default function Menu() {
  const [activeTab, setActiveTab] = useState<'all' | 'coffee' | 'signature' | 'desserts'>('all');

  return (
    <section id="menu" className="py-20 md:py-28" style={{ background: '#D7CCC8' }}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#3E2723' }}>
            Наше меню
          </h2>
          <p className="text-lg" style={{ color: '#5D4037' }}>
            Классика, авторские напитки и десерты ручной работы
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {[
            { key: 'all' as const, label: 'Всё меню' },
            { key: 'coffee' as const, label: 'Классика' },
            { key: 'signature' as const, label: 'Авторские' },
            { key: 'desserts' as const, label: 'Десерты' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="px-6 py-2 rounded-full text-sm font-medium transition-all duration-300"
              style={{
                background: activeTab === tab.key ? '#3E2723' : 'rgba(62,39,35,0.1)',
                color: activeTab === tab.key ? '#FFF3E0' : '#3E2723',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(activeTab === 'all' || activeTab === 'coffee') && (
            <MenuCard title="Классика" items={coffeeClassic} />
          )}
          {(activeTab === 'all' || activeTab === 'signature') && (
            <MenuCard title="Авторские напитки" items={signatureDrinks} image="/images/menu-drinks.jpg" />
          )}
          {(activeTab === 'all' || activeTab === 'desserts') && (
            <MenuCard title="Десерты и выпечка" items={desserts} image="/images/desserts.jpg" />
          )}
        </div>

        {/* Note */}
        <p className="text-center mt-8 text-sm" style={{ color: '#5D4037' }}>
          Все напитки доступны на растительном молоке: овсяном, миндальном, кокосовом (+40 ₽)
        </p>
      </div>
    </section>
  );
}

import { Coffee, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#3E2723' }}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src="/images/logo.png" alt="" className="w-10 h-10" />
              <span className="text-lg font-bold" style={{ color: '#FFF3E0' }}>
                Варим кофе
              </span>
            </div>
            <p className="text-sm" style={{ color: '#D7CCC8' }}>
              Уютная кофейня, школа бариста и место вдохновения. Мы не просто продаём кофе — мы учим получать от него удовольствие.
            </p>
          </div>

          {/* Menu links */}
          <div>
            <h4 className="font-semibold mb-3" style={{ color: '#FFF3E0' }}>
              Меню
            </h4>
            <ul className="space-y-2">
              {['Классика', 'Авторские напитки', 'Десерты', 'Завтраки'].map((item) => (
                <li key={item}>
                  <a
                    href="#menu"
                    className="text-sm transition-colors duration-200 hover:opacity-80"
                    style={{ color: '#D7CCC8' }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Events links */}
          <div>
            <h4 className="font-semibold mb-3" style={{ color: '#FFF3E0' }}>
              События
            </h4>
            <ul className="space-y-2">
              {['Мастер-классы', 'Кофе дома', 'Латте-арт', 'Каппинг'].map((item) => (
                <li key={item}>
                  <a
                    href="#events"
                    className="text-sm transition-colors duration-200 hover:opacity-80"
                    style={{ color: '#D7CCC8' }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info links */}
          <div>
            <h4 className="font-semibold mb-3" style={{ color: '#FFF3E0' }}>
              Информация
            </h4>
            <ul className="space-y-2">
              {['О нас', 'Подписка на кофе', 'Контакты', 'Вакансии'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item === 'О нас' ? 'about' : item === 'Подписка на кофе' ? 'subscription' : item === 'Контакты' ? 'contact' : ''}`}
                    className="text-sm transition-colors duration-200 hover:opacity-80"
                    style={{ color: '#D7CCC8' }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t pt-6" style={{ borderColor: 'rgba(215,204,200,0.2)' }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs" style={{ color: '#D7CCC8' }}>
              © 2025 «Варим кофе и не только». Все права защищены.
            </p>
            <div className="flex items-center gap-4 text-xs" style={{ color: '#D7CCC8' }}>
              <a href="#" className="hover:opacity-80 transition-opacity">
                Политика конфиденциальности
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                Договор оферты
              </a>
            </div>
            <p className="text-xs flex items-center gap-1" style={{ color: '#D7CCC8' }}>
              Сделано с <Heart size={12} style={{ color: '#B71C1C' }} /> и <Coffee size={12} style={{ color: '#D7CCC8' }} />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

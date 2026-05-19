import { MapPin, Clock, Phone, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28" style={{ background: '#FFF3E0' }}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#3E2723' }}>
            Приходи в гости
          </h2>
          <p className="text-lg" style={{ color: '#5D4037' }}>
            Мы всегда рады видеть тебя за чашкой хорошего кофе
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact info */}
          <div className="space-y-6">
            {/* Shop exterior */}
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/images/contact-shop.jpg"
                alt="Наша кофейня"
                className="w-full h-64 object-cover"
              />
            </div>

            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className="p-5 rounded-2xl flex items-start gap-3"
                style={{ background: '#D7CCC8' }}
              >
                <MapPin size={22} className="mt-0.5 shrink-0" style={{ color: '#B71C1C' }} />
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: '#3E2723' }}>
                    Адрес
                  </h4>
                  <p className="text-sm" style={{ color: '#5D4037' }}>
                    ул. Бариста, 7
                    <br />
                    Москва, Россия
                  </p>
                </div>
              </div>

              <div
                className="p-5 rounded-2xl flex items-start gap-3"
                style={{ background: '#D7CCC8' }}
              >
                <Clock size={22} className="mt-0.5 shrink-0" style={{ color: '#B71C1C' }} />
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: '#3E2723' }}>
                    Часы работы
                  </h4>
                  <p className="text-sm" style={{ color: '#5D4037' }}>
                    Пн–Пт: 8:00–22:00
                    <br />
                    Сб–Вс: 9:00–23:00
                  </p>
                </div>
              </div>

              <div
                className="p-5 rounded-2xl flex items-start gap-3"
                style={{ background: '#D7CCC8' }}
              >
                <Phone size={22} className="mt-0.5 shrink-0" style={{ color: '#B71C1C' }} />
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: '#3E2723' }}>
                    Телефон
                  </h4>
                  <p className="text-sm" style={{ color: '#5D4037' }}>
                    +7 (999) 123-45-67
                  </p>
                </div>
              </div>

              <div
                className="p-5 rounded-2xl flex items-start gap-3"
                style={{ background: '#D7CCC8' }}
              >
                <Send size={22} className="mt-0.5 shrink-0" style={{ color: '#B71C1C' }} />
                <div>
                  <h4 className="font-semibold mb-1" style={{ color: '#3E2723' }}>
                    Telegram
                  </h4>
                  <p className="text-sm" style={{ color: '#5D4037' }}>
                    @varimcoffee
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map placeholder + Form */}
          <div className="space-y-6">
            {/* Map */}
            <div
              className="rounded-3xl overflow-hidden shadow-lg h-64 flex items-center justify-center"
              style={{ background: '#D7CCC8' }}
            >
              <div className="text-center">
                <MapPin size={48} className="mx-auto mb-2" style={{ color: '#B71C1C' }} />
                <p className="font-medium" style={{ color: '#3E2723' }}>
                  ул. Бариста, 7, Москва
                </p>
                <p className="text-xs mt-1" style={{ color: '#5D4037' }}>
                  Интеграция с картой при деплое
                </p>
              </div>
            </div>

            {/* Quick message form */}
            <div className="p-6 rounded-3xl" style={{ background: '#D7CCC8' }}>
              <h4 className="text-lg font-bold mb-4" style={{ color: '#3E2723' }}>
                Напишите нам
              </h4>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Ваше имя"
                  className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-shadow focus:shadow-md"
                  style={{ background: '#FFF3E0', color: '#3E2723' }}
                />
                <input
                  type="email"
                  placeholder="Email или телефон"
                  className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-shadow focus:shadow-md"
                  style={{ background: '#FFF3E0', color: '#3E2723' }}
                />
                <textarea
                  placeholder="Сообщение..."
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-shadow focus:shadow-md resize-none"
                  style={{ background: '#FFF3E0', color: '#3E2723' }}
                />
                <button
                  className="w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-300 hover:shadow-md"
                  style={{
                    background: 'linear-gradient(135deg, #B71C1C, #3E2723)',
                    color: '#FFF3E0',
                  }}
                >
                  Отправить
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

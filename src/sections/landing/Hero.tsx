import { useNavigate } from 'react-router';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Кофе"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(62,39,35,0.6) 0%, rgba(62,39,35,0.4) 40%, rgba(62,39,35,0.7) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <img
          src="/images/logo.png"
          alt="Варим кофе и не только"
          className="w-28 h-28 mx-auto mb-6 drop-shadow-2xl"
        />
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
          style={{ color: '#FFF3E0', textShadow: '2px 2px 8px rgba(0,0,0,0.5)' }}
        >
          Варим кофе
          <br />
          <span className="text-3xl md:text-5xl lg:text-6xl font-normal" style={{ color: '#D7CCC8' }}>
            и не только
          </span>
        </h1>
        <p
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
          style={{ color: '#D7CCC8', textShadow: '1px 1px 4px rgba(0,0,0,0.5)' }}
        >
          Варим вдохновение. Каждая чашка — история, каждый глоток — открытие.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/?scrollTo=menu')}
            className="px-8 py-3.5 rounded-full text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #B71C1C, #3E2723)',
              color: '#FFF3E0',
              boxShadow: '0 4px 15px rgba(183,28,28,0.4)',
            }}
          >
            Смотреть меню
          </button>
          <button
            onClick={() => navigate('/?scrollTo=events')}
            className="px-8 py-3.5 rounded-full text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg border-2"
            style={{
              borderColor: '#FFF3E0',
              color: '#FFF3E0',
              background: 'rgba(255,243,224,0.1)',
              backdropFilter: 'blur(10px)',
            }}
          >
            Записаться на мастер-класс
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#D7CCC8"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}


import React from 'react';

const HeroSection: React.FC = () => {
  const title = "Nâng Tầm Doanh Nghiệp";

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href) return;
    
    const targetElement = document.querySelector(href);
    if (targetElement) {
        const headerOffset = 80; // Match header height (h-20)
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="relative mb-8 inline-block">
            <div className="relative overflow-hidden w-72 h-12 sm:w-96 sm:h-16 md:w-[600px] md:h-20 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 rounded-2xl flex items-center justify-center animate-shine">
               <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-widest text-glow select-none">
                 HPAI MEDIA
               </h2>
            </div>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tighter mb-4 text-glow">
          {title.split('').map((char, index) => (
            <span
              key={index}
              className="inline-block animate-fall-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>
        <p className="max-w-3xl mx-auto mt-6 text-lg md:text-xl text-gray-300">
          Với sức mạnh của Trí Tuệ Nhân Tạo và sự sáng tạo không giới hạn, HPAI MEDIA mang đến các giải pháp công nghệ, phần mềm, và marketing đột phá, giúp doanh nghiệp bạn dẫn đầu trong kỷ nguyên số.
        </p>
        <div className="mt-10">
          <a
            href="#services"
            onClick={handleScrollTo}
            className="inline-block bg-indigo-600 text-white font-bold text-lg px-8 py-4 rounded-full transition-transform transform hover:scale-105 duration-300 ease-in-out glow-shadow cursor-pointer"
          >
            Khám Phá Dịch Vụ
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
import { useEffect, useState } from "react";
import heroImage from "@assets/generated_images/Paris_Eiffel_Tower_hero_background_49d79e67.png";

export function HomeSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 md:py-24 overflow-hidden"
    >
      <div 
        className="absolute inset-0 z-0 transition-transform duration-100"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70 z-10" />
      
      <div 
        className="relative z-20 max-w-4xl mx-auto text-center space-y-8 animate-in fade-in duration-700"
        style={{
          transform: `translateY(${scrollY * 0.15}px)`,
          opacity: Math.max(0, 1 - scrollY / 600),
        }}
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg">
          Religion and Secularism in France
        </h2>
        
        <p className="text-lg md:text-xl text-white/95 leading-relaxed drop-shadow-md" data-testid="text-intro">
          France is a secular country where freedom of religion is guaranteed by law. 
          The majority of French people identify as Roman Catholic, though active religious 
          practice has declined over time. Islam is the second-largest religion, followed 
          by Protestantism, Judaism, and Buddhism. The French principle of laïcité (secularism) 
          separates religion from government affairs, ensuring equality among all faiths and 
          protecting individual rights to believe—or not believe—freely.
        </p>
      </div>
    </section>
  );
}

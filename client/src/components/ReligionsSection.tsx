import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import catholicImage from "@assets/generated_images/Catholic_Easter_celebration_France_c8314f83.png";
import islamicImage from "@assets/generated_images/Islamic_Eid_celebration_France_937d8179.png";
import protestantImage from "@assets/generated_images/Protestant_service_celebration_France_1076003b.png";
import jewishImage from "@assets/generated_images/Jewish_Hanukkah_celebration_France_e06562b1.png";
import buddhistImage from "@assets/generated_images/Buddhist_Vesak_celebration_France_18d9098a.png";
import secularImage from "@assets/generated_images/French_secular_Bastille_Day_celebration_3262379f.png";

const religions = [
  {
    name: "Catholicism",
    icon: "✝️",
    image: catholicImage,
    facts: [
      "Largest religious group in France",
      "Historic influence on French culture",
      "Active practice has declined in recent decades",
    ],
  },
  {
    name: "Islam",
    icon: "☪️",
    image: islamicImage,
    facts: [
      "Second-largest religion in France",
      "Primarily North African heritage",
      "Growing diverse Muslim communities",
    ],
  },
  {
    name: "Protestantism",
    icon: "✝",
    image: protestantImage,
    facts: [
      "Significant minority community",
      "Reformed and Lutheran traditions",
      "Historical roots in French Huguenots",
    ],
  },
  {
    name: "Judaism",
    icon: "✡️",
    image: jewishImage,
    facts: [
      "Long-established French community",
      "Largest Jewish population in Europe",
      "Rich cultural and historical presence",
    ],
  },
  {
    name: "Buddhism",
    icon: "☸️",
    image: buddhistImage,
    facts: [
      "Growing spiritual community",
      "Southeast Asian and convert populations",
      "Emphasis on meditation and mindfulness",
    ],
  },
  {
    name: "Non-Religious",
    icon: "🔬",
    image: secularImage,
    facts: [
      "Increasing secular population",
      "Agnostic and atheist perspectives",
      "Protected under laïcité principles",
    ],
  },
];

export function ReligionsSection() {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const sectionTop = sectionRef.current?.offsetTop || 0;
  const relativeScroll = Math.max(0, scrollY - sectionTop + 600);

  return (
    <section ref={sectionRef} id="religions" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-8 text-center">
          Major Religions in France
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {religions.map((religion, index) => {
            const parallaxOffset = relativeScroll * (0.05 + index * 0.02);
            
            return (
              <Card
                key={index}
                className="hover-elevate transition-all duration-300 hover:-translate-y-2 hover:shadow-xl animate-in fade-in duration-500 overflow-hidden"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  transform: `translateY(${-parallaxOffset}px)`,
                }}
                data-testid={`card-religion-${index}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={religion.image}
                    alt={`${religion.name} celebration in France`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    style={{
                      transform: `translateY(${parallaxOffset * 0.3}px)`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-5xl" data-testid={`icon-religion-${index}`}>
                    {religion.icon}
                  </div>
                </div>
                
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl md:text-2xl">
                    {religion.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {religion.facts.map((fact, factIndex) => (
                      <li
                        key={factIndex}
                        className="text-sm md:text-base text-muted-foreground flex items-start gap-2"
                      >
                        <span className="text-primary mt-1">•</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

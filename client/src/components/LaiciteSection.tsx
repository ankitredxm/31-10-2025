import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import laiciteImage from "@assets/generated_images/Laïcité_secularism_educational_infographic_82f3cd1d.png";

const principles = [
  "Separation of church and state institutions",
  "Freedom of conscience and religious practice",
  "Neutrality of public services and spaces",
  "Equal treatment of all religious beliefs",
  "Protection of individual rights regardless of faith",
];

export function LaiciteSection() {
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

  const sectionRef = document.getElementById("laicite");
  const sectionTop = sectionRef?.offsetTop || 0;
  const relativeScroll = Math.max(0, scrollY - sectionTop + 500);

  return (
    <section
      id="laicite"
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-card overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-card-foreground mb-8 text-center">
          Understanding Laïcité
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <p className="text-base md:text-lg text-card-foreground leading-relaxed">
              Laïcité is the cornerstone of French republicanism, ensuring that religion 
              remains a private matter while guaranteeing freedom of belief for all citizens.
            </p>

            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-medium text-card-foreground mb-4">
                Key Principles:
              </h3>
              {principles.map((principle, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 animate-in fade-in duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-base text-card-foreground" data-testid={`text-principle-${index}`}>
                    {principle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div 
            className="order-first md:order-last transition-transform duration-300"
            style={{
              transform: `translateY(${relativeScroll * 0.1}px)`,
            }}
          >
            <img
              src={laiciteImage}
              alt="Infographic illustrating the concept of laïcité and religious equality in France"
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-laicite"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

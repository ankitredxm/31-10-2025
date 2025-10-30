import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const religions = [
  {
    name: "Catholicism",
    icon: "✝️",
    facts: [
      "Largest religious group in France",
      "Historic influence on French culture",
      "Active practice has declined in recent decades",
    ],
  },
  {
    name: "Islam",
    icon: "☪️",
    facts: [
      "Second-largest religion in France",
      "Primarily North African heritage",
      "Growing diverse Muslim communities",
    ],
  },
  {
    name: "Protestantism",
    icon: "✝",
    facts: [
      "Significant minority community",
      "Reformed and Lutheran traditions",
      "Historical roots in French Huguenots",
    ],
  },
  {
    name: "Judaism",
    icon: "✡️",
    facts: [
      "Long-established French community",
      "Largest Jewish population in Europe",
      "Rich cultural and historical presence",
    ],
  },
  {
    name: "Buddhism",
    icon: "☸️",
    facts: [
      "Growing spiritual community",
      "Southeast Asian and convert populations",
      "Emphasis on meditation and mindfulness",
    ],
  },
  {
    name: "Non-Religious",
    icon: "🔬",
    facts: [
      "Increasing secular population",
      "Agnostic and atheist perspectives",
      "Protected under laïcité principles",
    ],
  },
];

export function ReligionsSection() {
  return (
    <section id="religions" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-8 text-center">
          Major Religions in France
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {religions.map((religion, index) => (
            <Card
              key={index}
              className="hover-elevate transition-all duration-300 hover:-translate-y-2 hover:shadow-xl animate-in fade-in duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
              data-testid={`card-religion-${index}`}
            >
              <CardHeader className="text-center pb-4">
                <div className="text-4xl md:text-5xl mb-4" data-testid={`icon-religion-${index}`}>
                  {religion.icon}
                </div>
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
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from "react";
import { Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const facts = [
  "The 1905 French law on the Separation of the Churches and State is the foundation of modern laïcité.",
  "France has the largest Muslim population in Western Europe, estimated at 5-6 million people.",
  "Despite being historically Catholic, France is now one of the most secular countries in Europe.",
  "The French concept of laïcité differs from American-style separation of church and state by being more restrictive in public spaces.",
  "Religious buildings built before 1905 are owned by the French state and made available to religious organizations.",
  "France's Jewish community is the third-largest in the world, after Israel and the United States.",
  "Public schools in France do not serve religious meals, reflecting strict secular principles.",
];

export function DidYouKnowBox() {
  const [currentFact, setCurrentFact] = useState("");

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * facts.length);
    setCurrentFact(facts[randomIndex]);
  }, []);

  return (
    <Card className="border-l-4 border-l-primary bg-accent/50 hover-elevate animate-pulse-subtle" data-testid="card-did-you-know">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Lightbulb className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Did You Know?
            </h3>
            <p className="text-base text-muted-foreground italic" data-testid="text-fact">
              {currentFact}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

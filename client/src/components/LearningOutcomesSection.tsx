const outcomes = [
  {
    number: 1,
    title: "Understand the role of religion in France's history and society",
    description: "Explore how religious institutions have shaped French culture and continue to influence modern society.",
  },
  {
    number: 2,
    title: "Explain laïcité (secularism) and its impact on French culture and politics",
    description: "Grasp the fundamental principle of separation between church and state in French republicanism.",
  },
  {
    number: 3,
    title: "Identify major religions practiced in France",
    description: "Recognize the diverse religious landscape including Christianity, Islam, Judaism, Buddhism, and secular perspectives.",
  },
  {
    number: 4,
    title: "Analyze how France promotes religious freedom and equality",
    description: "Examine the legal frameworks and cultural practices that protect individual rights to belief and practice.",
  },
  {
    number: 5,
    title: "Develop awareness of how secularism shapes modern French identity and harmony",
    description: "Understand how laïcité serves as a unifying principle in a religiously diverse society.",
  },
];

export function LearningOutcomesSection() {
  return (
    <section id="outcomes" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-12 text-center">
          Expected Learning Outcomes
        </h2>

        <div className="space-y-8">
          {outcomes.map((outcome, index) => (
            <div
              key={outcome.number}
              className="flex gap-6 animate-in fade-in duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
              data-testid={`outcome-${index}`}
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold transition-transform hover:scale-110 hover:rotate-12">
                  {outcome.number}
                </div>
              </div>
              
              <div className="flex-1 space-y-2 pt-1">
                <h3 className="text-lg md:text-xl font-medium text-foreground">
                  {outcome.title}
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {outcome.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

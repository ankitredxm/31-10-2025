export function HomeSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 md:py-24"
    >
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in duration-700">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
          Religion and Secularism in France
        </h2>
        
        <p className="text-lg md:text-xl text-foreground leading-relaxed" data-testid="text-intro">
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

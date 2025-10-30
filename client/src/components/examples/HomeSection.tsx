import { HomeSection } from "../HomeSection";
import { ThemeProvider } from "../ThemeProvider";

export default function HomeSectionExample() {
  return (
    <ThemeProvider>
      <div className="h-screen">
        <HomeSection />
      </div>
    </ThemeProvider>
  );
}

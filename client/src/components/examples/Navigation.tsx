import { Navigation } from "../Navigation";
import { ThemeProvider } from "../ThemeProvider";

export default function NavigationExample() {
  return (
    <ThemeProvider>
      <Navigation />
      <div className="p-8">
        <div id="home" className="h-96 bg-card mb-8 rounded-lg flex items-center justify-center">
          <p className="text-2xl">Home Section</p>
        </div>
        <div id="laicite" className="h-96 bg-card mb-8 rounded-lg flex items-center justify-center">
          <p className="text-2xl">Laïcité Section</p>
        </div>
        <div id="religions" className="h-96 bg-card mb-8 rounded-lg flex items-center justify-center">
          <p className="text-2xl">Religions Section</p>
        </div>
      </div>
    </ThemeProvider>
  );
}

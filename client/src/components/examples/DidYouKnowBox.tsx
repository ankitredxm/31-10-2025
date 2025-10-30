import { DidYouKnowBox } from "../DidYouKnowBox";
import { ThemeProvider } from "../ThemeProvider";

export default function DidYouKnowBoxExample() {
  return (
    <ThemeProvider>
      <div className="p-8 max-w-2xl">
        <DidYouKnowBox />
      </div>
    </ThemeProvider>
  );
}

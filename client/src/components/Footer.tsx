import { ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-12 px-4 sm:px-6 lg:px-8 border-t bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-card-foreground font-medium mb-2">
              Created by Students for Educational Purposes
            </p>
            <p className="text-sm text-muted-foreground">
              © 2025 Educational Resource on French Secularism
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <p className="text-sm text-muted-foreground">References:</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://www.gouvernement.fr/en/secularism-and-religious-freedom"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline flex items-center gap-1 hover-elevate px-2 py-1 rounded"
                data-testid="link-reference-government"
              >
                French Government
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://www.vie-publique.fr/fiches/19507-quest-ce-que-la-laicite"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline flex items-center gap-1 hover-elevate px-2 py-1 rounded"
                data-testid="link-reference-vie-publique"
              >
                Vie Publique
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

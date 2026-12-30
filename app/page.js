import DashboardTools, {
  DashboardSearchInput,
  DashboardSearchProvider,
} from "@/features/dashboard/DashboardTools";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { SiGithub } from "@icons-pack/react-simple-icons";

export default function HomePage() {
  return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <DashboardSearchProvider>
            <header className="mb-12 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)_auto] md:grid-rows-[auto_auto] md:gap-x-6 md:gap-y-2">
              <div className="flex items-center justify-between md:contents">
                <h1 className="text-5xl font-semibold tracking-tight md:col-start-1 md:row-start-1">
                  DevDeck
                </h1>
                <div className="flex items-center gap-2 md:col-start-3 md:row-span-2 md:row-start-1 md:self-center">
                  <Button asChild variant="outline" size="icon">
                    <a
                      href="https://github.com/3x6x9/devdeck-dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View DevDeck on GitHub"
                      title="View DevDeck on GitHub"
                    >
                      <SiGithub size={20} aria-hidden="true" />
                    </a>
                  </Button>
                  <ThemeToggle />
                </div>
              </div>

              <p className="mt-2 text-muted-foreground md:col-start-1 md:row-start-2 md:mt-0">
                Modern developer utilities. Fast, private, and free.
              </p>
              <DashboardSearchInput className="md:col-start-2 md:row-span-2 md:row-start-1 md:mb-0 md:self-center" />
            </header>

            <DashboardTools />
          </DashboardSearchProvider>

        </div>
      </main>
  );
}
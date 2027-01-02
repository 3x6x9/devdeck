import DashboardTools, {
  DashboardSearchInput,
  DashboardSearchProvider,
} from "@/features/dashboard/DashboardTools";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Star } from "lucide-react";
import Link from "next/link";

async function getGithubStars() {
  try {
    const response = await fetch(
      "https://api.github.com/repos/3x6x9/devdeck-dev",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2026-03-10",
        },
        next: { revalidate: 86400 },
      },
    );

    if (!response.ok) {
      console.error(
        `Failed to fetch GitHub stars: ${response.status} ${response.statusText}`,
      );
      return null;
    }

    const repository = await response.json();
    if (!Number.isSafeInteger(repository.stargazers_count)) {
      console.error("GitHub repository response did not include a valid star count.");
      return null;
    }

    return repository.stargazers_count;
  } catch (error) {
    console.error("Failed to fetch GitHub stars.", error);
    return null;
  }
}

export default async function HomePage({ initialCategory = "All" }) {
  const githubStars = await getGithubStars();
  const formattedGithubStars =
    githubStars === null ? null : new Intl.NumberFormat().format(githubStars);

  return (
      <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(circle_at_top,rgba(120,119,198,0.12),transparent_58%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
          <DashboardSearchProvider initialCategory={initialCategory}>
            <header className="mb-10">
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="text-lg font-semibold tracking-tight transition-colors hover:text-muted-foreground"
                  aria-label="Go to DevDeck dashboard"
                >
                  DevDeck
                </Link>
                <div className="flex items-center gap-2">
                  <Button
                    asChild
                    variant="outline"
                    size={formattedGithubStars ? "default" : "icon"}
                  >
                    <a
                      href="https://github.com/3x6x9/devdeck-dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        formattedGithubStars
                          ? `View DevDeck on GitHub (${formattedGithubStars} stars)`
                          : "View DevDeck on GitHub"
                      }
                      title={
                        formattedGithubStars
                          ? `View DevDeck on GitHub (${formattedGithubStars} stars)`
                          : "View DevDeck on GitHub"
                      }
                    >
                      <SiGithub size={20} aria-hidden="true" />
                      {formattedGithubStars && (
                        <>
                          <span
                            aria-hidden="true"
                            className="text-muted-foreground"
                          >
                            ·
                          </span>
                          <Star size={14} aria-hidden="true" />
                          <span>{formattedGithubStars}</span>
                        </>
                      )}
                    </a>
                  </Button>
                  <ThemeToggle />
                </div>
              </div>

              <div className="mt-12 grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_minmax(18rem,25rem)]">
                <div>
                  <p className="mb-3 text-sm font-medium text-muted-foreground">
                    Developer toolbox
                  </p>
                  <h1 className="max-w-xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                    Every utility, one deck away.
                  </h1>
                  <p className="mt-4 max-w-lg text-base text-muted-foreground">
                    Fast, private browser tools for your everyday workflow.
                  </p>
                </div>
                <DashboardSearchInput className="md:mb-0" />
              </div>
            </header>

            <DashboardTools />
          </DashboardSearchProvider>

        </div>
      </main>
  );
}
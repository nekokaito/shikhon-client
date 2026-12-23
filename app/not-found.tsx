import { ButtonLink } from "@/components/ui/button-link";
import BackButton from "@/components/shared/BackButton";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh flex-1 place-items-center bg-muted px-5 py-12">
      <section
        aria-labelledby="not-found-title"
        className="w-full max-w-lg rounded-3xl border bg-background px-6 py-10 text-center shadow-sm sm:p-14"
      >
        <p className="font-heading text-7xl leading-none font-bold text-primary underline decoration-accent decoration-4 underline-offset-8 sm:text-8xl">
          404
        </p>
        <h1
          id="not-found-title"
          className="mt-8 font-heading text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted-foreground">
          The page you were looking for may have moved or been removed.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <BackButton />
          <ButtonLink
            href="/"
            variant="outline"
            className="h-11 rounded-full px-5"
          >
            Go to homepage
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}

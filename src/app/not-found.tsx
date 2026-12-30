import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell relative flex min-h-dvh flex-col justify-end overflow-hidden pb-16">
      <div className="hero-disc absolute -right-24 top-[12vh] -z-10 size-[min(80vw,36rem)] rounded-full bg-disc" aria-hidden />
      <h1 className="display text-[clamp(6rem,24vw,20rem)]">404</h1>
      <p className="mt-6 max-w-md text-lg text-muted-foreground">
        There is nothing at this address. The rest of the site is still where you left it.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 w-fit items-center rounded-full bg-foreground px-7 font-medium text-background"
      >
        Go to the homepage
      </Link>
    </main>
  );
}

import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

export default async function DemoHome({ params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  return (
    <>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Acme Notes</h1>
      <p className="mt-4 text-lg text-muted">Notes for your team. This is a demo app the Publishub sign-up test runs against.</p>
      <Link href={`/demo/${variant}/signup`} className={buttonClasses("primary", "lg", "mt-8")}>
        Sign up
      </Link>
    </>
  );
}

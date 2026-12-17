import type { Metadata } from "next";
import { FixSuccess } from "@/components/fix/FixSuccess";

export const metadata: Metadata = {
  title: "Payment received",
  robots: { index: false, follow: false },
};

export default async function FixEnSuccess({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  return <FixSuccess locale="en" sessionId={session_id} />;
}

import type { Metadata } from "next";
import { FixSuccess } from "@/components/fix/FixSuccess";

export const metadata: Metadata = {
  title: "Pagamento recebido",
  robots: { index: false, follow: false },
};

export default async function FixPtSuccess({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  return <FixSuccess locale="pt" sessionId={session_id} />;
}

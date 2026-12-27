import type { Metadata } from "next";
import AdminOrders from "@/components/AdminOrders";

export const metadata: Metadata = {
  title: "Orders · Admin · Story with Pratibha",
  robots: { index: false, follow: false },
};

/** Private order dashboard for Papan and Pratibha. Data comes only from the signed-in API. */
export default function AdminPage() {
  return <AdminOrders />;
}

import { redirect } from "next/navigation";
import { getClienteActual } from "@/lib/session";

export default async function Home() {
  const cliente = await getClienteActual();
  redirect(cliente ? "/catalogo" : "/login");
}

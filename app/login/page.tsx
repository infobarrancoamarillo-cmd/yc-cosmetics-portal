import { redirect } from "next/navigation";
import { getClienteActual } from "@/lib/session";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  const cliente = await getClienteActual();
  if (cliente) redirect("/catalogo");

  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      {/* Panel visual */}
      <div className="hidden lg:flex flex-col justify-between bg-crema-alt p-14 border-r border-linea">
        <p className="font-serif text-2xl tracking-tight">YC Cosmetics</p>
        <div className="max-w-md">
          <p className="font-serif text-4xl leading-[1.15] text-tinta">
            El cuidado profesional del cabello, ahora a un solo gesto de
            distancia.
          </p>
          <p className="mt-6 text-sm leading-relaxed text-apagado">
            Portal de pedidos para salones aliados. Consulta el catálogo de
            L&apos;Oréal Professionnel y reordena tus productos habituales con la
            calma de siempre.
          </p>
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-apagado">
          Distribución profesional · Venezuela
        </p>
      </div>

      {/* Formulario */}
      <div className="flex items-center justify-center p-8 sm:p-14">
        <div className="w-full max-w-sm">
          <p className="lg:hidden font-serif text-2xl mb-10">YC Cosmetics</p>
          <h1 className="font-serif text-3xl">Acceso para salones</h1>
          <p className="mt-2 text-sm text-apagado">
            Introduce las credenciales que te entregó tu asesor.
          </p>

          <LoginForm />

          <p className="mt-10 text-xs text-apagado leading-relaxed">
            Demostración: código{" "}
            <span className="text-tinta font-medium">JOEL01</span> · contraseña{" "}
            <span className="text-tinta font-medium">1234</span>
          </p>
        </div>
      </div>
    </main>
  );
}

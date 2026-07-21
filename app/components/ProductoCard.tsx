import Image from "next/image";
import BotonAgregar from "./BotonAgregar";
import { precio } from "@/lib/format";

type Producto = {
  id: number;
  nombre: string;
  categoria: string;
  precioBase: number;
  fotoUrl: string;
};

export default function ProductoCard({ producto }: { producto: Producto }) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-superficie">
        <Image
          src={producto.fotoUrl}
          alt={producto.nombre}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="pt-5 flex flex-col grow">
        <p className="text-[0.7rem] uppercase tracking-[0.16em] text-apagado">
          {producto.categoria}
        </p>
        <h3 className="mt-1.5 font-serif text-xl leading-snug text-tinta">
          {producto.nombre}
        </h3>
        <p className="mt-2 text-sm text-tinta-suave">
          {precio(producto.precioBase)}
        </p>

        <div className="mt-auto pt-5">
          <BotonAgregar productoId={producto.id} />
        </div>
      </div>
    </article>
  );
}

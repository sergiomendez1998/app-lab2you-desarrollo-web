import { LayoutSale } from "../../containers/LayoutSale";
import { IMAGE_PREFIX } from "../../config/constants";
import { Link } from "react-router-dom";
import { useSale } from "../../hooks/useSale";
import { FaShoppingCart } from "react-icons/fa";

const ContactPage = () => {
  const { open, setOpen } = useSale();

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    console.log("Formulario de contacto (dummy):", data);
    alert("Gracias por contactarnos. (Demo)");
    e.currentTarget.reset();
  };

  return (
    <LayoutSale>
      <header className="sticky top-0 z-50 flex w-full items-center justify-between border-b border-slate-200 bg-white/70 p-4 text-slate-800 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <article className="flex flex-row items-center">
          <img
            src={`${IMAGE_PREFIX}img/logo.jpg`}
            alt=""
            className="h-10 w-10 rounded-full ring-1 ring-sky-300/50 object-cover"
          />
          <span className="ms-3 text-2xl font-extrabold tracking-wide">Lab2You</span>
        </article>
        <article className="flex flex-row items-center">
          <span className="hidden md:flex md:gap-4">
            <Link to="/login" className="font-semibold text-slate-700 hover:text-slate-900">
              Iniciar sesión
            </Link>
            <Link to="/register" className="font-semibold text-slate-700 hover:text-slate-900">
              Registrarse
            </Link>
            <Link to="/contact" className="font-semibold text-slate-700 hover:text-slate-900">
              Contacto
            </Link>
          </span>
          <span
            className="me-4 flex cursor-pointer items-center font-bold"
            onClick={() => setOpen(!open)}
          >
            <span className="ms-4 hidden md:block text-slate-700">Ver Carrito</span>
            <FaShoppingCart size={23} />
          </span>
        </article>
      </header>

      <main className="bg-white">
        <section className="mx-auto max-w-5xl px-4 py-8">
          <h1 className="text-center text-3xl font-bold">
            Contáctanos <span className="text-sky-600">Lab2You</span>
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-center text-slate-600">
            Cuéntanos más sobre ti y tu consulta
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2"
          >
            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Nombre</label>
              <input
                name="nombre"
                placeholder="Tu nombre"
                className="w-full rounded border px-3 py-2 placeholder-gray-500"
                required
              />
            </div>
            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Apellidos</label>
              <input
                name="apellidos"
                placeholder="Tus apellidos"
                className="w-full rounded border px-3 py-2 placeholder-gray-500"
                required
              />
            </div>

            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Correo</label>
              <input
                name="email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                className="w-full rounded border px-3 py-2 placeholder-gray-500"
                required
              />
            </div>
            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Teléfono</label>
              <input
                name="telefono"
                type="tel"
                placeholder="+502 0000-0000"
                className="w-full rounded border px-3 py-2 placeholder-gray-500"
              />
            </div>

            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Empresa (opcional)</label>
              <input
                name="empresa"
                placeholder="Nombre de tu empresa"
                className="w-full rounded border px-3 py-2 placeholder-gray-500"
              />
            </div>
            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Asunto</label>
              <input
                name="asunto"
                placeholder="Motivo de la consulta"
                className="w-full rounded border px-3 py-2 placeholder-gray-500"
                required
              />
            </div>

            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Tipo de consulta</label>
              <select
                name="tipo"
                className="w-full rounded border px-3 py-2"
                defaultValue="informacion"
              >
                <option value="informacion">Información</option>
                <option value="cotizacion">Cotización</option>
                <option value="soporte">Soporte</option>
                <option value="reclamo">Reclamo</option>
                <option value="otros">Otros</option>
              </select>
            </div>
            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Preferencia de contacto</label>
              <select
                name="preferencia"
                className="w-full rounded border px-3 py-2"
                defaultValue="email"
              >
                <option value="email">Email</option>
                <option value="telefono">Teléfono</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>

            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Mejor horario de contacto</label>
              <select
                name="horario"
                className="w-full rounded border px-3 py-2"
                defaultValue="manana"
              >
                <option value="manana">Mañana</option>
                <option value="tarde">Tarde</option>
                <option value="noche">Noche</option>
              </select>
            </div>
            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Ciudad/Departamento</label>
              <input
                name="ubicacion"
                placeholder="Guatemala, Sacatepéquez, etc."
                className="w-full rounded border px-3 py-2 placeholder-gray-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-semibold text-slate-700">Mensaje</label>
              <textarea
                name="mensaje"
                rows={5}
                placeholder="Describe tu consulta con detalle..."
                className="w-full rounded border px-3 py-2 placeholder-gray-500"
                required
              />
            </div>

            <div className="md:col-span-2 flex items-center gap-2">
              <input id="terms" name="aceptaTerminos" type="checkbox" className="h-4 w-4" />
              <label htmlFor="terms" className="text-sm text-slate-700">
                Acepto el uso de mis datos de contacto para que me contacten.
              </label>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full rounded bg-sky-600 py-2 text-white hover:bg-sky-500"
              >
                Enviar
              </button>
            </div>
          </form>
        </section>
      </main>
    </LayoutSale>
  );
};

export default ContactPage;

import { array, bool, string } from "prop-types";
import { useMemo, useState } from "react";
import { LoadingComponent } from "../loading/LoadingComponent";
import { useSale } from "../../hooks/useSale";
import { FaShoppingCart } from "react-icons/fa";

export const ExamList = ({ name, loading, exams = [] }) => {
  const { addProduct } = useSale();
  const [query, setQuery] = useState("");

  const filteredExams = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return exams;
    return exams.filter((item) => {
      const fields = [item.name, item.description].filter(Boolean);
      return fields.some((f) => f.toLowerCase().includes(q));
    });
  }, [query, exams]);

  if (loading) {
    return (
      <div className="m-10">
        <h3 className="my-2 ms-10 text-3xl font-bold">{name}</h3>
        <LoadingComponent />
      </div>
    );
  }

  return (
    <section className="mx-6 my-10">
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h3 className="text-2xl font-bold text-slate-800">
          {name}
        </h3>

        <div className="flex w-full items-center gap-2 md:w-96">
          <input
            type="text"
            placeholder="Buscar examen por nombre o descripción..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-800 placeholder-slate-400 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </div>
      </div>

      <div className="mb-2 text-sm text-slate-600">
        Mostrando {filteredExams.length} de {exams.length} exámenes
      </div>

      {filteredExams.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">
          No se encontraron exámenes para tu búsqueda.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredExams.map((item) => (
              <article
              key={item.id}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:shadow-lg hover:border-sky-300/60"
            >
              <div className="flex items-start justify-between">
                <h4 className="text-lg font-semibold text-slate-800">{item.name}</h4>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-bold text-sky-700">
                  Q{Number(item.price).toFixed(2)}
                </span>
              </div>
              {item.description && (
                <p className="mt-2 text-sm text-slate-600">
                  {item.description}
                </p>
              )}

              <div className="mt-4 flex items-center justify-end">
                <button
                  onClick={() => addProduct(item)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600/90 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-300 hover:scale-[1.02]"
                  aria-label={`Agregar ${item.name} al carrito`}
                >
                  <FaShoppingCart />
                  Agregar al carrito
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

ExamList.propTypes = {
  loading: bool,
  exams: array,
  name: string,
};

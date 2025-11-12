import { useQuery } from "@tanstack/react-query";
import { CATALOGS, IMAGE_PREFIX } from "../../config/constants";
import { getAllCatalogs } from "../../services/catalogService";
import { ExamList } from "../../components/cards/ExamList";
import { Grid } from "../../components/grid/Grid";
import { FaShoppingCart } from "react-icons/fa";
import { LayoutSale } from "../../containers/LayoutSale";
import { useSale } from "../../hooks/useSale";
import { FooterForHomePage } from "./FooterForHomePage.jsx";
import { Link } from "react-router-dom";
import { Button } from "flowbite-react";
import NotFound from "../error/NotFound";

const HomePage = () => {
    const { open, setOpen } = useSale();
    const { data, isLoading, error } = useQuery({
        queryFn: () => getAllCatalogs(CATALOGS.testType),
        queryKey: ["catalog", CATALOGS.testType],
    });

    if (error) {
        return <NotFound Message={error.message} Number={error.statusCode} />;
    }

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
                <article className="flex flex-row items-center relative">
                    <span className="hidden md:flex md:gap-4">
                        <Link to="/login" className="font-semibold text-slate-700 hover:text-slate-900">
                            Iniciar sesión
                        </Link>
                        <Link to="/register" className="font-semibold text-slate-700 hover:text-slate-900">
                            Registrarse
                        </Link>
                    </span>
                    <Link to="/contact" className="ms-4 font-semibold text-slate-700 hover:text-slate-900">
                        Contacto
                    </Link>
                    <span
                        className="me-4 flex cursor-pointer items-center font-bold"
                        onClick={() => setOpen(!open)}
                    >
                        <span className="ms-4 hidden md:block text-slate-700">Ver Carrito</span>
                        <FaShoppingCart size={23} />
                    </span>
                </article>
            </header>
            <main>
                <section
                    className="relative flex h-[75vh] w-full flex-col items-center justify-center bg-[url('/clinica_medica.webp')] bg-cover bg-center bg-no-repeat"
                    style={{ backgroundAttachment: "fixed" }}
                >
                    <div className="absolute inset-0 bg-slate-900/60"></div>
                    <div className="relative z-10 mx-4 rounded-2xl bg-black/35 backdrop-blur-md px-10 py-8 ring-1 ring-white/30 shadow-2xl">
                        <h1
                            className="text-center text-4xl md:text-6xl font-extrabold tracking-tight text-white"
                            style={{ textShadow: "0 4px 12px rgba(0,0,0,0.7), 0 0 10px rgba(255,255,255,0.35)" }}
                        >
                            Elegancia en diagnóstico clínico
                        </h1>
                        <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-sky-400 to-cyan-400"></div>
                        <p
                            className="mt-4 mx-auto max-w-2xl text-center text-white"
                            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.6), 0 0 6px rgba(255,255,255,0.25)" }}
                        >
                            Bienvenid@ a Lab2You. Selecciona tus exámenes con un diseño moderno, claro y sin distracciones.
                        </p>
                    </div>
                    <div className="relative z-10 mt-8 flex w-1/2 flex-wrap justify-around gap-4 md:hidden">
                        <Button>
                            <Link to="/login" className="font-bold">
                                Iniciar sesión
                            </Link>
                        </Button>
                        <Button>
                            <Link to="/register" className="font-bold">
                                Registrarse
                            </Link>
                        </Button>
                    </div>
                </section>
                <section className="py-8">
                    <h2 className="text-center text-3xl font-bold">
                        Nuestros <span className="text-sky-600">Servicios</span>
                    </h2>
                    <article className="flex justify-center">
                        <p className="w-3/4 text-center">
                            Esta clínica ofrece servicios de salud general y especializada,
                            que incluye medicina general y especialidades como ginecología,
                            traumatología, cirugía, pediatría, medicina interna, psicología,
                            medicina estética, además de laboratorios y medicamentos, así
                            como, diagnóstico por imágenes.
                        </p>
                    </article>
                    <div className="max-w-7xl mx-auto px-4">
                        <Grid sm={2} md={3} className="gap-8 py-8">
                            {data?.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
                                >
                                    <h4 className="text-xl font-semibold text-slate-800">{item.name}</h4>
                                    <p className="mt-2 text-slate-600">{item.description}</p>
                                </div>
                            ))}
                        </Grid>
                    </div>
                    <div>
                        <h3 className="text-center text-xl font-semibold text-slate-700">
                            Selecciona tus exámenes y agrégalos al carrito
                        </h3>
                        {data?.map((item, idx) => (
                            <ExamList
                                key={idx}
                                name={item.name}
                                exams={item.items}
                                loading={isLoading}
                            />
                        ))}
                    </div>
                </section>
            </main>
            <FooterForHomePage exams={data?.map((x) => x.name) ?? []} />
        </LayoutSale>
    );
};

export default HomePage;

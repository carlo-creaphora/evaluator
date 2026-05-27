import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight } from "lucide-react";
import "./styles.css";

function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">Evaluator</p>
        <h1>Un espacio limpio para construir el proximo producto.</h1>
        <p className="summary">
          Proyecto independiente, repo propio y despliegue separado. Listo para
          definir la primera version sin arrastrar decisiones de otro sistema.
        </p>
        <button className="primary-button" type="button">
          Empezar
          <ArrowRight aria-hidden="true" size={18} />
        </button>
      </section>
    </main>
  );
}

const root = document.getElementById("root");

if (!root) {
  throw new Error("No se encontro el nodo root");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);


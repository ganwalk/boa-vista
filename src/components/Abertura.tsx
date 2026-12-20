"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Logo } from "./Logo";

// Abertura em tela cheia: perspectivas do projeto que mostram o Pátio como lugar de passeio
// e de estar, em transição lenta. São imagens ilustrativas da apresentação de agosto de 2026.

const IMAGENS = [
  { src: "/projeto/abertura-1.jpg", w: 1723, h: 913, alt: "Pessoas passeando pela calçada arborizada diante da entrada do Pátio Boa Vista." },
  { src: "/projeto/abertura-2.jpg", w: 1690, h: 931, alt: "Acesso lateral com jardim tropical iluminado ao entardecer." },
  { src: "/projeto/abertura-3.jpg", w: 1700, h: 925, alt: "Varanda com mesas diante da entrada principal, sob a marquise de ferro." },
  { src: "/projeto/abertura-4.jpg", w: 1659, h: 948, alt: "Varanda com piso de ladrilho e vista para a mata ao pôr do sol." },
];
const TEMPO = 6500;

export function Abertura() {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduz || pausado) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setAtual((a) => (a + 1) % IMAGENS.length);
    }, TEMPO);
    return () => clearInterval(t);
  }, [pausado]);

  return (
    <section className="abertura" aria-label={site.nome}>
      <div className="abertura-fotos">
        {IMAGENS.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={i === atual ? img.alt : ""}
            aria-hidden={i !== atual}
            width={img.w}
            height={img.h}
            sizes="100vw"
            priority={i === 0}
            className="abertura-foto"
            data-ativa={i === atual}
          />
        ))}
        <div className="abertura-veu" />
      </div>

      <div className="abertura-conteudo">
        <h1 className="sr-only">{site.nome}</h1>
        <div className="abertura-logo">
          <Logo titulo={false} />
        </div>
        <p className="abertura-frase">O luxo de viver sem pressa.</p>
        <p className="abertura-breve">Em breve</p>
      </div>

      <div className="abertura-rodape">
        <p className="abertura-nota">Imagens ilustrativas</p>
        <div className="abertura-controles">
          {IMAGENS.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className="abertura-ponto"
              aria-label={`Imagem ${i + 1} de ${IMAGENS.length}`}
              aria-current={i === atual}
              onClick={() => {
                setAtual(i);
                setPausado(true);
              }}
            >
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

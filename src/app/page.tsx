import Image from "next/image";

const pillars = [
  {
    label: "Entrada unificada",
    text: "Exames, contexto clínico e protocolos entram no mesmo fluxo, sem planilhas paralelas.",
  },
  {
    label: "Laudo estruturado",
    text: "A IA organiza achados, impressão e recomendações em um formato revisável.",
  },
  {
    label: "Governança rastreável",
    text: "Cada ajuste, aprovação e regra institucional fica visível para auditoria.",
  },
];

const checkpoints = [
  "Cobertura do protocolo institucional",
  "Consistência entre achados e impressão",
  "Trilha de revisão por versão",
  "Entrega para PACS, RIS ou API",
];

const flow = [
  "Ingestão",
  "Inferência",
  "Estruturação",
  "Revisão",
  "Entrega",
  "Monitoramento",
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#156047]";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f2ec] text-[#151815]">
      <section className="relative border-b border-[#151815]/10 bg-[#ece7dc]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(21,96,71,0.22),transparent_36%),linear-gradient(115deg,rgba(255,255,255,0.86),rgba(255,255,255,0.12))]" />
        <div className="relative mx-auto flex min-h-[100dvh] max-w-[1440px] flex-col px-5 py-5 sm:px-8 lg:px-10">
          <nav className="flex h-16 items-center justify-between border-b border-[#151815]/10">
            <a
              href="#"
              className={`text-xl font-semibold tracking-[-0.02em] ${focusRing}`}
            >
              Laudos.AI
            </a>
            <div className="hidden items-center gap-7 text-sm font-medium text-[#151815]/68 md:flex">
              <a
                href="#produto"
                className={`transition hover:text-[#151815] ${focusRing}`}
              >
                Produto
              </a>
              <a
                href="#governanca"
                className={`transition hover:text-[#151815] ${focusRing}`}
              >
                Governança
              </a>
              <a
                href="#fluxo"
                className={`transition hover:text-[#151815] ${focusRing}`}
              >
                Fluxo
              </a>
            </div>
            <a
              href="mailto:contato@laudos.ai"
              className={`rounded-full border border-[#151815]/20 px-4 py-2 text-sm font-semibold transition hover:border-[#156047] hover:bg-[#156047] hover:text-white active:translate-y-px ${focusRing}`}
            >
              Conversar
            </a>
          </nav>
          <div className="grid grid-cols-3 border-b border-[#151815]/10 py-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-[#151815]/64 md:hidden">
            <a href="#produto" className={`py-2 ${focusRing}`}>
              Produto
            </a>
            <a href="#governanca" className={`py-2 ${focusRing}`}>
              Governança
            </a>
            <a href="#fluxo" className={`py-2 ${focusRing}`}>
              Fluxo
            </a>
          </div>

          <div className="grid flex-1 items-center gap-9 py-9 lg:grid-cols-[0.83fr_1.17fr] lg:gap-10 lg:py-10">
            <div className="max-w-2xl">
              <p className="mb-5 w-fit rounded-full border border-[#156047]/22 bg-white/54 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#156047]">
                IA clínica para laudos
              </p>
              <h1 className="max-w-[760px] text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#111411] sm:text-6xl lg:text-7xl">
                Laudos que já nascem estruturados.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#343a34]/78">
                A Laudos.AI transforma exames em relatórios revisáveis, rastreáveis e prontos para operação institucional.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#produto"
                  className={`rounded-full bg-[#156047] px-6 py-3 text-center text-sm font-bold text-white shadow-[0_20px_55px_rgba(21,96,71,0.28)] transition hover:bg-[#104d3a] active:translate-y-px ${focusRing}`}
                >
                  Ver produto
                </a>
                <a
                  href="#governanca"
                  className={`rounded-full border border-[#151815]/18 bg-white/62 px-6 py-3 text-center text-sm font-bold text-[#151815] transition hover:border-[#156047]/40 hover:text-[#156047] active:translate-y-px ${focusRing}`}
                >
                  Ver governança
                </a>
              </div>
            </div>

            <div className="relative lg:-mr-24">
              <div className="absolute -left-5 top-8 hidden h-24 w-24 border-l border-t border-[#156047]/45 lg:block" />
              <Image
                src="/images/laudos-hero.webp"
                alt="Produto Laudos.AI mostrando laudo estruturado, exames anonimizados e revisão por IA"
                width={1792}
                height={1024}
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="aspect-[16/10] w-full rounded-[28px] border border-white/60 object-cover shadow-[0_34px_100px_rgba(20,24,20,0.28)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="produto" className="bg-[#f5f2ec] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.74fr_1.26fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#156047]">
              Produto
            </p>
            <h2 className="mt-4 max-w-md text-4xl font-semibold leading-none tracking-[-0.045em] sm:text-5xl">
              Menos tela solta. Mais laudo pronto.
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[24px] border border-[#151815]/10 bg-[#151815]/10 md:grid-cols-3">
            {pillars.map((item) => (
              <article key={item.label} className="bg-[#fbfaf7] p-7">
                <h3 className="text-xl font-semibold tracking-[-0.025em]">
                  {item.label}
                </h3>
                <p className="mt-4 text-base leading-7 text-[#343a34]/72">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="governanca" className="bg-[#151815] px-5 py-20 text-[#f6f2ea] sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <Image
            src="/images/laudos-governanca.webp"
            alt="Governança de laudos com auditoria, versões e checklist de qualidade"
            width={1400}
            height={1050}
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="aspect-[4/3] w-full rounded-[28px] border border-white/10 object-cover shadow-[0_28px_90px_rgba(0,0,0,0.38)]"
          />
          <div className="lg:pl-8">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#6ee2a8]">
              Governança
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-none tracking-[-0.045em] sm:text-5xl">
              O laudo deixa rastro.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-[#f6f2ea]/70">
              Qualidade não pode depender de memória operacional. A plataforma mostra regra, versão, revisão e pendência.
            </p>
            <div className="mt-8 grid gap-3">
              {checkpoints.map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.045] px-5 py-3 text-sm font-semibold text-[#f6f2ea]/88"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="fluxo" className="bg-[#ebe5d8] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#156047]">
                Fluxo institucional
              </p>
              <h2 className="mt-4 max-w-xl text-4xl font-semibold leading-none tracking-[-0.045em] sm:text-5xl">
                Da imagem ao resultado, sem perder controle.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-[#343a34]/76 lg:justify-self-end">
              A Laudos.AI organiza a esteira completa: entrada do exame, inferência, estruturação, revisão e entrega integrada.
            </p>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="grid content-between gap-3">
              {flow.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between border-t border-[#151815]/12 py-4"
                >
                  <span className="font-semibold">{item}</span>
                  <span className="font-mono text-sm text-[#156047]">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
            <Image
              src="/images/laudos-fluxo.webp"
              alt="Fluxo Laudos.AI de ingestão, inferência, laudo estruturado, revisão e monitoramento"
              width={1500}
              height={1000}
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="aspect-[3/2] w-full rounded-[28px] border border-[#151815]/10 object-cover shadow-[0_30px_90px_rgba(20,24,20,0.22)]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2ec] px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-8 border-t border-[#151815]/12 pt-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#156047]">
              Próxima conversa
            </p>
            <h2 className="mt-3 max-w-2xl text-4xl font-semibold leading-none tracking-[-0.045em]">
              Leve a IA para dentro do laudo, não para fora da operação.
            </h2>
          </div>
          <a
            href="mailto:contato@laudos.ai"
            className={`w-full rounded-full bg-[#151815] px-7 py-4 text-center text-sm font-bold text-white transition hover:bg-[#156047] active:translate-y-px sm:w-auto ${focusRing}`}
          >
            Falar com a Laudos.AI
          </a>
        </div>
      </section>
    </main>
  );
}

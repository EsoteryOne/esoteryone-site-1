import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Apometrus Revelium | EsoteryOne",
  description:
    "Conheça o Apometrus Revelium, tecnologia da EsoteryOne desenvolvida para profissionais da Apometria, com mapeamento guiado, registro da frequência dominante e relatórios personalizados em PDF.",
};

const googlePlayUrl = "https://play.google.com/store/apps/details?id=com.esoteryone.apometrusrevelium";

const beneficios = [
  {
    titulo: "Mapeamento apométrico guiado",
    descricao:
      "Explore as diferentes categorias do atendimento por meio de uma interface interativa que permite registrar os elementos selecionados durante a investigação apométrica.",
  },
  {
    titulo: "Identificação de seres e entidades",
    descricao:
      "Acesse categorias de seres e entidades da metodologia apométrica, com recursos visuais para registrar as identificações realizadas pelo terapeuta.",
  },
  {
    titulo: "Mapeamento detalhado de magias",
    descricao:
      "Registre as intenções identificadas, os tipos de magia e as formas de execução. O modo detalhado permite relacionar cada intenção às formas correspondentes.",
  },
  {
    titulo: "Registro da frequência dominante",
    descricao:
      "Registre a frequência dominante selecionada durante a leitura, utilizando o relógio interativo do sistema para complementar o mapeamento do consulente.",
  },
  {
    titulo: "Relatórios personalizados em PDF",
    descricao:
      "Reúna os registros do atendimento, as explicações dos itens selecionados e suas observações em um relatório profissional para compartilhar com o consulente.",
  },
  {
    titulo: "Mobilidade e personalização",
    descricao:
      "Conduza seus atendimentos pelo celular ou tablet Android e configure recursos da interface de acordo com sua forma de trabalhar.",
  },
];

const etapas = [
  {
    numero: "01",
    titulo: "Preparação do atendimento",
    descricao:
      "Registre os dados do consulente e selecione a data do atendimento para iniciar a sessão.",
  },
  {
    numero: "02",
    titulo: "Investigação e mapeamento",
    descricao:
      "Percorra as categorias disponíveis, registrando seres, entidades, magias e demais elementos conforme as identificações realizadas pelo terapeuta em sua prática apométrica.",
  },
  {
    numero: "03",
    titulo: "Registro da frequência dominante",
    descricao:
      "Selecione a frequência dominante do consulente no relógio interativo e registre essa informação como parte do mapeamento.",
  },
  {
    numero: "04",
    titulo: "Emissão do relatório",
    descricao:
      "Revise os registros, acrescente suas observações e exporte um relatório personalizado em PDF para entregar ao consulente.",
  },
];

export default function ApometrusReveliumPage() {
  return (
    <main className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_22%),linear-gradient(180deg,#06111f_0%,#071827_30%,#0a2233_100%)] text-cyan-50">
      <section className="relative mx-auto flex min-h-[92vh] w-full max-w-7xl items-center px-6 py-24 md:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_55%)]" />

        <div className="relative z-10 grid w-full items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200 backdrop-blur-xl">
              Tecnologia desenvolvida para profissionais da Apometria
            </div>

            <h1 className="text-4xl font-semibold leading-tight text-cyan-50 md:text-6xl">
              Apometrus Revelium
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-cyan-50/75 md:text-xl">
              Eleve o nível dos seus atendimentos apométricos com uma tecnologia
              desenvolvida para integrar investigação, mapeamento, registros
              personalizados e documentação profissional em uma única experiência.
            </p>

            <p className="mt-6 max-w-2xl text-base leading-7 text-cyan-300/80 md:text-lg">
              Explore os recursos do Apometrus Revelium e conduza sua prática
              com mais detalhamento, personalização e presença profissional.
              Disponível para celulares e tablets Android pelo Google Play.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-cyan-300 px-6 py-4 text-base font-semibold text-[#031018] transition hover:scale-[1.02]"
              >
                Encontrar no Google Play
              </a>

              <Link
                href="/tecnologias"
                className="inline-flex items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-400/10 px-6 py-4 text-base font-semibold text-cyan-50 backdrop-blur-xl transition hover:bg-cyan-400/15"
              >
                Voltar para Tecnologias
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2.4rem] border border-cyan-300/18 bg-cyan-400/10 p-3 shadow-2xl backdrop-blur-2xl">
              <Image
                src="/imagens/apometrus-revelium-1.webp"
                alt="Interface do Apometrus Revelium"
                width={1672}
                height={941}
                priority
                className="h-[320px] w-full rounded-[1.8rem] object-cover md:h-[500px]"
              />

              <div className="absolute inset-3 rounded-[1.8rem] pointer-events-none bg-gradient-to-t from-[#031018]/20 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 md:px-10 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-8 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2.2rem] border border-cyan-300/18 bg-cyan-400/10 p-3 shadow-2xl backdrop-blur-2xl">
              <Image
                src="/imagens/apometrus-revelium-2.webp"
                alt="Mapeamento apométrico no Apometrus Revelium"
                width={1086}
                height={1448}
                className="h-[520px] w-full rounded-[1.7rem] object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">
              Benefícios
            </p>

            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
              Mais profundidade e precisão nos registros do atendimento
            </h2>

            <p className="mt-5 text-lg leading-8 text-cyan-50/72">
              O Apometrus Revelium reúne recursos para as diferentes etapas da
              prática apométrica, desde a investigação de categorias e o registro
              das identificações, incluindo a seleção da frequência dominante
              e a emissão do relatório final.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {beneficios.map((item) => (
            <div
              key={item.titulo}
              className="rounded-[2rem] border border-cyan-300/18 bg-cyan-400/10 p-6 backdrop-blur-2xl"
            >
              <h3 className="text-xl font-semibold text-cyan-50">
                {item.titulo}
              </h3>
              <p className="mt-4 leading-7 text-cyan-50/72">
                {item.descricao}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">
              Funcionamento
            </p>

            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
              Como o Apometrus Revelium entra no seu atendimento
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-8 text-cyan-50/72">
              Uma experiência guiada para profissionais da Apometria, com
              interfaces dedicadas a cada etapa e liberdade para conduzir o
              atendimento segundo sua própria metodologia.
            </p>
          </div>

          <div className="grid gap-5">
            {etapas.map((item) => (
              <div
                key={item.numero}
                className="flex gap-4 rounded-[2rem] border border-cyan-300/18 bg-cyan-400/10 p-6 backdrop-blur-2xl"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-[#071827] text-lg font-semibold text-cyan-200">
                  {item.numero}
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-cyan-50">
                    {item.titulo}
                  </h3>

                  <p className="mt-3 leading-7 text-cyan-50/72">
                    {item.descricao}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-24 md:px-10">
        <div className="grid overflow-hidden rounded-[2.2rem] border border-cyan-300/18 bg-cyan-400/10 backdrop-blur-2xl lg:grid-cols-[1fr_0.9fr]">
          <div className="p-8 md:p-12">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">
              Posicionamento
            </p>

            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
              Valorize sua prática com relatórios profissionais
            </h2>

            <p className="mt-5 text-lg leading-8 text-cyan-50/75">
              Apresente seus atendimentos com uma identidade profissional,
              mapeamentos guiados e relatórios personalizados em PDF. Conheça o
              Apometrus Revelium, disponível no Google Play com assinaturas
              gerenciadas pela própria loja.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-cyan-300 px-6 py-4 text-base font-semibold text-[#031018] transition hover:scale-[1.02]"
              >
                Encontrar no Google Play
              </a>

              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-2xl border border-cyan-300/25 bg-transparent px-6 py-4 text-base font-semibold text-cyan-50 transition hover:bg-cyan-400/10"
              >
                Ir para a página inicial
              </Link>
            </div>
            <Link href="/tecnologias/apometrus-revelium/politica-de-privacidade" className="mt-6 inline-block text-sm text-cyan-300/80 underline underline-offset-4 hover:text-cyan-100">
              Política de privacidade
            </Link>
          </div>

          <div className="relative min-h-[360px]">
            <Image
              src="/imagens/apometrus-revelium-4.webp"
              alt="Mapeamento, frequência dominante e relatórios do Apometrus Revelium"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />

            <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#071827]/25 via-transparent to-transparent lg:bg-gradient-to-l" />
          </div>
        </div>
      </section>
    </main>
  );
}
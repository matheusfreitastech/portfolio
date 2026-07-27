import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

type HeroProps = {
  title: string;
  subtitle: string;
};

const HeroStyles = {
  greeting: "mt-4 text-lg font-medium max-w-4xl",
  container: "flex flex-col gap-8 p-12 lg:w-1/2",
  title: "mt-4 text-5xl font-bold max-w-4xl",
  subtitle: "font-semibold tracking-normal mt-6 text-xl text-purple-600 drop-shadow-[0_0_6px_currentColor]",
  description: "mt-4 text-lg font-normal",
};

function Hero({ title, subtitle, }: HeroProps) {
  return (
    <>
      <section className="flex">
        <div className={HeroStyles.container}>
          <span className="text-zinc-400">
            Software Engineer • R&D
          </span>

          <div className="flex
          flex-col
          mb-2">

            <h2 className={HeroStyles.greeting}>
              Olá, eu sou
            </h2>

            <h1 className={HeroStyles.title}>
              {title}
            </h1>

            <p className={HeroStyles.subtitle}>
              {subtitle}
            </p>


            <h2 className="mt-4 text-lg font-normal">
              Transformo ideas em soluções tecnológicas através de software, eletrônica e pesquisa aplicada.
              Do laboratório ao produto, da teoria à prática.
            </h2>

          </div>

          <HeroButtons />

          <HeroStats />

        </div>
        <div className={HeroStyles.container}>
          <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
            teste
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
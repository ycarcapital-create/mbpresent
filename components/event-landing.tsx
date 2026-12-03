import Image from "next/image";
import { HeroVideo } from "@/components/hero-video";
import { RegisterForm } from "@/components/register-form";
import { SiteHeader } from "@/components/site-header";

const platformUrl = "https://app.mbstart.com/register?promo=NGES8T9U";

const topics = [
  {
    index: "01",
    title: "Как монетизировать свои умения в ИИ",
    text: "Где в навыке появляется услуга, продукт или роль в компании. Разберём, за что уже платят, и как упаковать это без абстрактного «буду экспертом по нейросетям».",
  },
  {
    index: "02",
    title: "Какие инструменты использовать",
    text: "ChatGPT, Midjourney, Nano Banana и соседние программы METABOX — не списком ради списка, а по задаче: текст, визуал, блог, фото, рабочая рутина.",
  },
  {
    index: "03",
    title: "Как и с чего начинать новичку",
    text: "Первый результат без месяца теории. Какую одну задачу взять, чем её закрыть и как не утонуть в двадцати сервисах сразу.",
  },
];

const program = [
  "Знакомство и рамка вечера",
  "Как монетизировать умения в ИИ",
  "Инструменты под конкретные задачи",
  "С чего начинать, если опыта ещё нет",
  "Презентация продуктов METABOX",
  "Вопросы и новогодние подарки",
];

const outcomes = [
  "Следующий шаг, как зарабатывать на своих навыках в ИИ в 2027 году",
  "Карта инструментов вместо хаотичного списка сервисов",
  "Понятная точка входа, если вы только открыли нейросети",
  "Презентация капсульных программ METABOX",
  "Новогодний подарок от организаторов",
];

const products = [
  {
    name: "ChatGPT",
    text: "От первого запроса до текста, визуала и продукта для бизнеса и соцсетей.",
    image: "/products/chatgpt.webp",
  },
  {
    name: "Midjourney",
    text: "Коммерческий визуал для соцсетей, ивентов и полиграфии.",
    image: "/products/midjourney.webp",
  },
  {
    name: "Nano Banana",
    text: "Логотипы, баннеры и презентации без классических редакторов.",
    image: "/products/nano-banana.webp",
  },
  {
    name: "Новый блогинг",
    text: "Ниша, стиль и система контента, а не отдельные удачные посты.",
    image: "/products/new-blog.webp",
  },
  {
    name: "AI-фотограф",
    text: "Кадры для блога, бизнеса и маркетплейса без студии и камеры.",
    image: "/products/photograph.webp",
  },
  {
    name: "Библиотеки промптов",
    text: "Готовые сцены для фотосессий: остаётся подставить свои детали.",
    image: "/products/prompts.webp",
  },
];

const questions = [
  {
    q: "Где и во сколько?",
    a: "19 декабря 2026 года, Минск. Площадку и время откроем в Telegram-канале только после успешной оплаты.",
  },
  {
    q: "Сколько стоит?",
    a: "25 BYN для первых 50 участников. Обычная цена — 175 BYN.",
  },
  {
    q: "Как оплатить?",
    a: "Заполните имя и телефон и нажмите «Оплатить 25 BYN» — сразу откроется страница PayPro. Telegram-канал с площадкой откроется только после успешной оплаты.",
  },
  {
    q: "Нужен ли опыт в нейросетях?",
    a: "Нет. Отдельный блок вечера — как и с чего начинать новичку. Если опыт уже есть, полезнее будет разбор монетизации и инструментов.",
  },
  {
    q: "Что будет с подарком?",
    a: "Участников ждут новогодние подарки от организаторов. Вручим их на бранче.",
  },
];

const marquee = [
  "ChatGPT",
  "Midjourney",
  "Nano Banana",
  "Новый блогинг",
  "AI-фотограф",
  "Промпты",
  "Claude",
];

export function EventLanding() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <section className="relative isolate min-h-[100svh]">
          <div className="absolute inset-0 overflow-hidden">
            <HeroVideo />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/50" />
          </div>
          <div className="relative mx-auto flex min-h-[100svh] max-w-6xl items-end px-3 pt-24 pb-8 sm:items-center sm:px-5 sm:py-28">
            <div className="hero-glass w-full max-w-2xl rounded-[28px] p-5 pb-6 sm:p-8 md:p-10">
              <p className="inline-flex rounded-full border border-black/10 bg-white/70 px-3 py-1.5 text-sm text-[#3d4450] sm:px-4 sm:py-2">
                19 декабря 2026 · Минск · бизнес-бранч
              </p>
              <h1 className="mt-4 text-[1.7rem] leading-[1.08] break-words text-[#0d1117] sm:mt-6 sm:text-5xl md:text-6xl">
                План, как зарабатывать на нейросетях в 2027 году
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-[#3d4450] sm:text-lg sm:leading-8">
                Презентация продуктов METABOX: как превратить умения в ИИ в доход, какими
                инструментами пользоваться и с чего начать, если опыта ещё нет.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <a
                  href="#register"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#0d1117] px-6 text-base font-medium text-white transition-opacity hover:opacity-90"
                >
                  Занять место
                </a>
                <a
                  href="#program"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 text-base font-medium text-[#0d1117] transition-colors hover:bg-white"
                >
                  Смотреть программу
                </a>
              </div>
              <p className="mt-4 max-w-md text-sm leading-6 text-[#3d4450]">
                Площадку и время откроем в Telegram-канале после успешной оплаты.
              </p>
            </div>
          </div>
        </section>

        <div className="border-y border-border py-4">
          <div className="overflow-hidden">
            <div className="marquee-track flex w-max gap-10 pr-10">
              {[...marquee, ...marquee].map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="font-heading text-sm tracking-wide text-muted-foreground uppercase"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <section id="topics" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="text-sm text-ice">Три темы вечера</p>
          <h2 className="mt-3 max-w-2xl text-3xl leading-tight text-foreground md:text-5xl">
            Не обзор нейросетей, а план, с которым можно выйти и начать
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {topics.map((topic) => (
              <article
                key={topic.index}
                className="flex flex-col rounded-[28px] border border-border bg-card p-6 shadow-[0_18px_50px_rgba(13,17,23,0.04)]"
              >
                <span className="font-heading text-4xl text-ice">{topic.index}</span>
                <h3 className="mt-6 text-2xl leading-tight text-foreground">{topic.title}</h3>
                <p className="mt-3 text-base leading-7 text-muted-foreground">{topic.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="speaker" className="bg-[#050505] text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-5 md:grid-cols-[minmax(0,0.82fr)_1.18fr] md:gap-12 md:py-24">
            <div className="overflow-hidden rounded-[28px] bg-black shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
              <Image
                src="/speaker.png"
                alt="Кирилл Молодой, спикер бизнес-бранча"
                width={819}
                height={1024}
                className="h-auto max-h-[70svh] w-full object-cover object-top md:max-h-none"
              />
              <div className="border-t border-white/10 px-4 py-4 sm:px-5">
                <Image
                  src="/asimo-logo.png"
                  alt="ASIMO AI Studio"
                  width={1108}
                  height={292}
                  className="h-12 w-auto max-w-full sm:h-14"
                />
              </div>
            </div>
            <div>
              <p className="text-sm text-[#accee2]">Спикер</p>
              <h2 className="mt-3 text-4xl text-white md:text-5xl">Кирилл Молодой</h2>
              <ul className="mt-6 space-y-3 text-base text-white/80 sm:text-lg">
                <li>CEO и основатель ASIMO.BY</li>
                <li>Сооснователь VenturePro Lab.</li>
                <li>Партнёр METABOX</li>
              </ul>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/75">
                На бранче Кирилл соединяет практику студии ASIMO.BY и продукты METABOX:
                что из умений в ИИ уже можно продавать, какие инструменты брать в работу
                и как новичку не распылиться на старте.
              </p>
            </div>
          </div>
        </section>

        <section id="program" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm text-ice">Программа</p>
              <h2 className="mt-3 text-3xl leading-tight md:text-5xl">Как пройдёт бранч</h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Часы поставим вместе с площадкой: и то и другое откроем в Telegram-канале
                после успешной оплаты. Город — Минск, дата — 19 декабря 2026.
              </p>
            </div>
            <ol className="grid gap-3">
              {program.map((item, index) => (
                <li
                  key={item}
                  className="flex items-center gap-4 rounded-[24px] border border-border bg-card px-4 py-4"
                >
                  <span className="font-heading w-10 shrink-0 text-xl text-ice">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base text-foreground md:text-lg">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-8">
          <div className="rounded-[32px] border border-border bg-[radial-gradient(circle_at_top_left,var(--ice-soft),transparent_42%)] p-6 md:p-10">
            <h2 className="max-w-xl text-3xl leading-tight md:text-5xl">Что забираете с собой</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {outcomes.map((item) => (
                <li key={item} className="rounded-3xl bg-background/80 px-5 py-4 text-base leading-7">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="products" className="relative z-0 overflow-hidden bg-[#d7eef8] py-16 text-[#0d1117] md:py-24 dark:bg-[#071820] dark:text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-5">
            <p className="text-sm font-semibold tracking-wide text-[#0b6f9a] uppercase dark:text-[#8ec4e0]">
              Презентация программ
            </p>
            <h2 className="mt-2 text-5xl leading-none md:text-7xl">METABOX</h2>
            <a
              href={platformUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#0b6f9a] px-6 text-base font-semibold text-white shadow-[0_12px_30px_rgba(11,111,154,0.35)] transition-colors hover:bg-[#095f84]"
            >
              Зарегистрироваться на платформе
            </a>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#1c3d4d] dark:text-white/75">
              На бранче покажем, какой продукт под какую задачу. Капсульные программы, в
              которых делают результат, а не слушают теорию.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article
                  key={product.name}
                  className="overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-[0_16px_40px_rgba(11,111,154,0.12)] dark:border-white/10 dark:bg-[#0c1c24]"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-2xl">{product.name}</h3>
                    <p className="mt-3 text-base leading-7 text-[#3d5560] dark:text-white/70">{product.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="price" className="relative z-10 bg-background pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="mx-auto grid max-w-6xl items-start gap-6 px-4 sm:px-5 lg:grid-cols-2">
            <div className="rounded-[32px] border border-border bg-[radial-gradient(circle_at_20%_0%,#a8cde2,transparent_46%),linear-gradient(165deg,#f3f3f3,#ffffff)] p-6 text-neutral-950 md:p-10 dark:bg-none dark:bg-card dark:text-foreground">
              <p className="text-sm text-neutral-600 dark:text-muted-foreground">Участие</p>
              <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
                <p className="text-3xl text-neutral-500 line-through">175 BYN</p>
                <p className="font-heading text-6xl md:text-7xl">25 BYN</p>
              </div>
              <p className="mt-3 text-lg">для первых 50 участников</p>
              <p className="mt-1 text-sm text-neutral-600 dark:text-muted-foreground">Дальше — 175 BYN</p>
              <ul className="mt-8 space-y-3 text-base leading-7">
                <li>Бизнес-бранч 19 декабря 2026 в Минске</li>
                <li>Три темы: монетизация, инструменты, старт для новичков</li>
                <li>Презентация продуктов METABOX</li>
                <li>Новогодний подарок от организаторов</li>
                <li>Площадка и время — в Telegram-канале после успешной оплаты</li>
              </ul>
            </div>
            <div id="register">
              <h2 className="mb-4 text-3xl md:text-4xl">Заявка на место</h2>
              <RegisterForm />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 pb-20">
          <h2 className="text-3xl md:text-4xl">Вопросы</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {questions.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="cursor-pointer list-none text-lg font-medium marker:content-none">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </span>
                </summary>
                <p className="pt-3 pr-8 text-base leading-7 text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="bg-[#0d1117] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-heading text-2xl">METABOX</p>
            <a
              href={platformUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-base font-semibold text-[#8ec4e0] underline decoration-2 underline-offset-4"
            >
              Зарегистрироваться на платформе
            </a>
            <p className="mt-2 max-w-sm text-sm leading-6 text-white/70">
              Платформа цифровых продуктов. Бизнес-бранч 19 декабря 2026, Минск.
            </p>
          </div>
          <div className="rounded-3xl bg-black px-4 py-3">
            <Image
              src="/asimo-logo.png"
              alt="ASIMO AI Studio"
              width={1108}
              height={292}
              className="h-16 w-auto max-w-full"
            />
          </div>
        </div>
      </footer>
    </div>
  );
}

import Image from "next/image";
import { RegisterForm } from "@/components/register-form";
import { SiteHeader } from "@/components/site-header";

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
  },
  {
    name: "Midjourney",
    text: "Коммерческий визуал для соцсетей, ивентов и полиграфии.",
  },
  {
    name: "Nano Banana",
    text: "Логотипы, баннеры и презентации без классических редакторов.",
  },
  {
    name: "Новый блогинг",
    text: "Ниша, стиль и система контента, а не отдельные удачные посты.",
  },
  {
    name: "AI-фотограф",
    text: "Кадры для блога, бизнеса и маркетплейса без студии и камеры.",
  },
  {
    name: "Библиотеки промптов",
    text: "Готовые сцены для фотосессий: остаётся подставить свои детали.",
  },
];

const questions = [
  {
    q: "Где и во сколько?",
    a: "19 декабря 2026 года, Минск. Площадку и время пришлём в Telegram после регистрации.",
  },
  {
    q: "Сколько стоит?",
    a: "25 BYN для первых 50 участников. Обычная цена — 175 BYN.",
  },
  {
    q: "Как оплатить?",
    a: "Эквайринг подключим отдельно. Сейчас заявка ничего не списывает: ссылку на оплату пришлём в Telegram.",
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
        <section className="hero-glow relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="inline-flex rounded-full border border-border bg-background/80 px-4 py-2 text-sm text-muted-foreground">
                19 декабря 2026 · Минск · бизнес-бранч
              </p>
              <h1 className="mt-6 max-w-xl text-4xl leading-[1.05] text-foreground md:text-6xl">
                План, как зарабатывать на нейросетях в 2027 году
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
                Презентация продуктов METABOX. Кирилл Молодой разберёт, как превратить
                умения в ИИ в доход, какими инструментами пользоваться и с чего начать,
                если опыта ещё нет.
              </p>
              <div className="mt-8 flex flex-wrap items-end gap-x-5 gap-y-2">
                <p className="text-2xl text-muted-foreground line-through decoration-foreground/40">
                  175 BYN
                </p>
                <p className="font-heading text-5xl text-foreground md:text-6xl">25 BYN</p>
              </div>
              <p className="mt-2 text-base text-foreground">для первых 50 участников</p>
              <p className="mt-1 text-sm text-muted-foreground">Дальше — 175 BYN</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#register"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-base font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Занять место
                </a>
                <a
                  href="#program"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-background px-6 text-base font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Смотреть программу
                </a>
              </div>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
                Площадку и время пришлём в Telegram после регистрации.
              </p>
            </div>
            <Portrait />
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
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:py-28 lg:grid-cols-[280px_1fr]">
            <Image
              src="/asimo-logo.png"
              alt="ASIMO AI Studio"
              width={1108}
              height={292}
              className="h-auto w-full max-w-xs"
            />
            <div>
              <p className="text-sm text-[#accee2]">Спикер</p>
              <h2 className="mt-3 text-4xl text-white md:text-5xl">Кирилл Молодой</h2>
              <ul className="mt-6 space-y-3 text-lg text-white/80">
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
                Часы поставим вместе с площадкой: и то и другое пришлём в Telegram после
                регистрации. Город — Минск, дата — 19 декабря 2026.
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

        <section id="products" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="text-sm text-ice">Презентация METABOX</p>
          <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
            Капсульные программы, в которых делают результат, а не слушают теорию
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            На бранче покажем, какой продукт под какую задачу. Каталог платформы живёт на{" "}
            <a href="https://mbstart.com/" className="text-foreground underline underline-offset-4">
              mbstart.com
            </a>
            .
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article key={product.name} className="rounded-[28px] border border-border p-6">
                <h3 className="text-2xl">{product.name}</h3>
                <p className="mt-3 text-base leading-7 text-muted-foreground">{product.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="price" className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
          <div className="grid items-start gap-6 lg:grid-cols-2">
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
                <li>Площадка и время — в Telegram после регистрации</li>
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
            <p className="mt-2 max-w-sm text-sm leading-6 text-white/70">
              Платформа цифровых продуктов. Бизнес-бранч 19 декабря 2026, Минск.
            </p>
            <a href="mailto:info@mbstart.com" className="mt-4 inline-block text-sm underline underline-offset-4">
              info@mbstart.com
            </a>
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

function Portrait() {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-8 -z-10 rounded-[40px] bg-[radial-gradient(circle_at_30%_20%,rgba(172,206,226,0.85),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(196,122,60,0.28),transparent_46%)] blur-2xl"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-[32px] bg-black shadow-[0_30px_80px_rgba(13,17,23,0.18)]">
        <Image
          src="/speaker.png"
          alt="Кирилл Молодой, спикер бизнес-бранча"
          width={819}
          height={1024}
          priority
          className="h-auto w-full object-cover"
        />
        <div className="border-t border-white/10 px-5 py-4">
          <Image
            src="/asimo-logo.png"
            alt="ASIMO AI Studio"
            width={1108}
            height={292}
            className="h-16 w-auto max-w-full"
          />
        </div>
      </div>
    </div>
  );
}

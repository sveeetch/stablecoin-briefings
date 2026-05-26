import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'

type Slide = {
  id: string
  kicker?: string
  title: string
  body?: string
  support?: string
  note?: string
  visual: 'title' | 'announcement' | 'token' | 'machine' | 'benefits' | 'tension' | 'risks' | 'final'
}

const presentationPath = '/presentations/gelt-georgia-tether'

const sources = [
  'Анонс Tether, 25 мая 2026',
  'Материал Reuters, 25 мая 2026',
  'Правила National Bank of Georgia для stablecoin initial offering',
  'Regulatory sandbox НБГ по токенизированным облигациям',
  'BIS paper о stablecoins и monetary sovereignty',
  'IMF paper "Understanding Stablecoins"',
]

const slides: Slide[] = [
  {
    id: 'title',
    kicker: 'Tether + правительство Грузии · 2026',
    title: 'GEL₮',
    body: 'Цифровой лари Грузии',
    visual: 'title',
  },
  {
    id: 'what-happened',
    title: 'Что произошло?',
    body: 'Tether объявил GEL₮ — стейблкоин, который должен представлять грузинский лари.',
    support: 'Структура резервов, запуск и регуляторные детали пока не раскрыты полностью.',
    visual: 'announcement',
  },
  {
    id: 'what-is-gelt',
    title: 'Что такое GEL₮?',
    body: 'Это цифровой токен, который должен повторять стоимость грузинского лари.',
    support: 'Это не обязательно CBDC и не автоматически новая официальная валюта. Детали имеют значение.',
    visual: 'token',
  },
  {
    id: 'bond-model',
    title: 'Как может работать схема с облигациями',
    body: 'Если версия с резервами в гособлигациях верна, логика может быть такой:',
    note: 'Резерв не просто лежит — он работает.',
    visual: 'machine',
  },
  {
    id: 'beneficiaries',
    title: 'Кому это выгодно?',
    visual: 'benefits',
  },
  {
    id: 'hidden-tension',
    title: 'Главное напряжение модели',
    body: 'Стейблкоин обещает ликвидность, но бизнес-модель хочет доходность.',
    support: 'Кэш безопаснее, но менее доходный. Облигации доходнее, но добавляют риск ликвидности.',
    visual: 'tension',
  },
  {
    id: 'risks',
    title: 'Что может пойти не так?',
    body: 'Много людей хотят выйти из GEL₮ → эмитенту нужен GEL → часть резервов может потребоваться быстро продать',
    visual: 'risks',
  },
  {
    id: 'why-it-matters',
    title: 'Почему это важно',
    body: 'Это не просто крипто-продукт. Это тест того, как национальные деньги могут двигаться по частной цифровой инфраструктуре.',
    note: 'Идея перспективная, но успех зависит от деталей: резервов, выкупа, аудита, роли регулятора и стресс-сценариев.',
    visual: 'final',
  },
]

function App() {
  const route = window.location.pathname

  if (route === presentationPath) {
    return <Presentation />
  }

  return <Hub />
}

function Hub() {
  return (
    <main className="hub-shell">
      <section className="hub-hero" aria-labelledby="hub-title">
        <div className="brand-row">
          <span className="brand-mark">₮</span>
          <span>Stablecoin Briefings</span>
        </div>
        <div className="hub-copy">
          <p className="eyebrow">Tether · Georgia · Stablecoin</p>
          <h1 id="hub-title">Stablecoin Briefings</h1>
          <p>
            Короткие визуальные разборы про стейблкоины, цифровые деньги и финансовую инфраструктуру.
          </p>
        </div>
      </section>

      <section className="presentation-list" aria-label="Доступные презентации">
        <article className="presentation-card">
          <div className="card-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p className="eyebrow">Tether · Georgia · Stablecoin</p>
          <h2>GEL₮: цифровой лари Грузии</h2>
          <p>
            Как Tether и правительство Грузии могут запустить стейблкоин,
            привязанный к лари, и почему важна возможная схема с государственными облигациями.
          </p>
          <a className="primary-link" href={presentationPath}>
            Открыть презентацию
          </a>
        </article>
      </section>
    </main>
  )
}

function Presentation() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const activeSlide = slides[index]
  const progress = useMemo(() => ((index + 1) / slides.length) * 100, [index])

  const goTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= slides.length || nextIndex === index) return
      setDirection(nextIndex > index ? 1 : -1)
      setIndex(nextIndex)
    },
    [index],
  )

  const next = useCallback(() => goTo(Math.min(index + 1, slides.length - 1)), [goTo, index])
  const prev = useCallback(() => goTo(Math.max(index - 1, 0)), [goTo, index])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') prev()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [next, prev])

  const onPointerUp = (clientX: number) => {
    if (touchStart === null) return
    const delta = clientX - touchStart

    if (Math.abs(delta) > 48) {
      if (delta < 0) next()
      if (delta > 0) prev()
    }

    setTouchStart(null)
  }

  return (
    <main className="deck-shell">
      <header className="deck-header">
        <a href="/" className="quiet-link">
          Stablecoin Briefings
        </a>
        <div className="progress-track" aria-label={`Слайд ${index + 1} из ${slides.length}`}>
          <span style={{ width: `${progress}%` }} />
        </div>
        <span className="slide-count">
          {index + 1}/{slides.length}
        </span>
      </header>

      <section
        className="slide-stage"
        aria-live="polite"
        onPointerDown={(event) => setTouchStart(event.clientX)}
        onPointerUp={(event) => onPointerUp(event.clientX)}
        onPointerCancel={() => setTouchStart(null)}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.article
            key={activeSlide.id}
            className="slide"
            custom={direction}
            initial={{ x: direction * 72, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction * -72, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="slide-copy">
              {activeSlide.kicker && <p className="eyebrow">{activeSlide.kicker}</p>}
              <h1>{activeSlide.title}</h1>
              {activeSlide.body && <p className="slide-body">{activeSlide.body}</p>}
              {activeSlide.support && <p className="slide-support">{activeSlide.support}</p>}
              {activeSlide.note && <p className="slide-note">{activeSlide.note}</p>}
            </div>
            <SlideVisual type={activeSlide.visual} />
          </motion.article>
        </AnimatePresence>
      </section>

      <nav className="deck-nav" aria-label="Навигация по слайдам">
        <button type="button" onClick={prev} disabled={index === 0}>
          Назад
        </button>
        <div className="dots">
          {slides.map((slide, dotIndex) => (
            <button
              type="button"
              key={slide.id}
              className={dotIndex === index ? 'is-active' : ''}
              onClick={() => goTo(dotIndex)}
              aria-label={`Перейти к слайду ${dotIndex + 1}`}
              aria-current={dotIndex === index}
            />
          ))}
        </div>
        {index === slides.length - 1 ? (
          <a className="nav-link" href="/">
            На главную
          </a>
        ) : (
          <button type="button" onClick={next}>
            Далее
          </button>
        )}
      </nav>

      <details className="sources-drawer">
        <summary>Источники</summary>
        <ul>
          {sources.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </details>
    </main>
  )
}

function SlideVisual({ type }: { type: Slide['visual'] }) {
  if (type === 'title') return <TitleVisual />
  if (type === 'announcement') return <AnnouncementVisual />
  if (type === 'token') return <TokenVisual />
  if (type === 'machine') return <MachineVisual />
  if (type === 'benefits') return <BenefitsVisual />
  if (type === 'tension') return <TensionVisual />
  if (type === 'risks') return <RiskVisual />
  return <FinalVisual />
}

function TitleVisual() {
  return (
    <div className="visual title-visual" aria-hidden="true">
      <motion.div className="token-glow" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        GEL₮
      </motion.div>
      <motion.div className="map-lines" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.16 }} />
    </div>
  )
}

function AnnouncementVisual() {
  return (
    <FlowVisual items={['Tether', 'Грузия', 'GEL₮']} className="announcement-flow" />
  )
}

function TokenVisual() {
  return (
    <div className="visual token-visual">
      <motion.div className="equation" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        1 GEL₮ ≈ 1 GEL
      </motion.div>
      <div className="comparison-row">
        {['Обычный лари', 'Банковские деньги', 'Цифровой токен'].map((label, itemIndex) => (
          <motion.div
            className="mini-node"
            key={label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 + itemIndex * 0.08 }}
          >
            <span>{itemIndex === 0 ? '₾' : itemIndex === 1 ? 'GEL' : 'GEL₮'}</span>
            <strong>{label}</strong>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function MachineVisual() {
  return (
    <div className="visual machine-visual">
      <FlowVisual
        items={[
          'Пользователи или партнеры вносят GEL',
          'Эмитент покупает грузинские гособлигации',
          'Под резервы выпускается GEL₮',
          'Пользователи переводят GEL₮ ончейн',
          'Облигации приносят купонный доход',
        ]}
        className="machine-flow"
      />
    </div>
  )
}

function BenefitsVisual() {
  const columns = [
    ['Грузия', 'Спрос на локальный госдолг', 'Имидж fintech-хаба', 'Новые цифровые платежные рельсы'],
    ['Tether', 'Новый стейблкоин под национальную валюту', 'Доходность на резервах', 'Глубже связь с государствами'],
    ['Пользователи и бизнес', 'Быстрые переводы', 'Потенциально ниже комиссии', 'Проще международные расчеты'],
  ]

  return (
    <div className="visual benefits-visual">
      {columns.map(([title, ...items], columnIndex) => (
        <motion.div
          className="benefit-column"
          key={title}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: columnIndex * 0.08 }}
        >
          <h2>{title}</h2>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  )
}

function TensionVisual() {
  return (
    <div className="visual tension-visual" aria-label="Баланс между быстрым выкупом и доходными резервами">
      <motion.div className="scale-bar" initial={{ rotate: -4 }} animate={{ rotate: 2 }} transition={{ duration: 0.55 }} />
      <div className="scale-base" />
      <motion.div className="scale-pan left" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        Быстрый выкуп 1:1
      </motion.div>
      <motion.div className="scale-pan right" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        Доходные резервы
      </motion.div>
    </div>
  )
}

function RiskVisual() {
  const risks = [
    'Давление на выкуп',
    'Ликвидность облигаций',
    'Прозрачность резервов',
    'Зависимость от частной компании',
    'AML и регулирование',
  ]

  return (
    <div className="visual risk-visual">
      <div className="risk-pills">
        {risks.map((risk, riskIndex) => (
          <motion.span
            key={risk}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: riskIndex * 0.06 }}
          >
            {risk}
          </motion.span>
        ))}
      </div>
      <FlowVisual items={['Много заявок на выкуп', 'Эмитенту нужен GEL', 'Резервы продаются быстро']} className="stress-flow" />
    </div>
  )
}

function FinalVisual() {
  return (
    <div className="visual final-visual" aria-hidden="true">
      <motion.div className="rail-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.45 }} />
      <motion.div className="final-token" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
        GEL₮
      </motion.div>
      <motion.div className="final-node" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.18 }}>
        частные рельсы
      </motion.div>
      <motion.div className="final-node gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }}>
        национальные деньги
      </motion.div>
    </div>
  )
}

function FlowVisual({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <div className={`visual flow-visual ${className}`}>
      {items.map((item, itemIndex) => (
        <motion.div
          className="flow-item"
          key={item}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: itemIndex * 0.09 }}
        >
          <span>{item}</span>
          {itemIndex < items.length - 1 && (
            <motion.i
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: itemIndex * 0.09 + 0.08, duration: 0.2 }}
            />
          )}
        </motion.div>
      ))}
    </div>
  )
}

export default App

import { useState } from 'react'

const slides = [
  { src: '/images/history/timeline_page1.png', alt: '研究ヒストリー 1ページ目' },
  { src: '/images/history/timeline_page2.png', alt: '研究ヒストリー 2ページ目' },
  { src: '/images/history/timeline_page3.png', alt: '研究ヒストリー 3ページ目' },
]

export default function History() {
  const [current, setCurrent] = useState(0)

  const goPrev = () => setCurrent(p => p - 1)
  const goNext = () => setCurrent(p => p + 1)

  return (
    <main className="page subpage">

      <section
        className="subpage-hero history-page-hero"
        style={{ backgroundImage: "url('/images/history/hero_texture.png')" }}
      >
        <h1>研 究 ヒ ス ト リ ー</h1>
        <p>research history</p>
      </section>

      <div className="lead">
        <p>１９９８年の座り心地研究開始から、１８年を経て辿り着いた理想の眠り「THINK SLEEP」。</p>
      </div>

      <div className="history-slider-wrap">
        {current > 0 && (
          <button className="tl-nav left" onClick={goPrev}>&#8249;</button>
        )}
        <div className="history-slider-track" style={{ transform: `translateX(-${current * 100}%)` }}>
          {slides.map((slide, i) => (
            <div key={i} className="history-slide">
              <img src={slide.src} alt={slide.alt} />
            </div>
          ))}
        </div>
        {current < slides.length - 1 && (
          <button className="tl-nav right" onClick={goNext}>&#8250;</button>
        )}
      </div>

    </main>
  )
}

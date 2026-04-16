import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const heroSlides = ['/images/hero.png', '/images/hero-2.png', '/images/hero-3.png']
const actionLabel = '> 詳しく見る'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const navigate = useNavigate()

  const goPrev = () => setCurrentSlide(p => (p - 1 + heroSlides.length) % heroSlides.length)
  const goNext = () => setCurrentSlide(p => (p + 1) % heroSlides.length)

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-frame">
          {heroSlides.map((slide, i) => (
            <img key={slide} className={`hero-slide ${currentSlide === i ? 'active' : ''}`} src={slide} alt={`メインビジュアル ${i + 1}`} />
          ))}
        </div>
        <button className="hero-arrow hero-arrow-left" onClick={goPrev}>
          <img src="/images/slide-arrow-left.png" alt="前へ" />
        </button>
        <button className="hero-arrow hero-arrow-right" onClick={goNext}>
          <img src="/images/slide-arrow-right.png" alt="次へ" />
        </button>
      </section>

      <section className="promo-banner">
        <img src="/images/banner.png" alt="プロモーションバナー" />
      </section>

      <section className="intro section-shell">
        <h1>人間工学を極めるカリモクの新感覚マットレス</h1>
        <img src="/images/mattress-main.png" alt="マットレスのイメージ" />
        <p>
          カリモクは、こう考えました。<br />
          本当に良い眠りとは、寝ていることを忘れるほどの<br />
          「ストレスのない眠り」によって生まれるのではないだろうかと。<br />
          多くの人の身体を見つめ、理想の座り心地を追究し続けていなければ、<br />
          辿り着けなかった眠りの答え。<br />
          カリモクが究める着想と技術が生みだした、全く新しいマットレス<br />
          「T H I N K S L E E P」。<br />
          あなたが初めて体験する、新しい朝がはじまります。
        </p>
      </section>

      <section className="feature-card light" onClick={() => navigate('/lineup')}>
        <div className="feature-bg"><img src="/images/lineup-bg.png" alt="" /></div>
        <h2>商品ラインナップ</h2>
        <p>身体に合わせて選べる<br />２種類の厚さをご用意しました。</p>
        <button className="outline-btn">{actionLabel}</button>
      </section>

      <section className="feature-card dark" onClick={() => navigate('/features')}>
        <div className="feature-bg"><img src="/images/features-bg.png" alt="" /></div>
        <h2>商品特徴</h2>
        <p>本物の眠りのために、<br />構造と素材にこだわりました。</p>
        <button className="outline-btn">{actionLabel}</button>
      </section>

      <section className="info section-shell">
        <h2 className="section-title">研究開発のこだわり<span>technology</span></h2>
        <div className="two-column">
          <p>
            シンクスリープは感覚では語れないからこそ、<br />徹底的に数値化させる。<br /><br />
            理想の眠りを追究すればするほど、結果的に感覚だけでは、<br />
            このマットレスの良さが伝わりにくいものになりました。<br />
            一瞬の感覚的な寝心地ではなく、一晩ぐっすり眠って実感いただける寝心地。<br />
            それが、カリモクの目指した本当の眠りだからです。
          </p>
          <img src="/images/technology-image.png" alt="研究開発の様子" />
        </div>
        <button className="outline-btn" onClick={() => navigate('/research')}>{actionLabel}</button>
      </section>

      <section className="history section-shell">
        <h2 className="section-title">研究ヒストリー<span>research history</span></h2>
        <div className="history-row">
          <img src="/images/history-main.png" alt="研究ヒストリー画像" />
          <p>座り心地から寝心地へ。<br />座り心地研究開始から18年を経て<br />辿り着いた理想の眠り</p>
          <img className="history-sub" src="/images/history-sub.png" alt="" />
        </div>
        <button className="outline-btn" onClick={() => navigate('/history')}>{actionLabel}</button>
      </section>

      <section className="sleep section-shell">
        <h2 className="section-title">眠りについて<span>about sleep</span></h2>
        <div className="two-column">
          <p>
            何も違和感を感じないこと<br />それが、ストレスのない眠りです。<br /><br />
            最も優れたマットレス。<br />
            それは、寝たときに何も感じないマットレスです。<br />
            寝心地に意識がいかない状態こそが、睡眠という長い時間を<br />
            ストレス無く過ごすことのできる本当に良い眠りです。
          </p>
          <img src="/images/about-sleep-4c5f86.png" alt="眠りについてのイメージ" />
        </div>
        <button className="outline-btn" onClick={() => navigate('/sleep')}>{actionLabel}</button>
      </section>
    </main>
  )
}

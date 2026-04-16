export default function Research() {
  const dataBlocks = [
    { id: 'natural',    title: '自然に近い。',   text: '起床・就寝に身に沿って正確に顕著な傾向相性をキープ。', icon: 'icon_natural.png',    graph: 'graph_natural.png',    reverse: false },
    { id: 'pressure',  title: '圧迫を軽減。',   text: '両股の比率を約36%〜39%軽減させる圧迫性と運動性。',    icon: 'icon_pressure.png',   graph: 'graph_pressure.png',   reverse: true  },
    { id: 'breathable',title: 'ムレにくい。',   text: '湿度・温度ともに長期間最低温をキープ。',              icon: 'icon_breathable.png', graph: 'graph_breathable.png', reverse: false },
    { id: 'turnover',  title: 'ラクに寝返り。', text: '優れた反発性によって、より快適な範囲で先進変換率。',  icon: 'icon_turnover.png',   graph: 'graph_turnover.png',   reverse: true  },
    { id: 'fatigue',   title: '疲れにくい。',   text: '布団、就寝的な開きの大きく軽減。',                    icon: 'icon_fatigue.png',    graph: 'graph_fatigue.png',    reverse: false },
    { id: 'deep',      title: '深く眠れる。',   text: 'ストレスが減り、深い眠りが36%深い。',                 icon: 'icon_deep.png',       graph: 'graph_deep.png',       reverse: true  },
  ]

  return (
    <main className="page subpage">

      <section className="subpage-hero subpage-hero-text-only">
        <h1>研究開発のこだわり</h1>
        <p>research and development</p>
      </section>

      <div className="feature-cards">
        <div className="feature-card-sm">
          <img className="bg" src="/images/research/card_interview.png" alt="開発者インタビュー" />
          <div className="feature-card-content">
            <h2>開発者インタビュー</h2>
            <p>「すれた心地から深い心地への開発は過去への挑戦だった。」</p>
            <a href="#interview">&gt; 詳しく見る</a>
          </div>
        </div>
        <div className="feature-card-sm">
          <img className="bg" src="/images/research/card_data.png" alt="研究データ" />
          <div className="feature-card-content">
            <h2>研究データ</h2>
            <p>シンクスリープの感覚はストレスフリーが証明。</p>
            <a href="#data">&gt; 詳しく見る</a>
          </div>
        </div>
      </div>

      <div className="sec-heading" id="interview"><h2>開発者インタビュー</h2></div>

      <div className="interview-lead"><p>「すれた心地から深い心地への開発は過去への挑戦だった。」</p></div>

      <section className="sec-content container">
        <div className="interview-row">
          <div className="interview-photo"><img src="/images/research/interview_photo1.png" alt="" /></div>
          <div className="interview-text">
            <p>よく眠れない、深い眠りに入れない、といった眠りの不満が山程ありました。一般なマットレスの悩みの多くは朝起きたとき、起き心地が良くないということでした。眠れる体勢によって様々なことがあります。</p>
          </div>
        </div>
        <div className="interview-row reverse">
          <div className="interview-photo"><img src="/images/research/interview_photo2.png" alt="" /></div>
          <div className="interview-text">
            <h3>答えは、違和感がないマットレス。</h3>
            <p>私たちがアプローチしたのは、誰もとりも身に覚えある記憶の話。睡に寝いったとき、ほとんどの人はストレスなく過ごしています。これこそ、実証データへの身体的な起き心地の検証によって、実現させることができたマットレス「THINK SLEEP」の特性に基づく技術的な眠りです。</p>
          </div>
        </div>
        <div className="interview-row">
          <div className="interview-photo"><img src="/images/research/interview_photo3.png" alt="" /></div>
          <div className="interview-text">
            <h3>起きたときにはじめて、その良さが分かる。</h3>
            <p>就寝中の身体の動きを計測するため、複数の実験的な経験から様々なデータを集積してきました。日本の長年の基礎と設計の開発を経て、それが「THINK SLEEP」です。</p>
          </div>
        </div>
      </section>

      <div className="sec-heading" id="data">
        <h2>研究データ</h2>
        <p>既に現実世界を走るストレスフリーマットレスの心地。</p>
      </div>

      <section className="data-section">
        {dataBlocks.map(block => (
          <div key={block.id} className={`data-block-wrap${block.reverse ? ' yellow' : ''}`}>
            <div className={`data-block${block.reverse ? ' reverse' : ''} container`}>
              <div className="data-left">
                <div className="data-icon"><img src={`/images/research/${block.icon}`} alt={block.title} /></div>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
              </div>
              <div className="data-right">
                <img src={`/images/research/${block.graph}`} alt={block.title} />
              </div>
            </div>
          </div>
        ))}
      </section>

      <div className="container" style={{ padding: '0 40px 40px' }}>
        <img src="/images/research/compare_table.png" alt="比較表" style={{ width: '100%' }} />
      </div>

      <div className="seat-to-sleep">
        <div className="seat-to-sleep-text">
          <h3>カリモクの自慢するべき<br />座り心地から寝心地へ。<br />人間工学を究めるカリモクが「起き心地」を実証。</h3>
          <p>今まで知らなかった様々な眠りについて研究され、理想の眠りのマットレスの安心を与えられるか、最もイノベーティブな睡眠を目指したその答えが「Think Sleep」です。</p>
        </div>
        <div className="seat-to-sleep-logo">
          <img src="/images/research/logo_eissleep.png" alt="e1s Sleep" />
        </div>
      </div>

    </main>
  )
}

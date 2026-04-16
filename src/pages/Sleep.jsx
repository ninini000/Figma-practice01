export default function Sleep() {
  return (
    <main className="page subpage">

      <section className="subpage-hero subpage-hero-text-only">
        <h1>眠 り に つ い て</h1>
        <p>about sleep</p>
      </section>

      <section className="sleep-sec1 container">
        <div className="sleep-top">
          <div className="sleep-text">
            <h2>美しい「寝返りのリズム」を。</h2>
            <p>
              すっきりと目覚め、気持ちの良い「起き心地」を得るためには、<br />
              美しい「寝返りのリズム」を奏でることが重要です。<br />
              レム睡眠（浅い眠り）とノンレム睡眠（深い眠り）の<br />
              切替スイッチとなる寝返りを適度に行うことで、<br />
              美しい眠りは実現します。
            </p>
          </div>
          <div className="sleep-photo">
            <img src="/images/sleep/photo_woman.png" alt="眠る女性" />
          </div>
        </div>
        <div className="sleep-graph">
          <img src="/images/sleep/graph_sleep_cycle.png" alt="睡眠サイクル図" />
        </div>
      </section>

      <section className="sleep-sec2 container">
        <div className="sleep-triangle-inner">
          <div className="sleep-triangle-text">
            <h2>
              良い寝返りを生みだす<br />
              寝姿勢・体圧分散・通気性の<br />
              トライアングル。
            </h2>
            <p>
              理想の寝返りのリズムのために欠かせない要素が、<br />
              寝姿勢・体圧分散・通気性です。その一つひとつが<br />
              高レベルで保たれることで、余分な寝返りが減り、<br />
              良質な眠りが持続されるのです。<br />
              寝姿勢・体圧分散・通気性、そして寝返り、<br />
              このトライアングルのバランスこそが、<br />
              美しい起き心地を実現する秘訣です。
            </p>
          </div>
          <div className="sleep-diagram">
            <img src="/images/sleep/diagram_triangle.png" alt="トライアングル図" />
          </div>
        </div>
      </section>

    </main>
  )
}

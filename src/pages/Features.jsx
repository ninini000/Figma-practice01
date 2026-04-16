export default function Features() {
  return (
    <main className="page subpage">

      <section className="subpage-hero subpage-hero-text-only">
        <h1>商品特徴</h1>
        <p>product features</p>
      </section>

      <div className="feature-cards">
        <div className="feature-card-sm">
          <img className="bg" src="/images/features/card_kozo.png" alt="構造" />
          <div className="feature-card-content">
            <h2>構造</h2>
            <p>複雑な形状の形を繋ぐ「支える」仕方を工夫。</p>
            <a href="#kozo">&gt; 詳しく見る</a>
          </div>
        </div>
        <div className="feature-card-sm">
          <img className="bg" src="/images/features/card_sozai.png" alt="素材" />
          <div className="feature-card-content">
            <h2>素材</h2>
            <p>体のことを考えながら、最高の素材。</p>
            <a href="#sozai">&gt; 詳しく見る</a>
          </div>
        </div>
      </div>

      <div className="sec-heading" id="kozo"><h2>構造</h2></div>

      <section className="sec-content">
        <div className="container">
          <div className="sec-lead">
            <h3>一般常識を覆す、トップ層がつぶれにくい3ゾーン。</h3>
            <p>一般的なマットレスは、最初のファーストインプレッションを高めるため、マットレスの上層部を柔らかくしています。しかしTHINK SLEEPは、トップ層をつぶれにくくした3ゾーンを形成しました。この3ゾーンこそがTHINK SLEEPの秘密です。</p>
          </div>
        </div>
        <div className="full-img"><img src="/images/features/zone3_diagram.png" alt="3ゾーン図解" /></div>
        <div className="container">
          <div className="compare-row">
            <div className="compare-item"><img src="/images/features/compare_think.png" alt="THINK SLEEP" /></div>
            <div className="compare-item"><img src="/images/features/compare_general.png" alt="一般的なマットレス" /></div>
          </div>
        </div>
      </section>

      <div className="sec-heading" id="sozai"><h2>素材</h2></div>

      <section className="sec-content">
        <div className="sozai-lead"><p>本当に快適な睡眠を求めて導きだされた素材の答え。</p></div>

        <div className="sozai-item">
          <div className="sozai-img"><img src="/images/features/sozai_3dnet.png" alt="3Dネット" /></div>
          <div className="sozai-text text-white-shadow"><h3>3Dネット</h3><p>体重を分散させるように支えるため3Dネットをご用仕様。反発力のよるストレスを身体に分散させます。</p></div>
        </div>
        <div className="sozai-item reverse">
          <div className="sozai-img"><img src="/images/features/sozai_fiber.png" alt="ファイバークッション" /></div>
          <div className="sozai-text text-black-shadow"><h3>ファイバークッション</h3><p>介護用に採用されているファイバークッションは、優れた弾力性と耐久性をあわせもった高機能素材で身体をしっかり支えてくれます。</p></div>
        </div>
        <div className="sozai-item">
          <div className="sozai-img"><img src="/images/features/sozai_coil.png" alt="オリジナルポケットコイル" /></div>
          <div className="sozai-text text-black-shadow"><h3>オリジナルポケットコイル</h3><p>細部まで行き渡った、肌細かい一つ一つから面側したポケットコイルは、A〜Dの素材の特性を活かしながら、身体の大きな凹凸を細密してくれます。</p></div>
        </div>

        <div className="fabric-heading"><p>使いやすく心地よい生地がストレスのない眠りを誘う。</p></div>

        <div className="sozai-item">
          <div className="sozai-img"><img src="/images/features/sozai_pad.png" alt="洗える上下のパッド層" /></div>
          <div className="sozai-text text-black-shadow"><h3>洗える上下のパッド層</h3><p>上下のパッド層は、ファスナーで簡単に脱着でき、ドライクリーニングが可能。また上のパッドをクリーニングに出しても、裏返して使用できます。</p></div>
        </div>
        <div className="sozai-item reverse">
          <div className="sozai-img"><img src="/images/features/sozai_fabric.png" alt="身体にフィットする生地" /></div>
          <div className="sozai-text text-black-shadow"><h3>身体にフィットする生地</h3><p>シンクスリープの生地は3層のボリュームある上質な生地で製造、適気性が良く身体を優しく包んでくれます。</p></div>
        </div>
        <div className="sozai-item">
          <div className="sozai-img"><img src="/images/features/sozai_factory.png" alt="国内自社工場で生産" /></div>
          <div className="sozai-text text-white-shadow"><h3>国内自社工場で生産</h3><p>シンクスリープは国産の素材を採用。その素材の特性を活かしながら、1台ずつ丁寧に自社工場でつくっています。</p></div>
        </div>
      </section>

    </main>
  )
}

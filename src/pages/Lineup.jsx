export default function Lineup() {
  return (
    <main className="page subpage">

      <section className="subpage-hero">
        <img src="/images/lineup/hero.png" alt="商品ラインナップ" />
        <div className="subpage-hero-text">
          <h1>商品ラインナップ</h1>
          <p>lineup</p>
        </div>
      </section>

      <p className="subtitle">身体に合わせて選ぶ２種類の厚さ。</p>

      {/* THINK SLEEP POINT */}
      <section className="product">
        <div className="product-header">
          <img className="tit" src="/images/lineup/tit_point.png" alt="THINK SLEEP POINT" />
          <span className="tag tag-filled">厚型</span>
        </div>
        <p className="product-catch">起き心地を追求したシンクスリープの最高峰モデル</p>
        <div className="product-body">
          <div className="product-left">
            <img src="/images/lineup/mattress_point.png" alt="THINK SLEEP POINT マットレス" />
            <p className="product-code">NN81S4CO</p>
          </div>
          <div className="product-right">
            <div className="right-top">
              <img className="logo" src="/images/lineup/logo_eissleep.png" alt="e1s Sleep" />
              <img className="inner-img" src="/images/lineup/inner_point.png" alt="内部構造" />
            </div>
            <p className="spec-label">＜シンクスリープポイント＞</p>
            <div className="spec-header"><span>サイズ</span><span>品番</span><span>価格</span></div>
            <div className="spec-row"><div className="size-cell">S</div><div className="code-cell">NN81S4CO</div><div className="price-cell"><span className="main">税込￥313,500</span><span className="sub">(本体価格¥285,000)</span></div></div>
            <div className="spec-row"><div className="size-cell">SD</div><div className="code-cell">NN81M4CO</div><div className="price-cell"><span className="main">税込￥358,600</span><span className="sub">(本体価格¥326,000)</span></div></div>
            <div className="spec-row"><div className="size-cell">WD</div><div className="code-cell">NN81W4CO</div><div className="price-cell"><span className="main">税込￥409,200</span><span className="sub">(本体価格¥372,000)</span></div></div>
            <div className="spec-detail"><img src="/images/lineup/spec_point.png" alt="スペック詳細" /></div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* THINK SLEEP FIT */}
      <section className="product">
        <div className="product-header">
          <img className="tit" src="/images/lineup/tit_fit.png" alt="THINK SLEEP FIT" />
          <span className="tag tag-outline">薄型</span>
        </div>
        <p className="product-catch">硬さ調節できるベースと相性抜群の軽量モデル</p>
        <div className="product-body">
          <div className="product-left">
            <img src="/images/lineup/mattress_fit.png" alt="THINK SLEEP FIT マットレス" />
            <p className="product-code">NN80S4CO</p>
          </div>
          <div className="product-right">
            <div className="right-top">
              <img className="logo" src="/images/lineup/logo_eissleep.png" alt="e1s Sleep" />
              <img className="inner-img" src="/images/lineup/inner_fit.png" alt="内部構造" />
            </div>
            <p className="spec-label">＜シンクスリープフィット＞</p>
            <div className="spec-header"><span>サイズ</span><span>品番</span><span>価格</span></div>
            <div className="spec-row"><div className="size-cell">S</div><div className="code-cell">NN80S4CO</div><div className="price-cell"><span className="main">税込￥233,200</span><span className="sub">(本体価格¥212,000)</span></div></div>
            <div className="spec-row"><div className="size-cell">SD</div><div className="code-cell">NN80M4CO</div><div className="price-cell"><span className="main">税込￥269,500</span><span className="sub">(本体価格¥245,000)</span></div></div>
            <div className="spec-row"><div className="size-cell">WD</div><div className="code-cell">NN80W4CO</div><div className="price-cell"><span className="main">税込￥308,000</span><span className="sub">(本体価格¥280,000)</span></div></div>
            <div className="variable-badge">可変式(リクライニングベース用)</div>
            <div className="spec-header"><span>サイズ</span><span>品番</span><span>価格</span></div>
            <div className="spec-row"><div className="size-cell">S</div><div className="code-cell">NN80S5CO</div><div className="price-cell"><span className="main">税込￥238,700</span><span className="sub">(本体価格¥217,000)</span></div></div>
            <div className="spec-row"><div className="size-cell">SD</div><div className="code-cell">NN80M5CO</div><div className="price-cell"><span className="main">税込￥277,200</span><span className="sub">(本体価格¥252,000)</span></div></div>
            <div className="spec-detail"><img src="/images/lineup/spec_fit.png" alt="スペック詳細" /></div>
          </div>
        </div>
      </section>

    </main>
  )
}

export default function Footer() {
  return (
    <>
      <div className="cta-bar">
        <p>THINK SLEEPのご確認は</p>
        <button className="cta-btn">&gt; ショールームを見る</button>
      </div>

      <footer className="site-footer">
        <div className="footer-logo">
          <span className="footer-brand">THINK SLEEP</span>
          <span className="footer-sub">karimoku</span>
        </div>
        <div className="footer-links">
          <a href="#">カリモク家具</a><span className="sep">｜</span>
          <a href="#">お問い合わせ</a><span className="sep">｜</span>
          <a href="#">会社概要</a><span className="sep">｜</span>
          <a href="#">プライバシーポリシー</a><span className="sep">｜</span>
          <a href="#">リンク・著作権</a><span className="sep">｜</span>
          <a href="#">サイトマップ</a><span className="sep">｜</span>
        </div>
        <p className="footer-copy">Copyright © KARIMOKU FURNITURE INC. All Rights Reserved.</p>
      </footer>
    </>
  )
}

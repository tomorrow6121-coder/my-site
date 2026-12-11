export default function Header() {
  return (
    <header id="header">
      <div>
        <img id="head-image" src="/assets/img/titlelogo/logo.png" alt="タイトルロゴ"/>
      </div>
      <div id="header2">
      <ul>
            <li className="head-list"><a href="#home-img">トップ</a></li>
            <li className="head-list"><a href="#story-wrapper">ストーリー</a></li>
            <li className="head-list"><a href="#locate-wrapper">観光案内</a></li>
            <li className="head-list"><a href="#character-wrapper">キャラクター</a></li>
        </ul>
      </div>
    </header>
  );
}
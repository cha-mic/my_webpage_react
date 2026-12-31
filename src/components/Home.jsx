import introImage from '../figs/logo_intro_dummy.webp';
import './Home.css';
import Page from './Page';
import Profile from './Profile';

function Introduction() {
  return (
    <div className="introduction">
      <img src={introImage} className="intro-logo" alt="dummy" />
      <div className="intro-item">
        ロボットが好きな関西在住の新米エンジニア.<br />
        大学院での研究テーマは，柔軟機構と近接覚センサを用いたばら積みピッキング．<br />
        学部時代の研究テーマは，4脚ロボットのための柔軟な足先センサモジュール．<br />
        ロボット製作団体では機構の設計・製作をしていました．<br />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Page title="About me">
      <Introduction />
      <Profile />
    </Page>
  );
}

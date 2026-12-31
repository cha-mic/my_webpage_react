import research from '../data/research.json';
import LinkButton from './LinkButton';
import Page from './Page';
import './Research.css';

function Publications() {
  return (
    <div className="publications">
      <h1>Publications</h1>
      <ol>
        {[...research].reverse().map(({ author, title, publisher, year, doi }) => (
          <li key={title}>
            {author} <b>&quot;{title}&quot;</b>
            {publisher}
            {year}
            <LinkButton href={doi} label="DOI" className="doi-button" />
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Research() {
  return (
    <Page title="My Research">
      <div>
        ロボットのためのセンサとその周辺のシステムに興味を持って研究を進めています．<br />
        学部時代の研究テーマは，4脚ロボットのための柔軟な足先センサモジュール．
        大学院での研究テーマは，近接覚センサを用いたばら積みピッキングでした．<br />
        また，研究プロジェクト『深層強化学習AIの開発による新たな哲学的遊戯論の構築』に研究協力者として参加していました．
      </div>
      <Publications />
    </Page>
  );
}

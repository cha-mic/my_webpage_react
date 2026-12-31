import cylinderRobot from '../figs/artifact_icon_0.webp';
import muscleRobot from '../figs/artifact_icon_1.webp';
import floatingFinger from '../figs/artifact_icon_3.webp';
import computerBoy from '../figs/computer_tokui_boy.webp';

// 古い順に並べる(画面には新しい順で表示される)
const portfolio = [
  {
    title: 'Stanford Doggo',
    period: '2020年8月 - 2020年12月',
    description:
      '自主研究奨励事業に応募し製作． Stanford大学がオープンソースで公開している4脚ロボット(Doggo)にメカナムホイールを取り付けた．',
    link: 'https://hdl.handle.net/11094/80650',
    image: cylinderRobot,
    alt: 'dog',
  },
  {
    title: 'エアシリンダによる4脚ロボット',
    period: '2021年8月 - 2021年11月',
    description:
      'まちかね祭での展示用に製作．各脚2個，合計8個のエアシリンダを使用している． 脚軌道の生成にはスライダクランク機構を応用． 初めはワニをイメージしていたが， 最終的にカエルのような形になった．',
    image: cylinderRobot,
    alt: 'dog',
  },
  {
    title: '空気圧人工筋による疑似4脚ロボット',
    period: '2022年9月 - 2023年1月',
    description:
      '学部卒業論文に向けて製作． アクチュエータにマッキベン式空気圧人工筋肉を用いており， その配置は4脚動物の後脚を参考にしている． AMAM2023，ROBOMECH2023で発表．',
    image: muscleRobot,
    alt: 'Quadroped',
  },
  {
    title: '柔軟膜を用いたフローティングフィンガー',
    period: '2023年5月 - 2023年12月',
    description:
      '近接覚センサを用いたビジョンセンサレスばら積みピッキングを実現するための機構． 部品データと組み立て方法をgithub上で公開している． SI2023で発表．',
    link: 'https://github.com/Osaka-University-Harada-Laboratory/RubberSheet_Floating_Finger',
    image: floatingFinger,
    alt: 'Floating Finger',
  },
  {
    title: 'Wikigraph',
    period: '2026年12月',
    description:
      'Wikipediaのページを探検するおもちゃです',
    link: 'https://cha-mic.github.io/wiki_graph_react/',
    image: computerBoy,
    alt: 'Computer tokui boy',
  },
];

export default portfolio;

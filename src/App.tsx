//cssの読み込み
import "./App.css";

import { useEffect } from 'react';

//tsxの読み込み
import Header from "./components/Header";
import Home from "./components/Home";
import Story from "./components/Story";
import Story2 from "./components/Story2";
import Locate from "./components/Locate";
import Modal from "./components/Modal";
import Character from "./components/CharacterSlider";
import Heaven from "./components/Heaven";

export default function App() {

  {/*全体のグラデーション変化*/}
  useEffect(() => {
    const header = document.getElementById('header');
    const body = document.body;

    function changeHeaderColor() {
      const scrollY = window.scrollY;

      // スクロール量を0～1に変換
      const progress = Math.min(
        scrollY / (document.documentElement.scrollHeight - 1000),
        1
      );

      // 明度を変化させる
      const brightness = 100 * progress;

      const color = `hsl(240, 30%, ${100 - brightness}%)`;

      header?.style.setProperty('--color1', color);
      header?.style.setProperty('--color2', color);

      body.style.setProperty('--color1', color);
      body.style.setProperty('--color2', color);
    }

    window.addEventListener('scroll', changeHeaderColor);

    // 初期状態も反映
    changeHeaderColor();

    return () => {
      window.removeEventListener('scroll', changeHeaderColor);
    };
  }, []);

  {/*ヘッダーの文字色変更*/}
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.head-list');

    function changeTextColor() {
      const scrollY = window.scrollY;

      const ratio = Math.min(
        scrollY / (document.documentElement.scrollHeight - 1000),
        1
      );

      const red = Math.round(220 * ratio);

      elements.forEach((e) => {
        e.style.color = `rgb(${red}, 0, 0)`;
      });
    }

    window.addEventListener('scroll', changeTextColor);

    changeTextColor();

    return () => {
      window.removeEventListener('scroll', changeTextColor);
    };
  }, []);

return (
  <>
    <Header />
    <main>
      <Home />
      <Story />
      <Story2 />
      <Locate />
      <Modal />
      <Character />
      <Heaven />
    </main>
  </>
  );
}


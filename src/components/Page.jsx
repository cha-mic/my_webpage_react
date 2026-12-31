import './Page.css';

/** 全ページ共通の外枠。title を渡すと見出しを表示する */
export default function Page({ title, children }) {
  return (
    <main className="page">
      <div className="page-content">
        {title && <h1>{title}</h1>}
        {children}
      </div>
    </main>
  );
}

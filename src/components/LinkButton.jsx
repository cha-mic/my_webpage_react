import './LinkButton.css';

/** href がないときは何も表示しない */
export default function LinkButton({ href, label = 'LINK', className = 'link-button' }) {
  if (!href) {
    return null;
  }
  return (
    <div className={className}>
      <a href={href}>{label}</a>
    </div>
  );
}

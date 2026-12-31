import './Contact.css';
import LinkButton from './LinkButton';
import Page from './Page';

export default function Contact() {
  return (
    <Page>
      <ul className="contact-list">
        <li>Email : moi.moi.michihisa2(at)gmail.com</li>
        <li>X（旧Twitter）: (at)O_micim_O <LinkButton href="https://x.com/O_micim_O" /></li>
        <li>GitHub : cha-mic <LinkButton href="https://github.com/cha-mic" /></li>
      </ul>
    </Page>
  );
}

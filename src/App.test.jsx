import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import App from './App';
import portfolio from './data/portfolio';
import profile from './data/profile.json';
import research from './data/research.json';

const newestFirst = (items, key) => items.map((item) => item[key]).reverse();
const texts = (container, selector) =>
  [...container.querySelectorAll(selector)].map((element) => element.textContent);

function renderAt(path) {
  window.history.pushState({}, '', import.meta.env.BASE_URL + path);
  return render(<App />);
}

test('Home に経歴を新しい順で全件表示する', () => {
  const { container } = renderAt('');
  expect(screen.getByRole('heading', { name: 'About me' })).toBeInTheDocument();
  expect(texts(container, '.organization')).toEqual(newestFirst(profile, 'organization'));
});

test('Research に論文を新しい順で全件表示し、DOI があるものだけリンクを出す', () => {
  const { container } = renderAt('Research');
  expect(screen.getByRole('heading', { name: 'My Research' })).toBeInTheDocument();
  expect(texts(container, 'li b')).toEqual(
    newestFirst(research, 'title').map((title) => `"${title}"`)
  );
  expect(screen.getAllByRole('link', { name: 'DOI' }).map((link) => link.href)).toEqual(
    newestFirst(research, 'doi').filter(Boolean)
  );
});

test('Portfolio に作品を新しい順で全件表示する', () => {
  const { container } = renderAt('Portfolio');
  expect(screen.getByRole('heading', { name: 'Portfolio' })).toBeInTheDocument();
  expect(texts(container, '.portfolio-list p')).toEqual(newestFirst(portfolio, 'title'));
  expect(screen.getAllByRole('link', { name: 'LINK' }).map((link) => link.href)).toEqual(
    newestFirst(portfolio, 'link').filter(Boolean)
  );
});

test('ナビから Contact へ移動でき、公開URLが変わらない', async () => {
  renderAt('');
  await userEvent.click(screen.getByRole('link', { name: 'Contact' }));
  expect(screen.getByText(/GitHub : cha-mic/)).toBeInTheDocument();
  expect(window.location.pathname).toBe('/my_webpage_react/Contact');
});

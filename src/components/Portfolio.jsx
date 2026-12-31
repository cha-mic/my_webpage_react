import portfolio from '../data/portfolio';
import LinkButton from './LinkButton';
import Page from './Page';
import './Portfolio.css';

function PortfolioItem({ title, period, description, link, image, alt }) {
  return (
    <>
      <p>{title}</p>
      <div className="portfolio-content">
        <img src={image} alt={alt} />
        <div className="portfolio-content-outer">
          <div className="portfolio-content-inner">
            <div className="portfolio-title">製作時期</div>
            <div className="portfolio-ex">{period}</div>
          </div>
          <div className="portfolio-content-inner">
            <div className="portfolio-title">概要</div>
            <div className="portfolio-ex">
              {description}
              <LinkButton href={link} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Portfolio() {
  return (
    <Page title="Portfolio">
      <div className="portfolio-list">
        {[...portfolio].reverse().map((item) => (
          <PortfolioItem key={item.title} {...item} />
        ))}
      </div>
    </Page>
  );
}

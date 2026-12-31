import profile from '../data/profile.json';
import LinkButton from './LinkButton';
import './Profile.css';

export default function Profile() {
  return (
    <div className="profile">
      <h1>Profile</h1>
      {[...profile].reverse().map(({ period, organization, link }) => (
        <div className="profile-contents" key={`${period} ${organization}`}>
          <div className="period">{period}</div>
          <div className="organization">{organization}</div>
          <LinkButton href={link} />
        </div>
      ))}
    </div>
  );
}

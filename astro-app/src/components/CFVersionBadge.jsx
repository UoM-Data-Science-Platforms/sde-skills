import frameworkVersion from '../data/frameworkVersion.json';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export default function CFVersionBadge({ onClick }) {
  return (
    <a
      href={`${base}cf-overview/#cite`}
      className="cf-version-badge"
      onClick={(e) => {
        e.stopPropagation();
        if (onClick) onClick(e);
      }}
      title={`Released ${frameworkVersion.releaseDate} (${frameworkVersion.tag})`}
    >
      <span>Version {frameworkVersion.version}</span>
    </a>
  );
}

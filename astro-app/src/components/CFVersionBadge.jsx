import frameworkVersion from '../data/frameworkVersion.json';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export default function CFVersionBadge() {
  return (
    <span
      className="cf-version-badge"
      title={`Released ${frameworkVersion.releaseDate} (${frameworkVersion.tag})`}
    >
      <span>Version {frameworkVersion.version}</span>
    </span>
  );
}

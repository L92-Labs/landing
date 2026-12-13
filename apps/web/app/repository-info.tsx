import type { RepositoryMetadata } from "./github-metadata";

const starCount = new Intl.NumberFormat("en");
const releaseDate = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function Stars({ metadata }: { metadata?: RepositoryMetadata }) {
  const count = metadata?.stars;
  if (count === undefined) return null;
  return <small>{starCount.format(count)} {count === 1 ? "star" : "stars"}</small>;
}

export function RepositoryRelease({
  repo,
  release,
}: {
  repo: string;
  release?: RepositoryMetadata["release"];
}) {
  return (
    <div className="tool-release">
      {release ? (
        <>
          <a data-action="github" data-project={repo.split("/").at(-1)} href={`${repo}/releases/tag/${encodeURIComponent(release.tag)}`}>
            {release.prerelease ? "Latest prerelease" : "Latest release"} {release.tag} ↗
          </a>
          <time dateTime={release.date}>{releaseDate.format(new Date(release.date))}</time>
        </>
      ) : (
        <a data-action="github" data-project={repo.split("/").at(-1)} href={`${repo}/releases`}>GitHub releases ↗</a>
      )}
    </div>
  );
}

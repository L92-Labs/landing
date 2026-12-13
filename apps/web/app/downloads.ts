import type { RepositoryMetadata } from "./github-metadata";

export function packages(project: string, release: RepositoryMetadata["release"]) {
  if (!release?.assets || !/^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(release.tag)) return [];
  const prefix = "myclip-" + release.tag.slice(1);
  const names = project === "myclip" ? [
    ["macOS", "Universal DMG", prefix + "-macos-universal.dmg"],
    ["Windows", "x64 installer", prefix + "-windows-amd64-setup.exe"],
    ["Linux", "x64 DEB", prefix + "-linux-amd64.deb"],
    ["Linux", "ARM64 DEB", prefix + "-linux-arm64.deb"],
    ["Linux", "x64 archive", prefix + "-linux-amd64.tar.gz"],
    ["Linux", "ARM64 archive", prefix + "-linux-arm64.tar.gz"],
  ] : project === "mcpbridge" ? [
    ["macOS", "Apple silicon", "mcpbridge-aarch64-apple-darwin.tar.gz"],
    ["macOS", "Intel", "mcpbridge-x86_64-apple-darwin.tar.gz"],
    ["Windows", "x64", "mcpbridge-x86_64-pc-windows-msvc.zip"],
    ["Linux", "x64", "mcpbridge-x86_64-unknown-linux-musl.tar.gz"],
    ["Linux", "ARM64", "mcpbridge-aarch64-unknown-linux-musl.tar.gz"],
  ] : [];
  return names.filter(([, , name]) => release.assets?.includes(name));
}

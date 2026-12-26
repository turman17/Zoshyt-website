#!/usr/bin/env bash
# Tests this commit and puts its out/ on the server: scripts/deploy.sh <ssh host>
set -euo pipefail
cd "$(dirname "$0")/.."
host=${1:?usage: scripts/deploy.sh <ssh host>}
dir=/srv/apps/zoshyt-website
[[ -z "$(git status --porcelain)" ]] || { echo "commit your changes first" >&2; exit 1; }
tag=$(git rev-parse --short HEAD)-$(date -u +%Y%m%d%H%M)

scripts/verify.sh
ssh "$host" "mkdir -p $dir/releases/$tag"
tar --no-xattrs -czf - out deploy | ssh "$host" "tar -xzf - -C $dir/releases/$tag"
ssh "$host" bash -s -- "$dir" "$tag" <<'REMOTE'
set -euo pipefail
dir=$1 tag=$2
cd "$dir/releases/$tag"
docker build -q -t "zoshyt-website:$tag" -f deploy/Dockerfile .
IMAGE_TAG=$tag docker compose -f deploy/compose.yml up -d --wait --wait-timeout 60
ln -sfn "releases/$tag" "$dir/current"
echo "live: $tag"
REMOTE
echo "back to an older one, on the server: cd $dir/releases/<tag> && IMAGE_TAG=<tag> docker compose -f deploy/compose.yml up -d"

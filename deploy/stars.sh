#!/bin/sh
# nginx runs this when the container starts: renews stars.json now and then each hour.
# If GitHub does not answer with a number, the last one stays.
file=${STARS_OUT:-/usr/share/nginx/html/stars.json}
url=${STARS_URL:-https://api.github.com/repos/turman17/zoshyt}

renew() {
  stars=$(wget -q -T 10 -O - "$url" | sed -n 's/.*"stargazers_count": *\([0-9][0-9]*\).*/\1/p' | head -n 1)
  [ -n "$stars" ] || return 0
  [ "$stars" != 0 ] || stars=null
  echo "{\"stars\":$stars}" >"$file.new" && chmod 644 "$file.new" && mv "$file.new" "$file"
}

while renew; do sleep "${STARS_EVERY:-3600}"; done >/dev/null 2>&1 &

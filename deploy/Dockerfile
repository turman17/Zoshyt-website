# The tested out/ of scripts/verify.sh behind a small web server
FROM nginx:1.29-alpine
COPY deploy/site.conf /etc/nginx/conf.d/default.conf
COPY deploy/stars.sh /docker-entrypoint.d/90-stars.sh
COPY out /usr/share/nginx/html
HEALTHCHECK --interval=10s --timeout=3s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1/robots.txt || exit 1

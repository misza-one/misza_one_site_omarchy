# misza.one omarchy terminal site - static file server
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/nginx.conf
COPY index.html /usr/share/nginx/html/
COPY favicon.png /usr/share/nginx/html/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY img/ /usr/share/nginx/html/img/
COPY mods/ /usr/share/nginx/html/mods/
COPY video/ /usr/share/nginx/html/video/
COPY download/ /usr/share/nginx/html/download/
# nginx serves /js/* and /css/* with far-future cache headers. Stamp a build-unique
# query onto the script/link URLs so every image build gets fresh browser cache keys.
ARG BUILD_TAG=""
RUN TAG="${BUILD_TAG:-$(date +%Y%m%d%H%M%S)}" && \
    sed -i -E \
        -e "s#(src=\"/?js/[^\"?]+)#\1?v=${TAG}#g" \
        -e "s#(href=\"/?css/[^\"?]+)#\1?v=${TAG}#g" \
        /usr/share/nginx/html/index.html /usr/share/nginx/html/mods/index.html && \
    sed -i -E \
        -e "s#(/(img/mods|video)/[a-z0-9-]+\.(webp|jpg|webm|mp4))#\1?v=${TAG}#g" \
        -e "s#(\"/download/[A-Za-z0-9-]+\.(zip|streamDeckPlugin))#\1?v=${TAG}#g" \
        /usr/share/nginx/html/mods/index.html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://127.0.0.1/health || exit 1
CMD ["nginx", "-g", "daemon off;"]

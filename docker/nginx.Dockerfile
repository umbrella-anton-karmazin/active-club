FROM nginx:alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf.template
COPY docker/nginx-entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh
ENTRYPOINT ["sh", "/entrypoint.sh"]

# WordPress for the landing site, with everything that is "code" baked into the image.
#
# Build contexts (see docker-compose.yml `additional_contexts`):
#   theme            -> wordpress-theme/theme
#   nextrevalidate   -> wordpress-theme/next-revalidate
FROM wordpress:6.6-apache

# WP-CLI, so `docker exec -u www-data wp_landing wp ...` works and survives container re-creation.
RUN curl -fsSL -o /usr/local/bin/wp \
      https://raw.githubusercontent.com/wp-cli/builds/gh-pages/phar/wp-cli.phar \
    && chmod +x /usr/local/bin/wp \
    && wp --info --allow-root >/dev/null

# Code owned by the repo. wp-content is a volume, so ch-entrypoint copies these into it on every start.
COPY --from=theme . /usr/src/ch/theme
COPY --from=nextrevalidate . /usr/src/ch/plugins/next-revalidate

# Provisioning: plugin manifest, options, migrations, data. Run with `ch-provision [plan|apply]`.
COPY wp /usr/local/share/ch
COPY ch-entrypoint.sh /usr/local/bin/ch-entrypoint
COPY ch-provision /usr/local/bin/ch-provision
RUN chmod +x /usr/local/bin/ch-entrypoint /usr/local/bin/ch-provision

ENTRYPOINT ["ch-entrypoint"]
CMD ["apache2-foreground"]

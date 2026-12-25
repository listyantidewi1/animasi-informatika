FROM ubuntu:24.04
COPY ca.crt /ca.crt
ARG https_proxy
ARG http_proxy
RUN sed -i "s#http://#https://#g" /etc/apt/sources.list.d/ubuntu.sources && apt-get -o Acquire::https::CaInfo=/ca.crt update >/dev/null && DEBIAN_FRONTEND=noninteractive apt-get -o Acquire::https::CaInfo=/ca.crt install -y --no-install-recommends ca-certificates systemd systemd-sysv dbus curl openssl apache2-utils bzip2 iproute2 iputils-ping ufw nano less cron sudo mariadb-server mariadb-client tzdata jq && rm -rf /var/lib/apt/lists/*
RUN systemctl mask systemd-logind getty.target console-getty.service systemd-resolved 2>/dev/null; ln -sf /usr/share/zoneinfo/Asia/Jakarta /etc/localtime; echo Asia/Jakarta > /etc/timezone; true
STOPSIGNAL SIGRTMIN+3
CMD ["/sbin/init"]

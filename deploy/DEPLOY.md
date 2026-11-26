# Deploying www.kuber.co.zw on the VPS

The site runs in one small container on the **`kuber-proxy`** Docker network, the same
network as Nginx Proxy Manager. It **publishes no ports**: port 80 is only reachable
inside that network. Nginx Proxy Manager forwards the domain to it and handles HTTPS.

```
Internet ──443──▶ Nginx Proxy Manager ──(kuber-proxy network)──▶ kuber-website:80
                                                                   (no host ports)
```

The container serves the built site with a lightweight nginx of its own. That nginx is
internal only: it is what turns the static files into a web server Nginx Proxy Manager
can forward to.

A second container, **`kuber-website-domain-api`**, runs the domain search
(`/api/domain-check`). It is a small Node server with no dependencies, on a private
network that only the website container can reach. nginx forwards `/api/` to it, so
Nginx Proxy Manager still only needs the one proxy host.

```
kuber-website (nginx) ──/api/──▶ kuber-website-domain-api:3000 ──▶ api.name.co.zw
                        (private "internal" network, no ports published)
```

## Server layout

```
/opt/kuber/websites/
└── kuber.co.zw/            ← this repository
    ├── docker-compose.yml
    ├── .env               (copied from .env.example)
    ├── Dockerfile
    └── deploy/
```

## First deployment

```sh
# 1. Confirm the proxy network name (should list kuber-proxy)
docker network ls | grep kuber-proxy

# 2. Get the code
sudo mkdir -p /opt/kuber/websites
cd /opt/kuber/websites
sudo git clone <repository-url> kuber.co.zw
cd kuber.co.zw
cp .env.example .env
nano .env                    # set NAME_CO_ZW_API_KEY (the name.co.zw registrar key)

# 3. Build and start
docker compose up -d --build
docker compose ps            # both containers should become (healthy)
```

## Nginx Proxy Manager

**Hosts → Proxy Hosts → Add Proxy Host**

| Field | Value |
|---|---|
| Domain Names | `www.kuber.co.zw`, `kuber.co.zw` |
| Scheme | `http` |
| Forward Hostname / IP | `kuber-website` |
| Forward Port | `80` |
| Block Common Exploits | on |
| Websockets Support | off (not needed) |

**SSL tab:** request a new Let's Encrypt certificate, and turn on **Force SSL** and **HTTP/2 Support**.

**Canonical domain:** the site's SEO tags use `https://www.kuber.co.zw`. To send
`kuber.co.zw` to `www`, remove it from the proxy host above and add a
**Redirection Host** for `kuber.co.zw` → `www.kuber.co.zw` (HTTP code 301, preserve path on,
with its own SSL certificate).

Point DNS for `kuber.co.zw` and `www.kuber.co.zw` (A records) at the VPS before requesting certificates.

## Updating the site

```sh
cd /opt/kuber/websites/kuber.co.zw
git pull
docker compose up -d --build
docker image prune -f
```

The old container keeps serving until the new image has finished building, and Nginx Proxy
Manager needs no changes, because the container name stays the same.

### Rolling back

Set a tag in `.env` (`IMAGE_TAG=2026-11-25`) before each build. To go back, set `IMAGE_TAG` to
the previous tag and run `docker compose up -d` (without `--build`).

## Checks and troubleshooting

```sh
docker compose ps
docker compose logs -f website

# Test from inside the proxy network (no host port exists)
docker run --rm --network kuber-proxy curlimages/curl -sI http://kuber-website/healthz

# Domain search end to end (through nginx to the API)
docker run --rm --network kuber-proxy curlimages/curl -s "http://kuber-website/api/domain-check?name=google"
# → {"domain":"google.co.zw","status":"taken"}
docker compose logs -f domain-api
```

| Problem | Likely cause |
|---|---|
| `network kuber-proxy declared as external, but could not be found` | The network name differs. Check `docker network ls` and set `PROXY_NETWORK` in `.env`. |
| `502 Bad Gateway` in Nginx Proxy Manager | The container isn't running or healthy, or the Forward Hostname isn't `kuber-website`. |
| `container name already in use` | Another container uses that name. Change `CONTAINER_NAME` in `.env` and in the proxy host. |
| Domain search says "temporarily unavailable" | `NAME_CO_ZW_API_KEY` is missing from `.env`. Add it and run `docker compose up -d`. |
| Domain search says "We couldn't check that right now" | The API container is down, or the registrar rejected the key. Check `docker compose logs domain-api`. |
| Domain search says "Lots of searches right now" | One visitor passed 30 searches a minute. Change `DOMAIN_API_RATE_LIMIT` under `domain-api` → `environment` if needed. |
| Old page after updating | Hard-refresh. Only `index.html` is uncached; turn off "Cache Assets" in the proxy host if it's on. |

## After going live

- In Google Search Console, resubmit `https://www.kuber.co.zw/sitemap.xml`.
- `vercel.json` is only used by Vercel. Keep it or delete it once Vercel is no longer used.

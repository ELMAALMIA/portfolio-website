# CI/CD of ayoub.elmaalmi.com

```
push on main ─► GitHub CI (.github/workflows/ci.yml): builds the Docker image and checks that the page answers
                    │ green
                    ▼
             CI moves the "production" branch to that commit
                    │
VPS timer (2 min) ─► /usr/local/bin/ayoub-deploy.sh: builds the image on the server, replaces the container
                     "portfolio-app", checks https://ayoub.elmaalmi.com and puts the previous image back if it fails
```

The GitHub Pages workflow (.github/workflows/nextjs.yml) still publishes a static copy on GitHub Pages.

## On the server (`/srv/ayoub-portfolio/`)

| Path | What it is |
|---|---|
| `repo/` | clone of this repository, branch `production` |
| `docker-compose.yml` | copy of `deploy/docker-compose.yml` |
| `env.production` | the three `NEXT_PUBLIC_EMAILJS_*` values (root only, never committed) |
| `.deployed-commit` / `.failed-commit` | last deployed commit / last commit that failed (not retried) |

The files in `deploy/` are **not** updated on the server automatically: after changing one, copy it again.
The former manual setup in `/var/www/html/ayoub.elmaalmi.com` is no longer used: do not run `docker compose` there.

```bash
journalctl -u ayoub-deploy -n 40      # what the last deployments did
systemctl start ayoub-deploy          # deploy now
rm /srv/ayoub-portfolio/.failed-commit && systemctl start ayoub-deploy   # retry a failed commit
```

Go back by hand to the previous version:

```bash
docker tag ayoub-portfolio:previous ayoub-portfolio:current
docker compose -f /srv/ayoub-portfolio/docker-compose.yml up -d --force-recreate
```

Anyone who can push to `main` decides what is built and run on the server (the build runs with Docker as root).

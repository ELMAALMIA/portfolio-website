#!/usr/bin/env bash
# Pull-based deployment of ayoub.elmaalmi.com (runs on the VPS, as root, every 2 minutes).
# When the "production" branch moves (CI passed on main): build the image, replace the container,
# check the site, and put the previous image back if the check fails.
set -euo pipefail

BASE=/srv/ayoub-portfolio
REPO=$BASE/repo
URL=https://github.com/ELMAALMIA/portfolio-website.git   # public repository: no key needed
SITE=https://ayoub.elmaalmi.com/
STAMP=$BASE/.deployed-commit
FAILED=$BASE/.failed-commit
IMAGE=ayoub-portfolio
CONTAINER=portfolio-app      # the shared proxy sends ayoub.elmaalmi.com to this name
PROJECT=ayoub-portfolio

if [ ! -d "$REPO/.git" ]; then
    git clone --quiet --branch production "$URL" "$REPO"
fi
cd "$REPO"
git fetch --quiet origin production
target=$(git rev-parse origin/production)
if [ "$target" = "$(cat "$STAMP" 2>/dev/null || true)" ]; then exit 0; fi     # nothing new
if [ "$target" = "$(cat "$FAILED" 2>/dev/null || true)" ]; then exit 0; fi    # already failed: wait for a new commit
git reset --quiet --hard "$target"
short=$(git rev-parse --short "$target")

# Values the build needs (EmailJS identifiers, visible in the page by design): kept on the server only
set -a
. "$BASE/env.production"
set +a

echo "building $short"
if ! docker build --quiet -t "$IMAGE:$short" \
        --build-arg NEXT_PUBLIC_EMAILJS_SERVICE_ID \
        --build-arg NEXT_PUBLIC_EMAILJS_TEMPLATE_ID \
        --build-arg NEXT_PUBLIC_EMAILJS_PUBLIC_KEY \
        . > /dev/null; then
    echo "$target" > "$FAILED"
    echo "BUILD FAILED for $short: the running site is unchanged"
    exit 1
fi

# keep the image that is running now, to be able to go back to it
running=$(docker inspect "$CONTAINER" --format '{{.Image}}' 2>/dev/null || true)
if [ -n "$running" ]; then
    docker tag "$running" "$IMAGE:previous"
    # a container created another way (the former manual setup) would block the name
    if [ "$(docker inspect "$CONTAINER" --format '{{index .Config.Labels "com.docker.compose.project"}}')" != "$PROJECT" ]; then
        docker rm -f "$CONTAINER" > /dev/null
    fi
fi
docker tag "$IMAGE:$short" "$IMAGE:current"

start() { docker compose -f "$BASE/docker-compose.yml" up -d --force-recreate; }
healthy() {
    for _ in $(seq 1 30); do
        if [ "$(docker inspect "$CONTAINER" --format '{{.State.Health.Status}}' 2>/dev/null)" = healthy ] &&
           [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$SITE")" = 200 ]; then
            return 0
        fi
        sleep 4
    done
    return 1
}

if start && healthy; then
    echo "$target" > "$STAMP"
    rm -f "$FAILED"
    echo "Deployed $(git log -1 --format='%h %s' "$target")"
    # keep the three most recent builds
    docker images "$IMAGE" --format '{{.Tag}}' | grep -vE '^(current|previous)$' | tail -n +4 |
        xargs -r -I{} docker rmi "$IMAGE:{}" > /dev/null || true
else
    echo "$target" > "$FAILED"
    echo "NEW VERSION UNHEALTHY: going back to the previous image"
    if docker image inspect "$IMAGE:previous" > /dev/null 2>&1; then
        docker tag "$IMAGE:previous" "$IMAGE:current"
        if start && healthy; then echo "previous version restored"; else echo "RESTORE FAILED: check docker logs $CONTAINER"; fi
    fi
    exit 1
fi

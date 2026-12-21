#!/bin/bash

# Reserve every published @openriti/* package name on npm, so its trusted
# publisher can be configured before the first release.
#
# npm cannot configure a trusted publisher for a package that does not exist
# yet, and the release workflow publishes only through trusted publishing (no
# token). So a brand-new package needs one first version published by hand.
# This script publishes a placeholder `0.0.0-bootstrap.0` under the `bootstrap`
# dist-tag for each package that is not on the registry yet. It holds no code,
# and it does not set `latest`: the release workflow sets the real dist-tags.
#
# Order for a new package (or the move from @openchoreo to @openriti):
#   1. scripts/bootstrap-npm-packages.sh --execute
#   2. scripts/configure-npm-trusted-publishers.sh --execute
#   3. release as usual
#   4. after the first real @openriti release:
#      scripts/bootstrap-npm-packages.sh --deprecate-old
#
# Prerequisites
#   - npm >= 11.5.1
#   - an interactive npm session    (`npm login`; publish rights on @openriti)
#   - 2FA on the npm account; npm asks for a one-time password per publish
#
# Usage
#   scripts/bootstrap-npm-packages.sh                  # show what is missing
#   scripts/bootstrap-npm-packages.sh --execute        # publish placeholders
#   scripts/bootstrap-npm-packages.sh --deprecate-old  # deprecate @openchoreo/*

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"

REGISTRY="https://registry.npmjs.org"
REPOSITORY_URL="https://github.com/openriti-platform/backstage-plugins.git"
BOOTSTRAP_VERSION="0.0.0-bootstrap.0"
BOOTSTRAP_TAG="bootstrap"

MODE="dry-run"
case "${1:-}" in
    --execute) MODE="execute" ;;
    --deprecate-old) MODE="deprecate-old" ;;
    "") ;;
    *)
        echo "Usage: $0 [--execute|--deprecate-old]" >&2
        exit 1
        ;;
esac

# Same source as configure-npm-trusted-publishers.sh: the `linked` group in the
# changeset config is the published set.
mapfile -t PACKAGES < <(
    node -e '
        const config = require("'"${ROOT_DIR}"'/.changeset/config.json");
        for (const name of (config.linked || []).flat()) console.log(name);
    '
)

# The name each package had before the move to @openriti.
old_name() {
    echo "$1" | sed -e 's#^@openriti/#@openchoreo/#' -e 's#openriti#openchoreo#g'
}

exists() {
    npm view "$1" name --registry "${REGISTRY}" >/dev/null 2>&1
}

failed=()

if [ "${MODE}" = "deprecate-old" ]; then
    for pkg in "${PACKAGES[@]}"; do
        old="$(old_name "${pkg}")"
        if ! exists "${old}"; then
            echo "skip    ${old} (not on the registry)"
            continue
        fi
        if ! exists "${pkg}"; then
            echo "skip    ${old} (${pkg} is not published yet)"
            continue
        fi
        echo "== deprecate ${old} -> ${pkg}"
        npm deprecate "${old}" \
            "OpenChoreo is now OpenRiti. This package moved to ${pkg}." \
            --registry "${REGISTRY}" || failed+=("${old}")
    done
else
    work="$(mktemp -d)"
    trap 'rm -rf "${work}"' EXIT
    for pkg in "${PACKAGES[@]}"; do
        if exists "${pkg}"; then
            echo "exists  ${pkg}"
            continue
        fi
        if [ "${MODE}" = "dry-run" ]; then
            echo "missing ${pkg} (would publish ${BOOTSTRAP_VERSION} --tag ${BOOTSTRAP_TAG})"
            continue
        fi
        dir="${work}/$(echo "${pkg}" | tr '/@' '__')"
        mkdir -p "${dir}"
        (cd "${dir}" && PKG="${pkg}" VERSION="${BOOTSTRAP_VERSION}" REPO="${REPOSITORY_URL}" node -e '
            const fs = require("fs");
            fs.writeFileSync("package.json", JSON.stringify({
                name: process.env.PKG,
                version: process.env.VERSION,
                description: "Placeholder that reserves this name. Releases are published from the OpenRiti Backstage plugins repository.",
                license: "Apache-2.0",
                repository: { type: "git", url: process.env.REPO },
                files: ["README.md"],
            }, null, 2) + "\n");
            fs.writeFileSync("README.md", `# ${process.env.PKG}\n\nThis version only reserves the package name. Use a released version instead.\n`);
        ')
        echo "== publish ${pkg}@${BOOTSTRAP_VERSION} --tag ${BOOTSTRAP_TAG}"
        (cd "${dir}" && npm publish \
            --access public \
            --tag "${BOOTSTRAP_TAG}" \
            --registry "${REGISTRY}") || failed+=("${pkg}")
    done
fi

echo
if [ "${#failed[@]}" -gt 0 ]; then
    echo "FAILED for ${#failed[@]} package(s):"
    printf '  %s\n' "${failed[@]}"
    exit 1
fi
if [ "${MODE}" = "dry-run" ]; then
    echo "Dry run only. Re-run with --execute to publish the placeholders."
fi

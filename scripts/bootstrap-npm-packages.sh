#!/bin/bash

# Reserve every published @openriti/* package name on npm, so its trusted
# publisher can be configured before the first release.
#
# npm cannot configure a trusted publisher for a package that does not exist
# yet, and the release workflow publishes only through trusted publishing (no
# token). So a brand-new package needs one first version published by hand.
# This script publishes a placeholder `0.0.0-bootstrap.0` for each package that
# is not on the registry yet. It holds no code.
#
# npm points `latest` at the first version of a package, whatever `--tag` says,
# and a prerelease published with `--tag next` does not move it. So after the
# first release, run this script with --remove-placeholders: it points `latest`
# at the released version (the `next` one during a prerelease cycle), drops the
# `bootstrap` tag and deprecates the placeholder.
#
# Order for a new package:
#   1. scripts/bootstrap-npm-packages.sh --execute
#   2. scripts/configure-npm-trusted-publishers.sh --execute
#   3. release as usual
#   4. scripts/bootstrap-npm-packages.sh --remove-placeholders --execute
#
# Prerequisites
#   - bash >= 3.2, npm >= 11.5.1
#   - an interactive npm session    (`npm login`; publish rights on @openriti)
#   - 2FA on the npm account; npm asks for a one-time password per write
#
# Usage
#   scripts/bootstrap-npm-packages.sh                        # show what is missing
#   scripts/bootstrap-npm-packages.sh --execute              # publish placeholders
#   scripts/bootstrap-npm-packages.sh --remove-placeholders  # show the cleanup
#   scripts/bootstrap-npm-packages.sh --remove-placeholders --execute

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"

REGISTRY="https://registry.npmjs.org"
REPOSITORY_URL="https://github.com/openriti-platform/backstage-plugins.git"
BOOTSTRAP_VERSION="0.0.0-bootstrap.0"
BOOTSTRAP_TAG="bootstrap"

ACTION="reserve"
EXECUTE=false
for arg in "$@"; do
    case "${arg}" in
        --execute) EXECUTE=true ;;
        --remove-placeholders) ACTION="remove" ;;
        *)
            echo "Usage: $0 [--remove-placeholders] [--execute]" >&2
            exit 1
            ;;
    esac
done

# Same source as configure-npm-trusted-publishers.sh: the `linked` group in the
# changeset config is the published set.
PACKAGES=()
while IFS= read -r name; do
    PACKAGES+=("${name}")
done < <(
    node -e '
        const config = require("'"${ROOT_DIR}"'/.changeset/config.json");
        for (const name of (config.linked || []).flat()) console.log(name);
    '
)

if [ "${#PACKAGES[@]}" -eq 0 ]; then
    echo "ERROR: no published packages found in .changeset/config.json" >&2
    exit 1
fi

# 0 = on the registry, 1 = not found. Any other error stops the script, so a
# network or auth failure is never read as "missing".
exists() {
    local out
    if out="$(npm view "$1" name --registry "${REGISTRY}" 2>&1)"; then
        return 0
    fi
    if grep -q 'E404' <<<"${out}"; then
        return 1
    fi
    echo "ERROR: could not look up $1:" >&2
    echo "${out}" >&2
    exit 1
}

reserve() {
    local pkg="$1" dir
    if exists "${pkg}"; then
        echo "exists  ${pkg}"
        return 0
    fi
    if [ "${EXECUTE}" = false ]; then
        echo "missing ${pkg} (would publish ${BOOTSTRAP_VERSION} --tag ${BOOTSTRAP_TAG})"
        return 0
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
        --registry "${REGISTRY}")
}

remove_placeholder() {
    local pkg="$1" plan release move_latest
    if ! exists "${pkg}"; then
        echo "missing ${pkg} (nothing to clean up)"
        return 0
    fi
    # Prints "<release> <move latest: yes|no>", "clean" or "unreleased".
    plan="$(npm view "${pkg}" versions dist-tags time --json --registry "${REGISTRY}" \
        | BOOTSTRAP="${BOOTSTRAP_VERSION}" node -e '
            const b = process.env.BOOTSTRAP;
            const v = JSON.parse(require("fs").readFileSync(0, "utf8"));
            const versions = [].concat(v.versions || []);
            const tags = v["dist-tags"] || {};
            if (!versions.includes(b)) { console.log("clean"); process.exit(0); }
            const others = versions.filter(x => x !== b)
                .sort((x, y) => new Date(v.time[x]) - new Date(v.time[y]));
            const release = tags.latest && tags.latest !== b
                ? tags.latest
                : tags.next || others[others.length - 1];
            if (!release) { console.log("unreleased"); process.exit(0); }
            console.log(`${release} ${tags.latest === b ? "yes" : "no"}`);
        ')" || return 1
    case "${plan}" in
        clean)
            echo "clean   ${pkg}"
            return 0
            ;;
        unreleased)
            echo "skip    ${pkg} (no release yet, keep the placeholder)"
            return 0
            ;;
    esac
    release="${plan% *}"
    move_latest="${plan#* }"
    if [ "${EXECUTE}" = false ]; then
        if [ "${move_latest}" = yes ]; then
            echo "would   ${pkg}: point latest at ${release}, deprecate ${BOOTSTRAP_VERSION}"
        else
            echo "would   ${pkg}: deprecate ${BOOTSTRAP_VERSION}"
        fi
        return 0
    fi
    echo "== ${pkg}"
    if [ "${move_latest}" = yes ]; then
        npm dist-tag add "${pkg}@${release}" latest --registry "${REGISTRY}" || return 1
    fi
    npm dist-tag rm "${pkg}" "${BOOTSTRAP_TAG}" --registry "${REGISTRY}" >/dev/null 2>&1 || true
    npm deprecate "${pkg}@${BOOTSTRAP_VERSION}" \
        "Placeholder that only reserved the name. Use a released version." \
        --registry "${REGISTRY}"
}

failed=()

work="$(mktemp -d)"
trap 'rm -rf "${work}"' EXIT
for pkg in "${PACKAGES[@]}"; do
    if [ "${ACTION}" = reserve ]; then
        reserve "${pkg}" || failed+=("${pkg}")
    else
        remove_placeholder "${pkg}" || failed+=("${pkg}")
    fi
done

echo
if [ "${#failed[@]}" -gt 0 ]; then
    echo "FAILED for ${#failed[@]} package(s):"
    printf '  %s\n' "${failed[@]}"
    exit 1
fi
if [ "${EXECUTE}" = false ]; then
    echo "Dry run only. Re-run with --execute to apply."
fi

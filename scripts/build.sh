#!/usr/bin/env bash
# Build the deployable site into dist/: inline the CSS, concat the four
# classic scripts into one bundle, copy static assets. Sources stay
# untouched; dist/ is a CI artifact (also runnable locally to preview).
#
# JS order matches the <script> tags in index.html: i18n -> main -> dust ->
# laser. The files are classic scripts with no import/export between them,
# so plain concat is a valid bundle. three.js stays out: dust.js fetches it
# from the CDN lazily when the hero is seen.
set -euo pipefail
cd "$(dirname "$0")/.."

rm -rf dist
mkdir -p dist/js dist/img dist/fonts dist/content dist/admin

BUNDLE_FILES="js/i18n.js js/main.js js/dust.js js/laser.js"
# shellcheck disable=SC2086  # word splitting is intended: fixed list of paths
cat ${BUNDLE_FILES} > dist/js/app.js
# Guard: a new js/*.js missing from BUNDLE_FILES would ship silently absent.
for f in js/*.js; do
  case " ${BUNDLE_FILES} " in
    *" ${f}"*) ;;
    *) echo "build.sh: ${f} not in BUNDLE_FILES" >&2; exit 1 ;;
  esac
done

python3 - <<'EOF'
css = open('css/style.css').read().replace('../', '')  # css/ -> root paths
html = open('index.html').read()
html = html.replace('<link rel="stylesheet" href="css/style.css">',
                    '<style>\n' + css + '</style>')
lines = html.splitlines(keepends=True)
out, first_script = [], True
for line in lines:
    s = line.strip()
    if s.startswith('<script src="js/') and s != '<script src="js/app.js"></script>':
        if first_script:
            out.append('  <script src="js/app.js"></script>\n')
            first_script = False
        continue  # drop the other three tags; comments around them stay
    out.append(line)
open('dist/index.html', 'w').writelines(out)
EOF

cp -R img/. dist/img/
cp -R admin/. dist/admin/
cp -R content/. dist/content/
cp -R fonts/. dist/fonts/
cp fonts/*.woff2 dist/fonts/

# Self-check: bundle parses, catalogue JSON parses with unique slug ids
# (ids back deep links, so duplicates would break them), no stale references.
node --check dist/js/app.js
python3 -c "import json,sys; ids=[i['id'] for i in json.load(open('content/products.json'))['products']]; sys.exit('build.sh: duplicate id in content/products.json' if len(ids)!=len(set(ids)) else 0)"
if grep -q 'script src="js/\(i18n\|main\|dust\|laser\)\.js"\|link rel="stylesheet"\|\.\./' dist/index.html; then
  echo "build.sh: stale reference in dist/index.html" >&2
  exit 1
fi
grep -q '<style>' dist/index.html && grep -q 'js/app.js' dist/index.html
echo "build.sh: dist/ OK ($(du -sh dist | cut -f1))"
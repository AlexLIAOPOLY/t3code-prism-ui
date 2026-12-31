#!/bin/sh
# One command: ./install.sh /path/to/t3code-enhancer [--no-companions]
set -eu
[ $# -ge 1 ] || { echo "Usage: ./install.sh /path/to/t3code-enhancer [--no-companions]"; exit 2; }
dir=$1; shift
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Node.js 18 or newer is required"; exit 1; }
command -v python3 >/dev/null || { echo "Python 3.9 or newer is required"; exit 1; }
node --test test/prism.test.mjs >/dev/null
node scripts/install-overlay.mjs --enhancer-dir "$dir" --apply --protect "$@"
[ "$(uname)" = Darwin ] && python3 server/install_service.py || echo "Start the stats service with: python3 server/prism_stats.py"
echo "Done. Now rebuild/apply your t3code-enhancer bundle, then open Settings > Appearance > Prism."

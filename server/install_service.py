#!/usr/bin/env python3
"""Run prism_stats.py at login on macOS. Use --uninstall to remove it."""
import os
import plistlib
import shutil
import subprocess
import sys
from pathlib import Path

LABEL = "io.github.t3code-prism-ui.stats"
home = Path.home()
dest = home / "Library/Application Support/t3code-prism-ui/prism_stats.py"
plist = home / "Library/LaunchAgents" / (LABEL + ".plist")
domain = "gui/%d" % os.getuid()

if sys.platform != "darwin":
    sys.exit("Only macOS has an installer. Elsewhere run: python3 server/prism_stats.py")
subprocess.run(["launchctl", "bootout", domain + "/" + LABEL], capture_output=True)
if "--uninstall" in sys.argv:
    plist.unlink(missing_ok=True)
    dest.unlink(missing_ok=True)
    sys.exit(0)
dest.parent.mkdir(parents=True, exist_ok=True)
shutil.copy2(Path(__file__).with_name("prism_stats.py"), dest)
plist.parent.mkdir(parents=True, exist_ok=True)
plist.write_bytes(plistlib.dumps({"Label": LABEL, "ProgramArguments": [sys.executable, str(dest)],
                                  "RunAtLoad": True, "KeepAlive": True, "ThrottleInterval": 30}))
subprocess.run(["launchctl", "bootstrap", domain, str(plist)], check=True)
print("Stats service running on 127.0.0.1:18482")

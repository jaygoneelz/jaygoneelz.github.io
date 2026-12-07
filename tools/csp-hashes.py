"""Refresh the script-src hashes in a page's Content-Security-Policy meta tag.

Run after editing any inline <script>:  python3 tools/csp-hashes.py index.html
"""
import base64, hashlib, re, sys

for path in sys.argv[1:] or ['index.html']:
    html = open(path, encoding='utf-8').read()
    hashes = ["'sha256-%s'" % base64.b64encode(hashlib.sha256(s.encode('utf-8')).digest()).decode()
              for s in re.findall(r'<script>(.*?)</script>', html, re.S)]
    new, n = re.subn(r"(script-src 'self')(?: 'sha256-[^']+')*", r"\1 " + ' '.join(hashes), html, count=1)
    if not n:
        sys.exit(f'{path}: no script-src directive found')
    open(path, 'w', encoding='utf-8').write(new)
    print(f'{path}: {len(hashes)} inline script hashes')

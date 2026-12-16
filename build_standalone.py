#!/usr/bin/env python3
"""index.html + style.css + app.js + assets/ 를 하나의 HTML 파일로 합칩니다. (인터넷/서버 없이 더블클릭으로 열기 가능)"""
import base64, mimetypes, os, re, sys
root = os.path.dirname(os.path.abspath(__file__))
def b64(path):
    mt = {'.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.woff':'font/woff'}.get(os.path.splitext(path)[1],'application/octet-stream')
    return 'data:%s;base64,%s' % (mt, base64.b64encode(open(path,'rb').read()).decode())
html = open(os.path.join(root,'index.html'),encoding='utf8').read()
css = open(os.path.join(root,'style.css'),encoding='utf8').read()
css = re.sub(r"url\('(assets/fonts/[^']+)'\)", lambda m: "url('%s')" % b64(os.path.join(root,m.group(1))), css)
assets = {}
for d,_,fs in os.walk(os.path.join(root,'assets')):
    for f in fs:
        p = os.path.join(d,f); rel = os.path.relpath(p,root).replace(os.sep,'/')
        if rel.startswith('assets/fonts/') or rel.startswith('assets/lib'): continue
        assets[rel] = b64(p)
import json
html = html.replace('<link rel="stylesheet" href="style.css">','<style>\n'+css+'\n</style>')
def inline_js(m):
    src = m.group(1)
    code = open(os.path.join(root,src),encoding='utf8').read().replace('</script>','<\\/script>')
    return '<script>\n'+code+'\n</script>'
pre = '<script>window.__ASSETS='+json.dumps(assets)+';</script>\n'
html = html.replace('<script src="assets/lib/jszip.min.js"></script>', pre+'<script src="assets/lib/jszip.min.js"></script>')
html = re.sub(r'<script src="([^"]+)"></script>', inline_js, html)
out = sys.argv[1] if len(sys.argv)>1 else os.path.join(root,'homvata_update_maker_standalone.html')
open(out,'w',encoding='utf8').write(html)
print(out, round(os.path.getsize(out)/1e6,1),'MB')

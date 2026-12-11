import re, sys, io, html

HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#080e1c">
<meta name="description" content="{desc}">
<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">
<title>{title} &middot; Linear Algebra &middot; Study Hub</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%235ee7f7'/%3E%3Cstop offset='1' stop-color='%23a78bfa'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='16' fill='url(%23g)'/%3E%3Ctext x='32' y='46' font-size='40' font-family='Arial' font-weight='bold' text-anchor='middle' fill='%23081020'%3E%CE%B1%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/style.css">
<link rel="stylesheet" href="assets/la.css">
</head>
<body>
<div class="amb a"></div><div class="amb b"></div>
<header class="top"><div class="wrap">
  <a class="brand" href="../index.html"><span class="logo">&alpha;</span><span>Study <span class="sl">Hub</span> <span class="cc">&middot; ALPHA</span></span><span class="cc">FCI LUXOR</span></a>
  <div class="topmeta">CS &middot; LEVEL 2<br>LUXOR UNIVERSITY</div>
</div></header>
<main class="wrap">
  <section class="hero">
    <a class="backlink" href="sections.html">&#8592; Sections</a>
    <div class="eyebrow" style="margin-top:18px">{eyebrow} <span class="sep">&middot;</span> <span class="arx">{ar}</span></div>
    <h1>{h1}</h1>
    <p class="subtitle">{sub}</p>
    <div class="stats">{pills}</div>
  </section>
  <article class="lesson">
{body}
  </article>
  <nav class="secnav">{nav}</nav>
</main>
<footer><div class="wrap"><span>Study Hub &middot; ALPHA &middot; <b>FCI Luxor University</b></span><span>Linear Algebra &middot; Section {n}</span></div></footer>
</body>
</html>
'''

def rowsplit(s):
    import re as _re
    s = _re.sub(r'&([a-zA-Z]+);', lambda m: '\x01' + m.group(1) + '\x02', s)
    parts = s.split(';')
    return [_re.sub(r'\x01([a-zA-Z]+)\x02', lambda m: '&' + m.group(1) + ';', p) for p in parts]

def cells(rows):
    return [r.split() for r in rowsplit(rows)]

def M(rows):
    g = cells(rows)
    n = max(len(r) for r in g)
    cols = "repeat(%d,auto)" % n
    body = "".join("<span>%s</span>" % c for r in g for c in r)
    return ('<span class="mat"><span class="br l"></span><span class="g" style="grid-template-columns:%s">%s</span><span class="br r"></span></span>' % (cols, body))

def DET(rows):
    g = cells(rows)
    n = max(len(r) for r in g)
    body = "".join("<span>%s</span>" % c for r in g for c in r)
    return ('<span class="mat"><span class="br bar"></span><span class="g" style="grid-template-columns:repeat(%d,auto)">%s</span><span class="br bar2"></span></span>' % (n, body))

def AUG(rows):
    left, right = [], []
    for r in rowsplit(rows):
        a, b = r.split('|', 1)
        left.append(a.split())
        right.append(b.split())
    lc = max(len(r) for r in left)
    rc = max(len(r) for r in right)
    lh = "".join("<span>%s</span>" % c for r in left for c in r)
    rh = "".join("<span>%s</span>" % c for r in right for c in r)
    return ('<span class="mat"><span class="br l"></span><span class="g" style="grid-template-columns:repeat(%d,auto)">%s</span>'
            '<span class="br" style="width:0;flex:0 0 0;border:0;border-left:1.4px solid #55688a"></span>'
            '<span class="g" style="grid-template-columns:repeat(%d,auto)">%s</span><span class="br r"></span></span>' % (lc, lh, rc, rh))

def F(num, den):
    return '<span class="frac"><span class="n">%s</span><span class="d">%s</span></span>' % (num, den)

def expand(s):
    tokens = {}

    def stash(m):
        key = "\x00F%d\x00" % len(tokens)
        tokens[key] = F(m.group(1), m.group(2))
        return key

    s = re.sub(r'\{\{F:([^|}]+)\|([^}]+)\}\}', stash, s)
    s = re.sub(r'\[\[F:([^|\]]+)\|([^\]]+)\]\]', stash, s)
    s = re.sub(r'\[\[M:([^\]]+)\]\]', lambda m: M(m.group(1)), s)
    s = re.sub(r'\[\[D:([^\]]+)\]\]', lambda m: DET(m.group(1)), s)
    s = re.sub(r'\[\[A:([^\]]+)\]\]', lambda m: AUG(m.group(1)), s)
    for k, v in tokens.items():
        s = s.replace(k, v)
    return s

if __name__ == "__main__":
    import json
    spec = json.load(open(sys.argv[1], encoding='utf-8'))
    body = open(sys.argv[2], encoding='utf-8').read()
    n = spec['n']
    pills = "".join('<span class="pill"><i class="dot"></i>%s</span>' % p for p in spec['pills'])
    prev_link = '<a href="section-%d.html">&#8592; Section %d</a>' % (n-1, n-1) if n > 1 else '<span></span>'
    nxt = '<a href="section-%d.html">Section %d &#8594;</a>' % (n+1, n+1) if n < 7 else '<a href="questions.html">Questions &#8594;</a>'
    nav = prev_link + '<span class="sp"></span>' + nxt
    out = HEAD.format(desc=spec['desc'], title=spec['title'], eyebrow=spec['eyebrow'], ar='الجبر الخطي',
                      h1=spec['h1'], sub=spec['sub'], pills=pills, body=expand(body).rstrip(), nav=nav, n=n)
    open('section-%d.html' % n, 'w', encoding='utf-8').write(out)
    print('section-%d.html' % n, len(out))

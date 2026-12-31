#!/usr/bin/env python3
"""Rebuilds the JSON-LD @graph on every page. Run from the repo root: python3 tools/build_schema.py
Keeps each page's existing FAQ questions and service text, and adds the linked entity graph around them.
Edit ORG below (phone, hours, geo, ratings only if real) and re-run."""
import re,json,glob,os
B='https://catalystadsco.online'
ORG_ID=B+'/#organization';WEB_ID=B+'/#website';FOUNDER_ID=B+'/our-story.html#founder'
SOCIAL=["https://www.instagram.com/catalystadsco/","https://www.facebook.com/profile.php?id=61590844766527","https://www.linkedin.com/company/catalyst-ads-co/","https://x.com/catalystadsco","https://www.youtube.com/@CatalystAdsco-e5v"]
SVC_ORDER=['meta-ads','google-ads','linkedin-lead-generation','ai-search-visibility','landing-pages-cro','reporting-optimisation']
BLOG_DATES={'meta-pixel-setup-checklist':'2026-10-26','diwali-digital-marketing-every-business-needs':'2026-11-08','launch-startup-social-media-and-ads-30-day-plan':'2026-11-17'}

def ldblocks(h):
    out=[]
    for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S):
        d=json.loads(j);out+=d if isinstance(d,list) else d.get('@graph',[d])
    return out
def meta(h,p):
    m=re.search(r'<meta (?:name|property)="%s" content="(.*?)"'%p,h);return m.group(1) if m else None
def title(h):return re.search(r'<title>(.*?)</title>',h,re.S).group(1).strip()
def url_of(f):return B+'/' if f=='index.html' else B+'/'+f
lastmod={}
sm=open('sitemap.xml').read()
for loc,lm in re.findall(r'<loc>(.*?)</loc>\s*<lastmod>(.*?)</lastmod>',sm):lastmod[loc]=lm
def lm(u):return lastmod.get(u) or lastmod.get(u.rstrip('/')) or lastmod.get(B+'/')

pages={f:open(f).read() for f in glob.glob('*.html')+glob.glob('*/*.html') if not f.startswith('google')}
svc={}
for s in SVC_ORDER:
    for b in ldblocks(pages['services/%s.html'%s]):
        if b.get('@type')=='Service':svc[s]=b

org={"@type":"ProfessionalService","@id":ORG_ID,"name":"Catalyst Ads Co.","legalName":"Catalyst Ads Co.","url":B+"/",
 "description":"Bengaluru digital marketing agency offering performance marketing (Meta Ads, Google Ads, LinkedIn lead generation), landing page optimisation and AI search visibility (AEO/GEO).",
 "logo":{"@type":"ImageObject","@id":B+"/#logo","url":B+"/apple-touch-icon.png","contentUrl":B+"/apple-touch-icon.png","width":180,"height":180,"caption":"Catalyst Ads Co."},
 "image":B+"/assets/og-image.jpg",
 "email":"Catalystadscompany@gmail.com","telephone":"+919798948007",
 "address":{"@type":"PostalAddress","streetAddress":"42/2, Bannerghatta Road, Bannerghatta","addressLocality":"Bengaluru","addressRegion":"Karnataka","postalCode":"560083","addressCountry":"IN"},
 "areaServed":[{"@type":"City","name":"Bengaluru"},{"@type":"Country","name":"India"}],
 "contactPoint":[{"@type":"ContactPoint","contactType":"sales","telephone":"+919798948007","email":"Catalystadscompany@gmail.com","areaServed":"IN","availableLanguage":["English"]}],
 "founder":{"@id":FOUNDER_ID},
 "knowsAbout":["Meta Ads","Google Ads","LinkedIn lead generation","Landing page optimisation","Answer engine optimisation","Generative engine optimisation","Marketing reporting"],
 "sameAs":SOCIAL,
 "hasOfferCatalog":{"@type":"OfferCatalog","name":"Catalyst Ads Co. services","itemListElement":[{"@type":"Offer","itemOffered":{"@id":B+"/services/%s.html#service"%s}} for s in SVC_ORDER]}}
founder={"@type":"Person","@id":FOUNDER_ID,"name":"Ujjawal Kumar","alternateName":"Monk","jobTitle":"Founder","url":B+"/our-story.html","image":B+"/assets/founder.jpg","worksFor":{"@id":ORG_ID},"sameAs":["https://www.linkedin.com/in/ujjawalkumar06"]}
website={"@type":"WebSite","@id":WEB_ID,"url":B+"/","name":"Catalyst Ads Co.","description":org["description"],"inLanguage":"en-IN","publisher":{"@id":ORG_ID}}

def crumbs(u,items):
    return {"@type":"BreadcrumbList","@id":u+"#breadcrumb","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":x} for i,(n,x) in enumerate(items)]}
def faq(u,blocks):
    for b in blocks:
        if b.get('@type')=='FAQPage':
            return {"@type":"FAQPage","@id":u+"#faq","mainEntity":b['mainEntity'],"inLanguage":"en-IN","isPartOf":{"@id":u+"#webpage"}}
def webpage(f,h,u,typ='WebPage',extra=None):
    w={"@type":typ,"@id":u+"#webpage","url":u,"name":title(h),"description":meta(h,'description'),"inLanguage":"en-IN","isPartOf":{"@id":WEB_ID},"about":{"@id":ORG_ID},"publisher":{"@id":ORG_ID},
       "primaryImageOfPage":{"@type":"ImageObject","url":meta(h,'og:image') or B+"/assets/og-image.jpg"},"dateModified":lm(u)}
    if f!='index.html':w["breadcrumb"]={"@id":u+"#breadcrumb"}
    if extra:w.update(extra)
    return {k:v for k,v in w.items() if v}

HOME_CRUMB=("Home",B+"/")
def graph_for(f,h):
    u=url_of(f);blocks=ldblocks(h)
    o=dict(org)
    if f!="index.html":o.pop("hasOfferCatalog",None)
    g=[o,founder,website]
    if f=='index.html':
        g.append(webpage(f,h,u,extra={"mainEntity":{"@id":ORG_ID}}))
        for s in SVC_ORDER:
            sv=svc[s];g.append({"@type":"Service","@id":B+"/services/%s.html#service"%s,"name":sv['name'],"serviceType":sv.get('serviceType',sv['name']),"description":sv['description'],"url":B+"/services/%s.html"%s,"provider":{"@id":ORG_ID},"areaServed":org["areaServed"]})
        g.append(faq(u,blocks))
    elif f.startswith('services/'):
        s=os.path.basename(f)[:-5];sv=svc[s];name=title(h).split('|')[0].strip()
        g.append(webpage(f,h,u,extra={"mainEntity":{"@id":u+"#service"}}))
        g.append(crumbs(u,[HOME_CRUMB,(name,u)]))
        g.append({"@type":"Service","@id":u+"#service","name":sv['name'],"serviceType":sv.get('serviceType',sv['name']),"description":sv['description'],"url":u,"provider":{"@id":ORG_ID},"areaServed":org["areaServed"],"mainEntityOfPage":{"@id":u+"#webpage"},"image":meta(h,'og:image') or B+"/assets/og-image.jpg"})
        fq=faq(u,blocks)
        if fq:g.append(fq)
    elif f=='our-story.html':
        g.append(webpage(f,h,u,'AboutPage',{"mainEntity":{"@id":FOUNDER_ID}}));g.append(crumbs(u,[HOME_CRUMB,("Our Story",u)]))
    elif f=='blog.html':
        posts=[]
        for b in blocks:
            if b.get('@type')=='Blog':posts=b['blogPost']
        g.append(webpage(f,h,u,'CollectionPage',{"mainEntity":{"@id":u+"#blog"}}));g.append(crumbs(u,[HOME_CRUMB,("Marketing Guides",u)]))
        items=[]
        for p in posts:
            slug=p['url'].split('/')[-1][:-5];items.append({"@type":"BlogPosting","@id":p['url']+"#article","headline":p['headline'],"url":p['url'],"datePublished":BLOG_DATES.get(slug) or p.get('datePublished')})
        g.append({"@type":"Blog","@id":u+"#blog","name":"Catalyst Ads Co. Blog","url":u,"inLanguage":"en-IN","publisher":{"@id":ORG_ID},"blogPost":items})
    elif f.startswith('blog/'):
        slug=os.path.basename(f)[:-5];bp=[b for b in blocks if b.get('@type')=='BlogPosting'][0]
        body=re.search(r'<article.*?</article>',h,re.S);txt=re.sub(r'<[^>]+>',' ',body.group(0) if body else h);wc=len(re.findall(r'\w+',re.sub(r'<(script|style).*?</\1>','',txt,flags=re.S)))
        pub=BLOG_DATES.get(slug)
        if not pub:
            m=re.search(r'(\d{1,2}) ([A-Z][a-z]{2}) (20\d\d)',h)
            if m:
                import datetime;pub=datetime.datetime.strptime(' '.join(m.groups()),'%d %b %Y').strftime('%Y-%m-%d')
        g.append(webpage(f,h,u,'WebPage',{"mainEntity":{"@id":u+"#article"}}))
        g.append(crumbs(u,[HOME_CRUMB,("Marketing Guides",B+"/blog.html"),(bp['headline'].split(':')[0] if False else [x for x in blocks if x.get('@type')=='BreadcrumbList'][0]['itemListElement'][-1]['name'],u)]))
        img=meta(h,'og:image') or B+"/assets/og-image.jpg"
        g.append({"@type":"BlogPosting","@id":u+"#article","headline":bp['headline'],"description":bp['description'],"image":{"@type":"ImageObject","url":img},"datePublished":pub,"dateModified":max(pub,lm(u) or pub),"author":{"@id":FOUNDER_ID},"publisher":{"@id":ORG_ID},"mainEntityOfPage":{"@id":u+"#webpage"},"isPartOf":{"@type":"Blog","@id":B+"/blog.html#blog","name":"Catalyst Ads Co. Blog","url":B+"/blog.html"},"inLanguage":"en-IN","wordCount":wc,"url":u})
    else:
        nm=title(h).split('|')[0].strip()
        g.append(webpage(f,h,u));g.append(crumbs(u,[HOME_CRUMB,(nm,u)]))
    return {"@context":"https://schema.org","@graph":g}

for f,h in pages.items():
    gr=graph_for(f,h)
    tag='<script type="application/ld+json">'+json.dumps(gr,ensure_ascii=False,separators=(',',':'))+'</script>'
    pat=re.compile(r'[ \t]*<script type="application/ld\+json">.*?</script>\n?',re.S)
    first=pat.search(h)
    if first:
        h=h[:first.start()]+'  '+tag+'\n'+pat.sub('',h[first.end():])
    else:
        h=h.replace('</head>','  '+tag+'\n</head>',1)
    open(f,'w').write(h);print('ok',f)

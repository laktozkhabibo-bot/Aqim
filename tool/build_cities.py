"""Packs GeoNames towns (CC BY 4.0). Usage: build_cities.py DIR, with cities500.zip,
countryInfo.txt and alternateNamesV2.zip (saved as alt.zip) from download.geonames.org."""
import zipfile,io,re,gzip,sys
D=sys.argv[1]
muslim=set("SA EG AE KW QA BH OM YE JO PS SY LB IQ LY TN DZ MA MR SD SO DJ KM TR IR PK AF BD ID MY BN MV SN ML NE GM GN TD UZ TM TJ KG KZ AZ XK AL BA NG SL BF".split())
rows={};ccid={}
for l in open(D+'/countryInfo.txt',encoding='utf8'):
    if l[0]!='#':
        p=l.rstrip('\n').split('\t'); ccid[p[16]]=p[0]
z=zipfile.ZipFile(D+'/cities500.zip')
for l in io.TextIOWrapper(z.open('cities500.txt'),encoding='utf8'):
    p=l.rstrip('\n').split('\t')
    if p[7] in('PPLX','PPLQ','PPLH','PPLW') and p[7]!='PPLX': continue
    if int(p[14] or 0)>=5000 or p[8] in muslim: rows[p[0]]=p
ar={};best={}
z=zipfile.ZipFile(D+'/alt.zip')
for l in io.TextIOWrapper(z.open('alternateNamesV2.txt'),encoding='utf8'):
    p=l.rstrip('\n').split('\t')
    if p[2]=='ar' and (p[1] in rows or p[1] in ccid) and '1' not in (p[6:7]+p[7:8]):
        s=2 if p[4]=='1' else 1
        if s>best.get(p[1],0): best[p[1]]=s; ar[p[1]]=p[3]
cn={c:ar.get(g,c) for g,c in ccid.items()}
out=[]
for g,p in sorted(rows.items(),key=lambda r:-int(r[1][14] or 0)):
    out.append('\t'.join([ar.get(g,''),p[2],p[8],'%.4f'%float(p[4]),'%.4f'%float(p[5])]))
txt='\n'.join(f'{c}\t{n}' for c,n in sorted(cn.items()))+'\n\n'+'\n'.join(out)
b=gzip.compress(txt.encode(),9,mtime=0); open('assets/data/cities.tsv.gz','wb').write(b)
print(len(out),len(ar),len(b),out[:3],cn['SA'],cn['EG'])

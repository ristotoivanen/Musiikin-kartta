import json,subprocess,itertools,sys
R='.';S=sys.argv[1]
d=json.load(open(S+'/analysis.json'));B=d['beta']
def mt(a,b,base=None):
    p=subprocess.run(['git','-C',R,'merge-tree','--write-tree','--name-only','--no-messages',a,b],capture_output=True,text=True)
    return p.stdout.split('\n')[0],[x for x in p.stdout.split('\n')[1:] if x] if p.returncode else []
def commit(tree,*parents):
    a=['git','-C',R,'commit-tree',tree,'-m','koe']
    for p in parents:a+=['-p',p]
    return subprocess.run(a,capture_output=True,text=True).stdout.strip()
act=sys.argv[2].split(',')
heads={n:d['prs'][n]['head'] for n in act}
# jokainen yhdistetty betaan ensin, sitten parittain
m={}
for n in act:
    t,c=mt(B,heads[n])
    m[n]=(commit(t,B,heads[n]),c)
    print(n,'vs beta konfliktit:',c)
for a,b in itertools.combinations(act,2):
    fa={f['p'] for f in d['prs'][a]['files']};fb={f['p'] for f in d['prs'][b]['files']}
    ov=fa&fb
    if m[a][1] or m[b][1]: 
        print(a,b,'yhteiset',len(ov),'(ohitettu: jo beta-konflikti)',sorted(ov)[:6]);continue
    t,c=mt(m[a][0],m[b][0])
    print(a,b,'yhteiset',len(ov),sorted(ov)[:8],'KONFLIKTI' if c else 'ok',c)

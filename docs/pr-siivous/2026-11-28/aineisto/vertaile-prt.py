import json,subprocess,sys,os,re,collections
R='.'
S=sys.argv[1]  # kansio, jossa gh/prs-all.json; tulos analysis.json kirjoitetaan samaan
def g(*a,ok=True,inp=None):
    p=subprocess.run(['git','-C',R,*a],capture_output=True,input=inp)
    if ok and p.returncode: raise SystemExit((a,p.stderr.decode()))
    return p.returncode,p.stdout.decode('utf8','replace')
BETA=g('rev-parse','origin/beta')[1].strip()
MAIN=g('rev-parse','origin/main')[1].strip()
def tree(rev):
    t={}
    for l in g('ls-tree','-r','-z',rev)[1].split('\0'):
        if not l: continue
        m,p=l.split('\t',1); t[p]=m.split()[2]
    return t
bt=tree(BETA)
# all nontrivial lines across beta text source, for "anywhere" test
TEXT=re.compile(r'\.(ts|tsx|js|mjs|py|css|html|json|md|yml|yaml|txt)$')
def lines(blob):
    if not blob: return []
    return g('cat-file','blob',blob)[1].split('\n')
def norm(l): return re.sub(r'\s+',' ',l.strip())
def nontriv(l): return len(re.sub(r'[\W_]','',l))>=8
anywhere=set()
for p,b in bt.items():
    if TEXT.search(p) and not p.startswith('assets/') or p.startswith('assets/') and p.count('/')==1 and TEXT.search(p):
        for l in lines(b):
            n=norm(l)
            if nontriv(n): anywhere.add(n)
print('beta lines',len(anywhere),file=sys.stderr)
# patch-ids of beta commits since mid-Nov
log=g('log','-p','--no-merges','--since=2026-11-08',BETA,'--','.',':(exclude)*.map')[1]
pid=subprocess.run(['git','-C',R,'patch-id','--stable'],input=log.encode(),capture_output=True).stdout.decode()
betapid={l.split()[0]:l.split()[1] for l in pid.splitlines()}
print('beta patchids',len(betapid),file=sys.stderr)
prs=[p for p in json.load(open(S+'/gh/prs-all.json')) if p['state']=='OPEN']
out={}
GEN=re.compile(r'^(assets/(harjoittelija|riffikaiku|ensikeikka)/|oppi/|harjoittelija\.html$)')
for p in sorted(prs,key=lambda x:x['number']):
    n=p['number'];head=p['headRefOid']
    base='origin/'+p['baseRefName']
    if g('rev-parse','-q','--verify',base,ok=False)[0]: base=None
    r={'n':n,'title':p['title'],'head':head,'base':p['baseRefName'],'branch':p['headRefName'],'draft':p['isDraft']}
    if g('cat-file','-e',head,ok=False)[0]: 
        g('fetch','-q','origin',f'pull/{n}/head')
    r['anc']=g('merge-base','--is-ancestor',head,BETA,ok=False)[0]==0
    r['ancmain']=g('merge-base','--is-ancestor',head,MAIN,ok=False)[0]==0
    mbb=g('merge-base',head,BETA)[1].strip(); r['mb_beta']=mbb
    a,b=g('rev-list','--left-right','--count',f'{BETA}...{head}')[1].split(); r['behind'],r['ahead']=int(a),int(b)
    mb=g('merge-base',base,head)[1].strip() if base else mbb
    if r['anc'] and base and mb==head: # base contains head
        mb=g('rev-parse',head+'^')[1].strip()
    # base branch moved? for stacked whose base has been merged to beta
    r['mb']=mb
    r['base_head_is_mb']=(g('rev-parse',base)[1].strip()==mb) if base else None
    st=g('diff','--raw','-z','--no-renames',mb,head)[1].split('\0')
    files=[]
    i=0
    while i+1<len(st):
        m=st[i].split(); path=st[i+1]; i+=2
        files.append((path,m[2],m[3],m[4]))
    fs=[]
    for path,bo,ho,s in files:
        z='0'*40
        f={'p':path,'s':s}
        o=None if set(bo)=={'0'} else g('rev-parse',f'{mb}:{path}',ok=False)[1].strip()
        h=None if s=='D' else g('rev-parse',f'{head}:{path}')[1].strip()
        c=bt.get(path)
        if c==h: f['c']='SAME'
        elif c is None and o is None: f['c']='ABSENT'
        elif c==o: f['c']='BASE'
        elif c is None: f['c']='GONE'
        else: f['c']='DIV'
        if TEXT.search(path) and f['c']!='SAME' and not path.endswith('.map'):
            d=g('diff','--no-renames','-U0',mb,head,'--',path)[1].split('\n')
            add={norm(l[1:]) for l in d if l.startswith('+') and not l.startswith('+++')}
            rem={norm(l[1:]) for l in d if l.startswith('-') and not l.startswith('---')}
            add={x for x in add if nontriv(x)}; rem={x for x in rem if nontriv(x)}
            cl={norm(x) for x in lines(c)} if c else set()
            f['add']=len(add); f['add_in']=len(add&cl); f['add_any']=len(add&anywhere)
            f['rem']=len(rem); f['rem_still']=len(rem&cl)
        f['gen']=bool(GEN.search(path))
        fs.append(f)
    r['files']=fs
    rc,o=g('merge-tree','--write-tree','--name-only','--no-messages',BETA,head,ok=False)
    r['conf']=[] if rc==0 else [x for x in o.split('\n')[1:] if x]
    cs=g('rev-list','--no-merges',f'{mb}..{head}')[1].split()
    r['ncommits']=len(cs); hit=0
    if cs:
        lp=g('log','-p','--no-merges',f'{mb}..{head}','--','.',':(exclude)*.map')[1]
        q=subprocess.run(['git','-C',R,'patch-id','--stable'],input=lp.encode(),capture_output=True).stdout.decode().splitlines()
        hit=sum(1 for l in q if l.split()[0] in betapid)
    r['patch_in_beta']=hit
    out[n]=r
    cnt=collections.Counter(f['c'] for f in fs)
    A=sum(f.get('add',0) for f in fs if not f['gen']); I=sum(f.get('add_in',0) for f in fs if not f['gen']); Y=sum(f.get('add_any',0) for f in fs if not f['gen'])
    print(n,'anc' if r['anc'] else '-',f"+{r['ahead']}/-{r['behind']}",'files',len(fs),dict(cnt),f'src-add {A} in {I} any {Y}',f"commits {r['ncommits']} patchhit {hit}",'conf',len(r['conf']),r['title'][:60],flush=True)
json.dump({'beta':BETA,'main':MAIN,'prs':out},open(S+'/analysis.json','w'),ensure_ascii=False,indent=1)

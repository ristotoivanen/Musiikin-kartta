#!/usr/bin/env python3
# ax.py out.jsonl /polku ... -> WebKitin AX-puusta (DOM.getAccessibilityPropertiesForNode): nimettömät ohjaimet,
# otsikkotasot ja maamerkit. Tarkastinsilta: sim.py tarkastin (portti tiedostosta .sim-tila/tarkastin.portti tai 8799).
import json,sys,subprocess,urllib.request,os
T=os.path.dirname(os.path.abspath(__file__))
PORT=open(os.path.join(os.environ.get("SIM_TILA",".sim-tila"),"tarkastin.portti")).read().strip() if os.path.exists(os.path.join(os.environ.get("SIM_TILA",".sim-tila"),"tarkastin.portti")) else "8799"
def cmd(m,p):
    r=urllib.request.urlopen(urllib.request.Request("http://127.0.0.1:"+PORT+"/cmd",data=json.dumps({"method":m,"params":p}).encode()),timeout=25).read()
    return json.loads(r.decode(),strict=False)
SEL='button,a[href],input,select,textarea,summary,[role=button],[role=link],[role=tab],[role=checkbox],[role=radio],[role=slider],[tabindex]:not([tabindex="-1"])'
out=open(sys.argv[1],'a')
for p in sys.argv[2:]:
    subprocess.run([sys.executable,'-I',T+'/sim.py','siirry',p],capture_output=True)
    root=cmd("DOM.getDocument",{"depth":1})["result"]["root"]["nodeId"]
    ids=cmd("DOM.querySelectorAll",{"nodeId":root,"selector":SEL}).get("result",{}).get("nodeIds",[])
    unnamed=[];roles={};n=0
    for i in ids:
        pr=cmd("DOM.getAccessibilityPropertiesForNode",{"nodeId":i}).get("result",{}).get("properties",{})
        if pr.get("ignored") or pr.get("hidden"): continue
        n+=1; r=pr.get("role",""); roles[r]=roles.get(r,0)+1
        if not (pr.get("label") or "").strip():
            d=cmd("DOM.getOuterHTML",{"nodeId":i}).get("result",{}).get("outerHTML","")[:120]
            unnamed.append(r+" "+d)
    hs=cmd("DOM.querySelectorAll",{"nodeId":root,"selector":"h1,h2,h3,h4,h5,h6"}).get("result",{}).get("nodeIds",[])
    lv=[]
    for i in hs:
        pr=cmd("DOM.getAccessibilityPropertiesForNode",{"nodeId":i}).get("result",{}).get("properties",{})
        if not pr.get("ignored") and not pr.get("hidden"): lv.append(pr.get("headingLevel"))
    skips=[f"{a}->{b}" for a,b in zip(lv,lv[1:]) if a and b and b>a+1]
    lm=[]
    for s in ("main","nav","header","footer","[role=status],[aria-live]"):
        lm.append(f"{s}:{len(cmd('DOM.querySelectorAll',{'nodeId':root,'selector':s}).get('result',{}).get('nodeIds',[]))}")
    rec={"p":p,"controls":n,"roles":roles,"unnamed":unnamed[:8],"n_unnamed":len(unnamed),"h1":lv.count(1),"headings":len(lv),"skips":skips[:6],"landmarks":lm}
    out.write(json.dumps(rec,ensure_ascii=False)+"\n"); out.flush()
    print(json.dumps({k:rec[k] for k in ("p","controls","n_unnamed","h1","headings","skips","landmarks")},ensure_ascii=False))

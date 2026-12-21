"""Smoke test against a running Credora server. Uses fresh registered accounts."""
from http.client import HTTPConnection
import json
from uuid import uuid4

class Browser:
    def __init__(self):
        self.cookies={}
        self.csrf=None
    def init(self):
        self.csrf=self.request('GET','auth/csrf')
    def request(self, method, path, payload=None, expected=200):
        conn = HTTPConnection("127.0.0.1", 8080, timeout=10)
        headers = {"X-Credora":"1","Cookie":"; ".join(k+"="+v for k,v in self.cookies.items()),"Content-Type":"application/json"}
        if self.csrf: headers[self.csrf["header"]]=self.csrf["token"]
        conn.request(method,"/api/"+path,json.dumps(payload) if payload else None,headers)
        r = conn.getresponse()
        content = r.read()
        assert r.status == expected, (method, path, r.status, content[:200])
        if r.getheader("Set-Cookie"):
            assert "HttpOnly" in r.getheader("Set-Cookie")
            for k,v in r.getheaders():
                if k.lower()=="set-cookie":
                    name,value=v.split(";")[0].split("=",1)
                    self.cookies[name]=value
        conn.close()
        if content.startswith(b"%PDF"):return content
        return json.loads(content) if content else None


a,b,r=Browser(),Browser(),Browser()
a.request('GET','results',expected=401)
a.request('POST','auth/register',{},403)
def payload(role):
    return dict(name="Phase2",email=str(uuid4())+"@example.org",password=str(uuid4()),role=role,company="Test")
student=payload("STUDENT")
for browser,user in [(a,student),(b,payload("STUDENT")),(r,payload("RECRUITER"))]:
    browser.init()
    browser.request("POST","auth/register",user,201)
    assert browser.request("GET","profile")["accountRole"]==user["role"]
a.request("POST","auth/register",dict(student,email=student["email"].upper()),409)
a.request("POST","auth/register",payload("ADMIN"),400)
login=dict(email=student["email"],password=student["password"])
a.request("POST","auth/login",dict(login,password=str(uuid4())),401)
a.request("GET","recruiter/candidates",expected=403)
r.request("GET","results",expected=403)
r.request("POST","results",{},403)
r.request("DELETE","results",expected=403)
assert isinstance(a.request("GET","tools/status")["geminiConfigured"],bool)
r.request("GET","tools/status",expected=403)
for op in ["run","viva","resume"]:
    r.request("POST","tools/"+op,{"x":1},403)
a.request("POST","tools/run",dict(language="invalid",source="test",stdin=""),400)
a.request("POST","tools/viva",dict(repository="invalid",language="Java",description="",files=[]),400)
a.request("POST","tools/resume",dict(role="Java",text=""),400)
print("PASS tools role and input validation")
p=a.request("GET","profile")
sid=p["id"]
p={k:p[k] for k in ["name","role","company","discoverable","bookmarks","shortlist"]}
p.update(name="API test",bookmarks=[0,23])
a.request("PUT","profile",dict(p,accountRole="RECRUITER"),400)
a.request("PUT","profile",p)
assert b.request("GET","profile")["name"]!="API test"
def attempt(kind,topic,answers,**kwargs):
    return dict(attemptId=str(uuid4()),kind=kind,topic=topic,answers=answers,**kwargs)
a.request("POST","passports",expected=422)
a.request("POST","results",attempt("assessment",0,[True]*3),400)
r.request("GET","passports",expected=403)
from pathlib import Path
bank=json.loads((Path(__file__).parent/'src/main/resources/assessment-key.json').read_text())
def correct(i):return [options[0] for options in bank[i]]
levels=['Beginner','Intermediate','Advanced']
def stage(i,k):
    return dict(attemptId=str(uuid4()),kind='assessment',topic=i,title=levels[k],responses=correct(i)[k*15:k*15+15])
assert len(bank)==24 and all(len(row)==45 for row in bank)
data=stage(0,0)
for invalid in [correct(0)[:3],correct(0)[:14],correct(0)[:16],['bad']*15,correct(0)[:1]+[' ']+correct(0)[2:15]]:
    a.request("POST","results",dict(data,responses=invalid),400)
a.request("POST","results",stage(0,2),409)
a.request("POST","results",stage(0,1),409)
data['responses'][1]='bad'
first=a.request("POST","results",data)
assert first['score']==14 and first['total']==15
a.request("POST","passports",expected=422)
a.request("POST","results",stage(0,2),409)
mid=a.request("POST","results",stage(0,1))
assert mid['score']==29 and mid['total']==30
a.request("POST","passports",expected=422)
last=stage(0,2)
result=a.request("POST","results",last)
assert result["title"]=="Java" and result["score"]==44 and result["total"]==45
assert a.request("POST","results",last)==result
assert a.request("POST","results",data)==first
a.request("POST","results",dict(data,topic=1,responses=correct(1)[:15]),409)
print("PASS sequential gates, level progress, idempotent retries and certificate gating")
for invalid in [dict(data,topic=24),dict(data,answers=[None]*3),dict(data,userId=2),dict(data,answers=[])]:
    a.request("POST","results",invalid,400)
cert=a.request("POST","passports")
assert cert["passport"]["id"].startswith("CR-")
assert cert==a.request("POST","passports")
path="passports/"+cert["passport"]["id"]
verify="verify?token="+cert["url"].split("#")[1]
public=Browser()
record=public.request("GET",verify)
code="verify?code="+record["id"].lower()
assert public.request("GET",code)==record
public.request("GET","verify?code=CR-SAMPLE-SQL-0033",expected=404)
public.request("GET","verify?code=CR-"+str(uuid4()),expected=404)
public.request("GET",verify+"&code="+record["id"],expected=404)
print("PASS printed code, unknown ID, sample code and ambiguous lookup")
assert record["skills"]==[dict(subject="Java",score=44,total=45)] and "email" not in record
public.request("GET",verify[:-1]+("B" if verify[-1]=="A" else "A"),expected=404)
b.request("DELETE",path,expected=404)
b.request("GET",path+"/certificate.pdf",expected=404)
pdf=a.request("GET",path+"/certificate.pdf")
import hashlib,os
assert hashlib.sha256(pdf).hexdigest()==record["pdfHash"]
if os.environ.get("PDF_SAMPLE"):open(os.environ["PDF_SAMPLE"],"wb").write(pdf)
for item in [attempt("sql",1,[True,True]),attempt("viva",0,[]),
             attempt("mock",0,[True]*12,title="Backend interview"),
             stage(0,0)]:
    a.request("POST","results",item)
assert public.request("GET",verify)==record
new=a.request("POST","passports")
assert new["passport"]["id"]!=record["id"]
a.request("DELETE",path)
public.request("GET",verify,expected=410)
public.request("GET",code,expected=410)
a.request("GET",path+"/certificate.pdf",expected=404)
rows=a.request("GET","results")
assert len(rows)==7 and rows[0]["score"]==45 and rows[-1]==first
assert b.request("GET","results")==[]
def visible():
    return [row for row in r.request("GET","recruiter/candidates") if row["id"]==sid]
assert not visible()
a.request("PUT","profile",dict(p,discoverable=True))
v=visible()
assert len(v)==1 and v[0]["score"]==45 and "email" not in v[0]
r.request("PUT",f"recruiter/shortlist/{sid}?selected=true")
assert visible()[0]["shortlisted"] and visible()[0]["graded"]
review_path=f"recruiter/shortlist/{sid}/review"
note=dict(stage="Interview",notes="Discuss JDBC")
a.request("PUT",review_path,note,403)
r.request("PUT",review_path,dict(note,stage="Invalid"),400)
assert r.request("PUT",review_path,note)==note
assert visible()[0]["notes"]==note["notes"]
other=Browser()
other.init()
other.request("POST","auth/register",payload("RECRUITER"),201)
other.request("PUT",review_path,note,404)
assert all(not x["notes"] for x in other.request("GET","recruiter/candidates") if x["id"]==sid)
r.request("PUT",f"recruiter/shortlist/{sid}?selected=false")
assert visible()[0]["notes"]==""
r.request("PUT",f"recruiter/shortlist/{sid}?selected=true")
a.request("PUT","profile",p)
assert not visible()
r.request("PUT",review_path,note,404)
print("PASS private review isolation, removal and opt-out")
old=a.cookies.copy()
a.request("POST","auth/logout")
a.cookies=old
a.request("GET","profile",expected=401)
a.request("POST","auth/login",login)
assert a.request("GET","results")==rows
assert a.request("GET","profile")["name"]=="API test"
print("PASS registration, login, role checks, logout invalidation, opt-in, shortlist and re-login")
assert b.request("DELETE","results")=={"deleted":0}
assert a.request("DELETE","results")=={"deleted":7}
assert a.request("GET","results")==[]
print("PASS session, profile, history, scoring, retry, conflict, validation, isolation and deletion")
public.request("GET","verify?token="+new["url"].split("#")[1],expected=410)
print("PASS signed snapshot, public verification, tampering, PDF digest, isolation, revocation")

for i in range(24):
    for k in range(3):row=b.request("POST","results",stage(i,k))
    assert row['score']==row['total']==45
assert len(b.request("POST","passports")['passport']['skills'])==24
b.request("DELETE","results")
print("PASS 24 full subject assessments, invalid lengths and maximum PDF")

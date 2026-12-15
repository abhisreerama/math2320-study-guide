from datetime import datetime,timedelta
import re

def plain(s):
 s=s.replace('$','').replace(r'\mathcal L','Laplace').replace(r'\mathbb R','R')
 for a,b in [(r'\,',' '),(r'\quad',' '),(r'\qquad',' '),(r'\int','integral '),(r'\infty','infinity'),(r'\pi','pi'),(r'\mu','mu'),(r'\omega','omega'),(r'\ln','ln'),(r'\sin','sin'),(r'\cos','cos'),(r'\ne','!='),(r'\approx','approximately '),(r'\pm','+/-'),(r'\cdot','*'),(r'\cdots','...')]:s=s.replace(a,b)
 s=re.sub(r'\\frac\{([^{}]+)\}\{([^{}]+)\}',r'(\1)/(\2)',s)
 for a,b in [(r'\frac12','(1/2)'),(r'\frac13','(1/3)'),(r'\frac14','(1/4)'),(r'\frac43','(4/3)'),(r'\frac1','1/'),(r'\frac2','2/'),(r'\frac3','3/'),(r'\left',''),(r'\right',''),(r'\{','{'),(r'\}','}')]:s=s.replace(a,b)
 return s

def esc(s):return str(s).replace('\\','\\\\').replace('\n','\\n').replace(';',r'\;').replace(',',r'\,')

def fold(s):
 a=[]
 while len(s.encode())>74:
  k=74
  while len(s[:k].encode())>74:k-=1
  a.append(s[:k]);s=' '+s[k:]
 return '\r\n'.join(a+[s])

TZ=['BEGIN:VTIMEZONE', 'TZID:America/Chicago', 'X-LIC-LOCATION:America/Chicago', 'BEGIN:STANDARD', 'DTSTART:19701101T020000', 'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU', 'TZOFFSETFROM:-0500', 'TZOFFSETTO:-0600', 'TZNAME:CST', 'END:STANDARD', 'BEGIN:DAYLIGHT', 'DTSTART:19700308T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU', 'TZOFFSETFROM:-0600', 'TZOFFSETTO:-0500', 'TZNAME:CDT', 'END:DAYLIGHT', 'END:VTIMEZONE']

def descriptions(d):
 f=f"days/Day_{d['number']:02d}"
 a='\n'.join([f"DAY {d['number']:02d} | {d['date']} | COMMUTE 30 MINUTES",d['title'],'GOAL: '+d['objective'],'','Queue while parked: '+f+'/audio/00_commute_30min.mp3','Full session includes intentional thinking pauses and automatic review. Short versions are in the same audio folder.','','0-12 min: teaching and worked-example review.','12-22 min: guided retrieval and spaced review.','22-30 min: teach-back and desk preparation.','','RECALL:']+[q['question'] for q in d['checks']]+['','No reading, writing, device interaction, or demanding calculation while driving.','Transcript: '+f+'/commute_transcript.txt','Lesson: '+f+'/lesson.md','Local viewer: START_HERE.html#'+d['id'],'Optional reference: '+d['reference_url'],'Times are editable placeholders in America/Chicago. Relative paths are local, not hosted links.'])
 b='\n'.join([f"DAY {d['number']:02d} | {d['date']} | DESK 15 MINUTES",d['title'],'GOAL: '+d['objective'],'']+[f"{x['minutes']} min: {x['task']}" for x in d['desk_plan']]+['','PRACTICE:']+[p['id']+': '+plain(p['prompt']) for p in d['practice']]+['','Watch for: '+d['common_error'],'Gate: '+d['gate']['message'],'Repair: '+d['repair']['action'],'','Questions: '+f+'/practice.md','Answers: '+f+'/solutions.md','Local viewer: START_HERE.html#'+d['id'],'Optional reference: '+d['reference_url'],'Repair replaces the default assignment; it is not extra time.'])
 return a,b

def events(d,commute='07:30',desk='08:00',base_url=None):
 a,b=descriptions(d);o=[]
 for kind,tm,mins,desc in [('commute',commute,30,a),('desk',desk,15,b)]:
  dt=datetime.fromisoformat(d['date']+'T'+tm);end=dt+timedelta(minutes=mins)
  o+=['BEGIN:VEVENT',f"UID:math2320-v2-{d['id']}-{kind}@study.local",'DTSTAMP:20261214T120000Z','SEQUENCE:2',f"DTSTART;TZID=America/Chicago:{dt:%Y%m%dT%H%M%S}",f"DTEND;TZID=America/Chicago:{end:%Y%m%dT%H%M%S}",'SUMMARY:'+esc(f"MATH 2320 | Day {d['number']:02d} | {kind.title()}: {d['title']}"),'DESCRIPTION:'+esc(desc),'STATUS:CONFIRMED','TRANSP:TRANSPARENT',f"CATEGORIES:MATH2320,{d['stage']}",f"X-STUDY-DAY-ID:{d['id']}",f"X-STUDY-LOCAL-PATH:days/Day_{d['number']:02d}"]
  if base_url:o+=['URL:'+base_url.rstrip('/')+'/START_HERE.html#'+d['id']]
  o+=['BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:-PT10M','DESCRIPTION:MATH 2320 study session','END:VALARM','END:VEVENT']
 return o

from datetime import datetime,timedelta
import re

def plain(s):
 s=s.replace(r'\cdots','...').replace(r'\ldots','...')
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
 f=d['folder']
 a='\n'.join([f"DAY {d['number']:02d} | {d['date']} | CONDENSED LISTENING",d['title'],'GOAL: '+d['objective'],'',f"Budget: {d['commute_minutes']} minutes (estimated, not padded). Actual voice runtime may differ.",'One explanation and worked example; one brief two-question review. Every explicit pause is 15 seconds. No repeat loops.','',f"Full script: {f}/commute_transcript.txt",f"Generation segments: {f}/audio_segments.json",f"Expected generated audio: {f}/audio/00_commute.mp3",'No audio is included. Use the full lesson OR teaching plus recall, not all three.','','REVIEW:']+[q['question'] for q in d['audio_review']]+['','Queue while parked. Skip recall when driving needs your attention.','No reading, writing, or screen interaction while driving.','Local viewer: START_HERE.html#'+d['id'],'Times are editable placeholders in America/Chicago. Relative paths are local, not hosted links.'])
 b='\n'.join([f"DAY {d['number']:02d} | {d['date']} | DESK {d['desk_minutes']} MINUTES",d['title'],'GOAL: '+d['objective'],'']+[f"{x['minutes']} min: {x['task']}" for x in d['desk_plan']]+['','CORE QUESTIONS (P):']+[p['id']+': '+plain(p['prompt']) for p in d['practice'] if p['group']=='core']+['','ADDED QUESTION BANK (X):']+[p['id']+': '+plain(p['prompt']) for p in d['practice'] if p['group']=='additional']+['','Gate: '+d['gate']['message'],'','Questions: '+f+'/practice.md','Answers with steps: '+f+'/solutions.md','Local viewer: START_HERE.html#'+d['id'],'Stop at the cap; do not force every question. Repair a core gap before optional preview work.','The listening and desk budgets sum to 45 minutes. Adjust to your actual generated audio length.'])
 return a,b

def events(d,commute='07:30',desk='08:00',base_url=None):
 a,b=descriptions(d);o=[]
 for kind,tm,mins,desc in [('commute',commute,d['commute_minutes'],a),('desk',desk,d['desk_minutes'],b)]:
  dt=datetime.fromisoformat(d['date']+'T'+tm);end=dt+timedelta(minutes=mins)
  o+=['BEGIN:VEVENT',f"UID:math2320-v3-{d['id']}-{kind}@study.local",'DTSTAMP:20261215T120000Z','SEQUENCE:3',f"DTSTART;TZID=America/Chicago:{dt:%Y%m%dT%H%M%S}",f"DTEND;TZID=America/Chicago:{end:%Y%m%dT%H%M%S}",'SUMMARY:'+esc(f"MATH 2320 | Day {d['number']:02d} | {kind.title()} ({mins} min): {d['title']}"),'DESCRIPTION:'+esc(desc),'STATUS:CONFIRMED','TRANSP:TRANSPARENT',f"CATEGORIES:MATH2320,{d['stage']}",f"X-STUDY-DAY-ID:{d['id']}",f"X-STUDY-LOCAL-PATH:{d['folder']}"]
  if base_url:o+=['URL:'+base_url.rstrip('/')+'/START_HERE.html#'+d['id']]
  o+=['BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:-PT10M','DESCRIPTION:MATH 2320 study session','END:VALARM','END:VEVENT']
 return o

def calendar_text(days):
 lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MATH2320//Condensed and expanded v3//EN','CALSCALE:GREGORIAN','X-WR-CALNAME:MATH 2320 Prep - revised','X-WR-TIMEZONE:America/Chicago']+TZ
 for d in days:lines+=events(d)
 lines+=['END:VCALENDAR']
 return '\r\n'.join(fold(x) for x in lines)+'\r\n'

"""Validate the local study bundle using Python's standard library.
Run from any directory: python tools/validate_package.py
MP3 presence is checked; optional --content-only permits a bundle without audio.
"""
from pathlib import Path
from datetime import date,timedelta,datetime
import argparse,json,re,sys

def main() -> int:
 parser=argparse.ArgumentParser();parser.add_argument('--content-only',action='store_true');args=parser.parse_args()
 root=Path(__file__).resolve().parents[1];course=json.loads((root/'course.json').read_text(encoding='utf-8'))
 errors=[];ids=set();problems=set();audio_count=0
 def check(value,message):
  if not value:errors.append(message)
 ds=course['days'];check(len(ds)==28,'Expected 28 days.')
 for i,d in enumerate(ds):
  check(d['number']==i+1,f"Day order: {d['id']}");check(d['id'] not in ids,'Duplicate day ID.');ids.add(d['id'])
  check(d['date']==str(date.fromisoformat(course['start_date'])+timedelta(days=i)),f"Date: {d['id']}")
  check(d['total_minutes']==45 and d['commute_minutes']==30 and d['desk_minutes']==15,f"Budget: {d['id']}")
  check(sum(s['minutes'] for s in d['desk_plan'])==15,f"Desk steps: {d['id']}")
  check(json.loads((root/d['folder']/'day.json').read_text())==d,f"Canonical day parity: {d['id']}")
  for path in d['assets'].values():check((root/path).is_file(),f'Missing asset: {path}')
  for p in d['practice']:
   check(p['id'] not in problems,f"Duplicate problem: {p['id']}");problems.add(p['id'])
   check(bool(p['steps']) and bool(p['answer']),f"Missing solution: {p['id']}")
  for key in ['full_session','teaching','recall']:
   path=root/d['audio'][key]['path']
   if path.is_file():audio_count+=1
   elif not args.content_only:errors.append(f'Missing audio: {path}')
  check(d['audio']['full_session']['duration_seconds']==1800,f"Audio target: {d['id']}")
  for pid in d['gate']['required_problem_ids']:check(pid in [p['id'] for p in d['practice']],f'Invalid gate ID: {pid}')
 check(len(problems)==61,'Expected 61 practice questions.')
 raw=(root/'calendar/Math_2320_45min_Schedule.ics').read_bytes()
 check(raw.count(b'BEGIN:VEVENT')==56,'Expected 56 calendar events.');check(raw.count(b'BEGIN:VALARM')==56,'Expected 56 calendar alarms.')
 check(b'\r\n' in raw and b'\n' not in raw.replace(b'\r\n',b''),'Calendar requires CRLF line endings.')
 check(all(len(l)<=75 for l in raw.split(b'\r\n')),'Calendar line exceeds 75 octets.')
 text=re.sub(r'\r\n[ \t]','',raw.decode())
 uids=re.findall(r'^UID:(.+)$',text,re.M);check(len(set(uids))==56,'Calendar UIDs must be unique.')
 for event in text.split('BEGIN:VEVENT')[1:]:
  m=re.search(r'DTSTART;TZID=America/Chicago:(\d{8}T\d{6})',event);n=re.search(r'DTEND;TZID=America/Chicago:(\d{8}T\d{6})',event)
  check(bool(m and n),'Calendar timestamps missing.')
  if m and n:check((datetime.strptime(n[1],'%Y%m%dT%H%M%S')-datetime.strptime(m[1],'%Y%m%dT%H%M%S')).total_seconds() in (900,1800),'Invalid event duration.')
 report={'days':len(ds),'practice_questions':len(problems),'mp3_files_present':audio_count,'calendar_events':56,'errors':errors}
 print(json.dumps(report,indent=2));return 1 if errors else 0
if __name__=='__main__':sys.exit(main())

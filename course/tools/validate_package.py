#!/usr/bin/env python3
"""Validate content and asset consistency. Python standard library only."""
import json, re
from pathlib import Path
from datetime import datetime

def main():
 root=Path(__file__).resolve().parents[1]
 c=json.loads((root/'course.json').read_text());ids=set();core=extra=0
 assert len(c['days'])==28
 for d in c['days']:
  folder=root/d['folder'];stored=json.loads((folder/'day.json').read_text());assert stored==d
  assert d['commute_minutes']+d['desk_minutes']==45
  assert sum(z['minutes'] for z in d['desk_plan'])==d['desk_minutes']
  assert len(d['additional_problem_ids'])==4
  ps=d['practice'];core+=sum(p['group']=='core' for p in ps);extra+=sum(p['group']=='additional' for p in ps)
  for p in ps:
   assert p['id'] not in ids;ids.add(p['id']);assert p['answer'] and p['steps'] and p['hint']
  assert set(d['gate']['assessed_problem_ids'])==set(d['core_problem_ids'])
  assert set(d['gate']['required_problem_ids'])<=set(d['core_problem_ids'])
  for rel in d['assets'].values():assert (root/rel).is_file(),rel
  seg=json.loads((folder/'audio_segments.json').read_text());tracks=seg['tracks']
  assert tracks['full_session']==tracks['teaching']+tracks['recall']
  pauses=[z['seconds'] for z in tracks['full_session'] if z['type']=='pause'];assert pauses==[15,15]
  speech=[z['text'].strip() for z in tracks['full_session'] if z['type']=='speech'];assert len(speech)==len(set(speech))
  for kind,name in [('full_session','commute'),('teaching','teaching'),('recall','recall')]:
   text='\n\n'.join(z['text'] if z['type']=='speech' else f"[PAUSE: {z['seconds']} seconds]" for z in tracks[kind])+'\n'
   assert text==(folder/(name+'_transcript.txt')).read_text()
   assert not re.search(r'\[\d\d:\d\d\]',text)
   assert d['audio'][kind]['duration_seconds'] is None
  assert (folder/'calendar.ics').read_text().count('BEGIN:VEVENT')==2
 assert (core,extra)==(61,112),(core,extra)
 cal=(root/'calendar/Math_2320_Revised_Schedule.ics').read_text()
 cal=re.sub(r'\n[ \t]','',cal)
 blocks=cal.split('BEGIN:VEVENT')[1:];assert len(blocks)==56
 for i,b in enumerate(blocks):
  start=re.search(r'DTSTART;TZID=America/Chicago:(\d{8}T\d{6})',b).group(1)
  end=re.search(r'DTEND;TZID=America/Chicago:(\d{8}T\d{6})',b).group(1)
  duration=(datetime.strptime(end,'%Y%m%dT%H%M%S')-datetime.strptime(start,'%Y%m%dT%H%M%S')).total_seconds()/60
  d=c['days'][i//2];expected=d['commute_minutes'] if i%2==0 else d['desk_minutes'];assert duration==expected
  assert start[:8]==d['date'].replace('-','')
 assert not list(root.rglob('*.mp3')),'Audio must not be included in this content revision.'
 print(f'PASS: 28 days; {core} retained core + {extra} new questions; 84 transcript files; two 15-second pauses per full lesson; 56 valid-duration events; no duplicate speech paragraphs; all referenced content assets exist.')
if __name__=='__main__':main()

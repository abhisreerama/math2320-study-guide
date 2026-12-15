#!/usr/bin/env python3
"""Create a shifted ICS without changing canonical course dates. Standard library only."""
import argparse,copy,json,sys
from pathlib import Path
from datetime import date,time,timedelta
from urllib.parse import urlparse
from calendar_helpers import TZ,events,fold

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--start-date',default='2026-12-14')
    p.add_argument('--commute-start',default='07:30')
    p.add_argument('--desk-start',default='08:00')
    p.add_argument('--base-url',help='Actual deployed HTTP(S) asset root; omit for local-only descriptions.')
    p.add_argument('--output',type=Path,default=Path('Math_2320_custom_schedule.ics'))
    p.add_argument('--force',action='store_true',help='Allow overwriting an existing output file.')
    args=p.parse_args()
    try:
        start=date.fromisoformat(args.start_date)
        c=time.fromisoformat(args.commute_start);d=time.fromisoformat(args.desk_start)
        if c.second or d.second: raise ValueError('Use minute-level times, HH:MM.')
        if args.base_url:
            u=urlparse(args.base_url)
            if u.scheme not in ['http','https'] or not u.netloc:raise ValueError('base-url must be an actual HTTP(S) hosting URL.')
        if args.output.exists() and not args.force:raise ValueError('Output exists; use --force to overwrite.')
        root=Path(__file__).resolve().parents[1]
        course=json.loads((root/'course.json').read_text())
        lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MATH2320//Custom schedule v2//EN','CALSCALE:GREGORIAN','X-WR-CALNAME:MATH 2320 Prep - custom','X-WR-TIMEZONE:America/Chicago']+TZ
        for original in course['days']:
            day=copy.deepcopy(original);day['date']=(start+timedelta(days=day['number']-1)).isoformat()
            lines+=events(day,args.commute_start,args.desk_start,args.base_url)
        lines+=['END:VCALENDAR']
        args.output.parent.mkdir(parents=True,exist_ok=True)
        args.output.write_bytes(('\r\n'.join(fold(x) for x in lines)+'\r\n').encode())
        print(f'Created {args.output}: 56 events. Canonical JSON dates were not changed.')
    except (ValueError,OSError,KeyError,json.JSONDecodeError) as e:
        p.error(str(e))
if __name__=='__main__':main()

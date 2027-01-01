"""Đo chớp và đứng hình của out/<file>.  python3 do.py 002 do.mp4 [ngưỡng giây đứng, mặc định 3]"""
import re, subprocess, sys
R='/Volumes/Data/self/ai-learning'; f=f'{R}/episodes/{sys.argv[1]}/out/{sys.argv[2]}'; n=float(sys.argv[3]) if len(sys.argv)>3 else 3
a=subprocess.Popen(['/Volumes/Data/self/delete-until-dead/.venv/bin/python','-B','/Volumes/Data/self/delete-until-dead/studio/flash.py',f],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
b=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-vf',f'freezedetect=n=0.0012:d={n}','-an','-f','null','-'],capture_output=True,text=True).stderr
print('CHỚP:',a.communicate()[0].strip()); d=re.findall(r'freeze_(start|duration): ([\d.]+)',b)
s=[float(v) for k,v in d if k=='start']; e=[float(v) for k,v in d if k=='duration']
print(f'ĐỨNG HÌNH quá {n:g} giây:', ', '.join(f'{x:.1f}s kéo dài {y:.1f}' for x,y in zip(s,e)) or 'không có')

import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
f,a,b=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
raw=subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout
x=np.frombuffer(raw,np.float32)
s,_=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4).transcribe(x,language='en',word_timestamps=True,condition_on_previous_text=False)
print(' '.join(f"{w.word.strip()}@{w.start+a:.2f}-{w.end+a:.2f}" for q in s for w in q.words))

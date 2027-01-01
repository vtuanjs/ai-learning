# o.py <tập> <cột: hinh|giong|video|bo> <chữ>: đổi một ô trong bảng nhật ký 002–010 của PROGRESS.md
import sys,re
t,c,s=sys.argv[1:4]; i={'loi':2,'hinh':3,'giong':4,'video':5,'bo':6}[c]
p='/Volumes/Data/self/ai-learning/PROGRESS.md'; L=open(p).read().split('\n'); a=next(k for k,l in enumerate(L) if l.startswith('## Nhật ký tập 002'))
k=next(k for k in range(a,len(L)) if L[k].startswith(f'| {t} |')); o=L[k].split('|'); o[i]=f' {s} '; L[k]='|'.join(o); open(p,'w').write('\n'.join(L)); print(L[k])

# Re-cut the four tile loops from the 5.25 s web files with a 3-frame (125 ms) crossfade at the seam (28 Nov 2026).
# Usage: python3 -I recut.py <out-dir>   (needs ffmpeg, numpy and Pillow). Each loop starts on the frame nearest its night
# still (the tile fades from the still into the video, so a far frame would show two of every player), no earlier than
# frame 3, so the seam has frames to blend into.
import subprocess, numpy as np, sys
from PIL import Image
import os
L=os.path.dirname(os.path.abspath(__file__))+'/'
OUT=sys.argv[1]
W,H,N,D=720,540,108,3
def frames(p):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.uint8).reshape(-1,H,W,3).astype(np.float32)
for k in ['play','builds','events','venues']:
    s=frames(L+k+'-night-web.mp4'); n=len(s)
    still=np.asarray(Image.open(L+'../../home-v3/photos/'+k+'-night.webp').convert('RGB').resize((W,H)),dtype=np.float32)
    near=[float(((f-still)[::8,::8]**2).mean()**.5) for f in s[:n-N+1]]
    a=max(D,int(np.argmin(near)))
    print(k,'start',a,'still rmse',round(near[a],1))
    out=[]
    for k2 in range(N):
        A=s[a+k2]
        if k2>=N-D:
            i=k2-(N-D); al=(i+1)/(D+1)
            A=(1-al)*A+al*s[a-D+i]
        out.append(np.clip(A+0.5,0,255).astype(np.uint8))
    raw=np.stack(out).tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','24','-i','-',
        '-c:v','libx264','-profile:v','high','-crf','27','-preset','slow','-pix_fmt','yuv420p','-an','-movflags','+faststart',f'{OUT}/{k}.mp4'],input=raw,check=True)

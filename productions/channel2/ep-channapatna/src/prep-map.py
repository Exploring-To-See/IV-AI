#!/usr/bin/env python3 -I
"""Cut the 30 Karnataka districts out of geoBoundaries gbOpen IND ADM2 (boundary year 2021, ODbL 1.0).
Usage: python3 src/prep-map.py <path to geoBoundaries-IND-ADM2_simplified.geojson>
Selection is by shape name AND a bounding-box check (names such as Bijapur or Raichur also exist in other states).
Writes data/karnataka-adm2.json (coordinates rounded to 3 decimals). 'Bellary' still contains the later-created Vijayanagara district."""
import json, sys, os
src = json.load(open(sys.argv[1]))
NAMES = ['Bagalkot','Bangalore','Bangalore Rural','Belgaum','Bellary','Bidar','Bijapur','Chamarajanagar','Chikkaballapura','Chikmagalur','Chitradurga','Dakshina Kannada','Davanagere','Dharwad','Gadag','Gulbarga','Hassan','Haveri','Kodagu','Kolar','Koppal','Mandya','Mysore','Raichur','Ramanagara','Shimoga','Tumkur','Udupi','Uttara Kannada','Yadgir']
def bbox(g):
    xs=[];ys=[]
    def w(c):
        if isinstance(c[0],(int,float)): xs.append(c[0]);ys.append(c[1])
        else:
            for x in c: w(x)
    w(g['coordinates']); return min(xs),min(ys),max(xs),max(ys)
def rnd(c):
    return [round(c[0],3),round(c[1],3)] if isinstance(c[0],(int,float)) else [rnd(x) for x in c]
out=[]
for f in src['features']:
    n=f['properties']['shapeName']
    if n in NAMES:
        b=bbox(f['geometry'])
        if 74<=b[0]<=78 and 11.4<=b[1] and b[3]<=18.5 and b[2]<=78.7:
            out.append({'type':'Feature','properties':{'name':n},'geometry':{'type':f['geometry']['type'],'coordinates':rnd(f['geometry']['coordinates'])}})
missing=[n for n in NAMES if n not in [o['properties']['name'] for o in out]]
assert not missing, missing
json.dump({'type':'FeatureCollection','features':out}, open(os.path.join(os.path.dirname(__file__),'..','data','karnataka-adm2.json'),'w'))
print(len(out),'districts written')

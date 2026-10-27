# Image and asset sources: Zila aur Shehar, episode 1 (Channapatna)

Read 27 Oct 2026. **Nothing from Wikimedia Commons is embedded in the storyboard sheet.** I read each file's Commons description page (author, licence, date, size), but every download from `upload.wikimedia.org` returned HTTP 429 (rate limit from the shared egress), and I did not retry through other routes. The sheet frames are hand-drawn sketches. The table in section 2 is the **allow-list for the build**: re-read each Commons page on the day of use, open the picture, and reject it if any deity, saint or mythology figure (even a small toy) is visible; I have **not looked at the pictures themselves**, only at their descriptions.

## 1. Assets used in the storyboard sheet (all own or open)

| Asset | Where | Author / licence | Note |
|---|---|---|---|
| Ishu and IV-AI poses (`talk`, `think`, `point`; PNG) | panels 2, 3, 16, 26 | Own work, `productions/ivai-cast/cast/` (IV-AI Studio, this repo, private) | Characters; not a portrait of Ishan |
| Karnataka district shapes (30) | all map panels, thumbnail | geoBoundaries gbOpen IND ADM2, boundary year 2021, source Pathways Data Pvt. Ltd. / lgdirectory.gov.in; **ODbL 1.0**; cut and rounded in `data/karnataka-adm2.json` (`data/SOURCES.md`) | Print "District shapes: geoBoundaries, ODbL 1.0, boundary year 2021" in the corner badge and the description. Not current (30 shapes of 31 districts). |
| Fonts Hind (Regular, SemiBold, Bold) and Tiro Devanagari Hindi | all panels | SIL OFL 1.1 (licence files in `../fonts/`) | Copied to `fonts/` |
| Lathe, top, lac stick, toys, tree, leaf, timeline icons | all panels | Drawn in code (`src/sheet.mjs`), own work | Placeholders for the real footage/stills |

## 2. Planned reference photos (Wikimedia Commons; licence read from each file page on 27 Oct 2026)

The Commons category read for this list: https://commons.wikimedia.org/wiki/Category:Channapatna_toys (24 files at the time). Attribution line for CC BY-SA files (put on the video's credits card and in the description): **"Photo: <author>, Wikimedia Commons, <licence>, <file page URL>"**.

| # | File (Commons) | Planned shot | Author | Licence | Date | Size (px) | Direct file URL |
|---|---|---|---|---|---|---|---|
| I1 | `File:Channapatna artist coloring toy.jpg` | 0.1, 2.8 (reference for the macro; hands and a toy) | KartikMistry (own work) | CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0 | taken 26 Oct 2017, uploaded 27 Oct 2017 | 3456 x 4608 | https://upload.wikimedia.org/wikipedia/commons/2/2d/Channapatna_artist_coloring_toy.jpg |
| I2 | `File:Channapatna artist making toy.jpg` | 2.6 (artisan at lathe; face not to be shown large) | KartikMistry (own work) | CC BY-SA 4.0 | 26 Oct 2017 | 3456 x 4608 | https://upload.wikimedia.org/wikipedia/commons/6/61/Channapatna_artist_making_toy.jpg |
| I3 | `File:Channapatna artists making toys 2.jpg` | 2.6, 4.2 (workshop) | KartikMistry (own work) | CC BY-SA 4.0 | 26 Oct 2017 | 3456 x 4608 | https://upload.wikimedia.org/wikipedia/commons/2/24/Channapatna_artists_making_toys_2.jpg |
| I4 | `File:Finished Channapatna toys.jpg` ("along with Mysore souvenir": **check for a deity or mythology figure in the souvenirs; if present, do not use**) | 2.10 (shelf) | KartikMistry (own work) | CC BY-SA 4.0 | 26 Oct 2017 | 3456 x 4608 | https://upload.wikimedia.org/wikipedia/commons/c/c1/Finished_Channapatna_toys.jpg |
| I5 | `File:Channapatna toys artists.jpg` | 2.6 (workshop) | KartikMistry (own work) | CC BY-SA **3.0** https://creativecommons.org/licenses/by-sa/3.0 | EXIF 26 Oct 2017, uploaded 27 Oct 2017 | 4608 x 3456 | https://upload.wikimedia.org/wikipedia/commons/3/32/Channapatna_toys_artists.jpg |
| I6 | `File:Wooden toys.JPG` | 2.10 (shelf) | Pratheep P S, www.pratheep.com (own work) | CC BY-SA 3.0 | uploaded 13 Jun 2006; no capture date on the page | 3072 x 2048 | https://upload.wikimedia.org/wikipedia/commons/b/ba/Wooden_toys.JPG |
| I7 | `File:Channapatna-toys.jpg` | 2.10 | HPNadig (own work; first on Flickr 4455619803) | CC BY-SA 3.0 | EXIF 31 May 2009 (camera date may be wrong); uploaded 23 Mar 2010 | 685 x 1023 | https://upload.wikimedia.org/wikipedia/commons/a/a0/Channapatna-toys.jpg |
| I8 | `File:Coloured whistles.jpg` | 2.10 | Rajesh dangi (English Wikipedia; transferred to Commons) | CC BY-SA 3.0, also GFDL 1.2 or later and older CC BY-SA versions; "you may select the licence of your choice" | 17 Feb 2007 | 511 x 509 | https://upload.wikimedia.org/wikipedia/commons/6/6d/Coloured_whistles.jpg |
| I9 | `File:Ivory tree (3272433568).jpg` (Wrightia tinctoria) | 2.2 (tree card) | Dinesh Valke (Flickr dinesh_valke, from Thane) | CC BY-SA **2.0** https://creativecommons.org/licenses/by-sa/2.0 | taken 7 Feb 2009 | 2048 x 1536 | https://upload.wikimedia.org/wikipedia/commons/f/fc/Ivory_tree_%283272433568%29.jpg |
| I10 | `File:02-Indian-Insect-Life - Harold Maxwell-Lefroy - Kerria-Lacca.jpg` (1909 plate, artist F.M. Howlett, from the Biodiversity Heritage Library Flickr set) | 2.5 (lac insect) | Harold Maxwell-Lefroy; F.M. Howlett | **CC0 1.0** (tag "Public Domain" on the page) | 1909 | 1624 x 2723 | https://upload.wikimedia.org/wikipedia/commons/4/47/02-Indian-Insect-Life_-_Harold_Maxwell-Lefroy_-_Kerria-Lacca.jpg |
| I11 | `File:Kerria-lacca.jpg` ("shellac at branch", Forestry Images no. 5385241) | 2.5 (lac on a branch) | Jeffrey W. Lotz, via Bugwood Network (Univ. of Georgia / USDA Forest Service) | **CC BY 3.0** (attribution, no share-alike) | 23 Feb 2012 | 3071 x 2042 | https://upload.wikimedia.org/wikipedia/commons/4/4b/Kerria-lacca.jpg |
| I12 | `Rattle bell toy, Channapatna, Karnataka, India.webm` and `Toy flute from Channapatna, Karnataka, India.jpg` | optional b-roll for 2.10 | **not opened** (names only, from the category list) | NOT-OPENED | n/a | n/a | n/a |

Other files named in the Commons category and not read: `Channapatna Bangles (4784914041).jpg`, `Channapatna toys06/13/23/24/26/35/37/38/53/104/105/107.jpg`, `Wooden toys (cropped).JPG`. Their licences are **not logged**; do not use until read.

### Licence rules for the build

- CC BY-SA (I1 to I9) needs attribution **and** share-alike for adaptations. A crop, colour grade or a Ken-Burns move is an adaptation: show the credit on screen and in the description and state the licence of the adapted frame; if that is unwanted, use Ishan's own footage instead. Have a lawyer read this once with the house style (`CHANNEL.md` section 6, Law).
- CC BY (I11) needs attribution. CC0 (I10) needs none; credit it anyway.
- Never use: Mongabay photos (credited to Abhishek N. Chinnappa), Sahapedia figures, Incredible India video and photos, newspaper photos. Their licences are not open or not read.
- People: no close crop of an identifiable artisan or child; if I2 or I3 show faces, blur or use them small.
- Deity rule: reject any toy that is, or looks like, a god, goddess, saint or guru, including Dasara-doll sets (the Dasara display tradition is mentioned in Sahapedia but not shown; the episode does not mention it).

## 3. Own footage list (best option; free, needs Ishan on site or a local helper)

1. Lathe and lac stick close-up at 60 fps (shots 0.1, 2.8), with the lathe sound alone for the 3-second hold.
2. Hand lathe ("patri") with a bow string (2.6): only with the artisan's written yes.
3. Palm or screw-pine leaf buffing (2.9).
4. Shelf of toys chosen by the rule above (2.10).
5. The expressway and old road from a car (1.2): only road, no number plates.

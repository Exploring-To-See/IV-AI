# Ishu v3: likeness notes

Source: seven photos Ishan sent on 27 Oct 2026 ("make a nice 3D character who looks the same, 3D toy"). The photos stay on this machine in `ref-photos/` (gitignored, never committed); re-send them to a new session if the model needs another pass.

| Feature (from the photos) | How the model carries it (`src/ishu.js`) |
|---|---|
| Thick dark-brown hair, full on top, swept from a part on his right across the forehead to his left | scalp cap + big soft locks grown from the part line; front locks drape across the forehead (`makeHair`) |
| Thick, nearly straight dark brows | swept brow meshes, tapering outward |
| Warm brown, slightly hooded eyes | glossy eyeballs with brown irises, skin lids that close for blinks and lift for smiles |
| Full cheeks, soft rounded jaw | head profile `wxProfile` (wide at the cheeks, round at the chin) |
| Short stubble, moustache, darker chin | painted stubble layer on the skin texture |
| Broad open smile with the upper teeth | the `smile` mouth (and the 9 lip-sync mouths) on the skin texture |
| Warm wheatish skin | `ISHU.skin` #C98E6C (sampled from the photos, then warmed for the toy light) |
| Thin silver chain, silver kada on the right wrist, black watch on the left | metal chain, kada torus, watch strap and face |
| Open-collar short-sleeve printed shirts | camp-collar shirt, teal with pale sprigs (after his green floral shirt), dark jeans, white sneakers |

Never guess beyond the photos. Changes Ishan asks for go into `ISHU` (colours), `headPoint` (face shape), `makeHair` (hair) or `EXPR`/`POSES`.

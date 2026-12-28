# Wedding invitation

`index.html` hocche invitation. `admin.html` diye shob info bodlate hoy. Kono server ba build lage na.

## Info bodlano

1. Computer e `admin.html` double-click kore khulun.
2. Info likhun. Dan pashe preview dekha jabe.
3. **data.js ডাউনলোড** chapun.
4. Folder er purono `data.js` er jaygay notun ta rakhun.

Gaan dite chaile file ta `index.html` er pashe rakhun (jemon `music.mp3`), ar admin er "ভাষা ও গান" ongshe nam ta likhun.

Nicher ↓ button chaple page dheere dheere nije scroll kore. Screen touch korle theme jay.

## GitHub e push

Age GitHub e ekta khali repository banan. Tarpor ei folder theke:

```bash
git init
git add .
git commit -m "Wedding invitation"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

Tarpor GitHub e **Settings > Pages > Deploy from a branch > main > /(root) > Save**.
Link hobe `https://USERNAME.github.io/REPO/`.

Pore info bodlale notun `data.js` rekhe:

```bash
git add data.js
git commit -m "Update details"
git push
```

## Mone rakhben

- Website er nam, thikana ar phone number link pele je keu dekhte parbe. Public repository te code o shobai dekhte pare.
- `admin.html` online e thakleo keu eta diye apnar site bodlate parbe na. Eta shudhu file download kore. Na chaile `admin.html` push korben na.
- RSVP kothao joma hoy na. Guest er WhatsApp khule apnar number e message jay.
- Font gula open licence (SIL OFL) er.

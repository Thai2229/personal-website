# Content

## Photo
`assets/photo.webp`: professional headshot (dark suit, navy tie, grey-blue background), metadata stripped.

## Social links
- Instagram: https://www.instagram.com/thaiv.2229/
- GitHub: https://github.com/Thai2229
- LinkedIn: https://www.linkedin.com/in/thaivanle
- Email: mrthaivanle@gmail.com

## Left card
Name: Thai Van Le
Tagline: A software engineer with a passion for AI.

Card: photo reel, name, social icons. See the Sawad entry in `REFERENCES.md`.

The photo is a vertical reel (`js/reel.js`). On load it spins once and always lands on the headshot, then the winner fills the photo window. "Spin again" lands on a random photo (never the same twice in a row). With reduced motion there is no spin: the headshot shows and the button swaps to the next photo. Without JavaScript the plain headshot in `home.html` shows.

To add a photo: put the file in `assets/reel/`, then add one line to the `PHOTOS` array at the top of `js/reel.js` (`src`, `alt`, `rarity`, `position`; optional `card` crop for the reel). Rarity sets the edge colour: blue, purple, pink, red or gold. The photo with `first: true` is the one the first spin lands on (the headshot). Until more photos are added the reel reuses the headshot plus two Offline photos (the surfing one is small and looks soft).

## Design direction
- Background: all black.
- Fonts and title style: replicate the Sawad template (big uppercase titles, Poppins/Satoshi/Inter). Assumed "that guys website" means Sawad; confirm.
- Light/dark toggle: a wave that bursts out from the toggle button with foam and spray. Light mode is warm off-white.

## Pages
1. Home: pinned profile card, intro, recent projects, work experience
2. Projects
3. Experience: two jobs (Handshake AI, Alta Vista Insurance), education (UCSD) and skills, from the resume
4. Offline: the side of me outside the job (name is a proposal). Shows three hobbies (surfing, snowboarding, cat owner) as an overlapping photo stack (surfing right, snowboarding left, cat owner bottom-right) that fades in one after another on scroll; hovering or keyboard-focusing a photo brings it to the front and fades the others. Photos are in `assets/offline/` (metadata stripped). Captions are drafts.

## Projects
1. Physics Engine: live https://physicsenginethai.vercel.app, code https://github.com/Thai2229/Physics-Engine
2. Tempo: code https://github.com/Thai2229/Tempo (no live demo)
3. Productivity App: live https://productivityappthai.vercel.app/, code https://github.com/Thai2229/Productivity-App

Thumbnails (assets/projects/): physics-engine.webp is a live-site screenshot of the demo (double pendulum), productivity-app.webp is a crop of a screenshot of the live landing page, tempo.webp is a frame cropped from the Tempo repo's docs/demo.gif (no live site).

Employer logos in assets/logos/ (handshake.webp, alta-vista.webp) are the employers' logos, supplied by the user.

## Not on the site
Phone number, GPA and pay rate from the resume are left out on purpose.

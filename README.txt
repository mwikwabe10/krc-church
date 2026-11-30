KENYA REDEEMED CHURCH RIRUTA - WEBSITE (version 12)

PREVIEW: unzip, open the "site" folder, double-click index.html.
(Video players may only play after the site is uploaded online.)

PUT IT ONLINE
1. Back up the current website (cPanel > File Manager > public_html > Compress).
2. Upload everything INSIDE "site", including assets and .htaccess (show hidden files).
3. If an old index.php or .htaccess exists, ask your host before replacing it.

ADD PHOTOS BY LINK (easiest): open site/assets/js/content.js and paste a direct image link between the quotes for each name in photoUrls.
ADD PHOTOS BY FILE
Put photos in site/assets/photos with the names in PHOTO-LIST.txt, e.g. church-1.jpg.
They appear automatically. When done, set showEmptyPhotoSlots: false in content.js.

UPDATE DETAILS: site/assets/js/content.js (open with Notepad)
- Paybill:      giving > paybill, paybillName, purposes (account numbers), bank
- Live service: live > youtubeVideo or youtubeChannelId or facebookVideo
                (change the video link for each new live video; a YouTube channel ID
                 does not need changing, but only that channel's live stream shows)
- YouTube page: youtubeChannel
- Sermons:      add one line per message in "sermons"
- Service times: services
Keep a copy of the file before editing. A missing quote or comma stops the page features.

CONFIRM BEFORE GOING LIVE
Service times, phone/WhatsApp, info@ email, Paybill and account names (TITHE, OFFERING,
BUILDING and MISSIONS are suggestions), school and SACCO wording, SACCO legal details.
The countdown and "Service time now" label follow the timetable; they do not detect video.
Giving instructions are manual M-Pesa steps. An automatic "enter amount and get a PIN
prompt" button needs Safaricom Daraja API access and a server.

CREDITS: Outfit and DM Sans fonts (SIL Open Font License).
WhatsApp icon: Font Awesome Free (CC BY 4.0).
Page text lives in the .html files; src/build.py regenerates them (overwrites hand edits).

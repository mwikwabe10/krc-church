/* =====================================================================
   CHURCH CONTENT. This is the only file you need to edit for day-to-day
   updates. Open it with Notepad, change the text between the quotes,
   save, and upload it again. Keep the quotes and commas.
   ===================================================================== */
window.CHURCH = {
  phone: "0726274400",
  phoneInternational: "254726274400",
  email: "info@kenyaredeemedchurchriruta.co.ke",

  /* FORMS: to deliver messages straight to the church inbox (the sender needs no email app),
     paste your form link and key below. See the steps given with this update. Leave "" to use the email app instead. */
  formEndpoint: "",     // e.g. "https://api.web3forms.com/submit"
  formAccessKey: "",    // the access key the form service emails to info@kenyaredeemedchurchriruta.co.ke

  /* Weekly services. day: 0 = Sunday ... 6 = Saturday. Times use 24-hour clock. */
  services: [
    { name: "1st Service", day: 0, start: "08:00", end: "10:00", text: "Intercessory prayer, Praise and worship, Word."},
    { name: "2nd Service", day: 0, start: "10:30", end: "13:30", text: "Praise and worship, Word." },
    { name: "Wednesday Prayer", day: 3, start: "18:30", end: "19:30", text: "Midweek renewal, fellowship and prayer." },
    { name: "Friday Service", day: 5, start: "18:45", end: "20:00", text: "Homecells gathering." }
  ],

  /* QUESTIONS shown on the website. To edit, change the text between the quotes.
     To add one, copy a whole line { q: "...", a: "..." }, paste it below, and change the words.
     To remove one, delete its line. Keep the quotes and the commas.
     "visit" appears on the Plan your visit page, "sacco" on the Kabiria Uzima SACCO page. */
  questions: {
    visit: [
      { q: "Where is the church?", a: "In Riruta, Nairobi. Use the directions button or call us." },
      { q: "Is there something for children?", a: "Yes. Children’s Church runs during the 2nd Service." },
      { q: "Can I watch online?", a: "Yes. See the Live page." }
    ],
    sacco: [
      { q: "Who can join?", a: "Church members and the wider Riruta community. Ask the desk about eligibility." },
      { q: "What does it cost?", a: "Ask for current entry fees, share capital and minimum savings." },
      { q: "When can I borrow?", a: "This depends on SACCO rules. Please ask the desk." }
    ]
  },

  /* HOMECELLS: type each homecell's name and its two leaders between the quotes.
     Optional: add  area: "Kabiria"  to show where it meets (copy the idea from the first line). Delete "Leader name" lines you do not need. */
  homecells: [
    { name: "Shiloh", leaders: ["Leader name", "Leader name"] },
    { name: "Bethlehem", leaders: ["Pst. Angeline", "Dcness. Mary Karuri"] },
    { name: "Jericho", leaders: ["Leader name", "Leader name"] },
    { name: "Rehoboth", leaders: ["Leader name", "Leader name"] },
    { name: "Judea", leaders: ["Leader name", "Leader name"] },
    { name: "Jerusalem", leaders: ["Leader name", "Leader name"] },
    { name: "Samaria", leaders: ["Leader name", "Leader name"] },
    { name: "Bethany", leaders: ["Leader name", "Leader name"] }
  ],

  /* GIVING. Type the numbers between the quotes. Empty numbers show "to be added".
     Have the treasurer check every digit, then send a small test payment. */
  giving: {
    paybill: "",          // church M-Pesa Paybill (business number)
    paybillName: "",      // the name M-Pesa shows before you enter your PIN
    till: "",             // optional Buy Goods till number
    purposes: [           // "account" is what the giver types as the account number
      { label: "Tithe",         account: "TITHE" },
      { label: "Offering",      account: "OFFERING" },
      { label: "Building fund", account: "BUILDING" },
      { label: "Missions",      account: "MISSIONS" }
    ],
    bank: { name: "", branch: "", accountName: "", accountNumber: "" }
  },

  /* Optional separate Paybills. Leave empty to hide. */
  academyPaybill: { paybill: "", account: "" },
  saccoPaybill:   { paybill: "", account: "" },

  /* LIVE STREAM AND SOCIAL LINKS */
  facebookPage: "https://www.facebook.com/p/Kenya-Redeemed-Church-Riruta-Oasis-of-Life-100071130693009/",
  academyFacebook: "https://www.facebook.com/share/1Ktnik2McG/",   // Krevia Academy Facebook page link.
  heroVersion: "2",     // change this number (2, 3...) each time you replace home-hero.mp4, so visitors see the new video and not an old saved copy
  heroVideoUrl: "",     // optional link to a short looping MP4 for the home cover. Or upload assets/photos/home-hero.mp4
  logoUrl: "",          // optional link to your logo. Or just upload a file named logo.png into the assets folder.
  logoHideText: false,  // true = hide the church name beside the logo (if your logo already contains the name)
  youtubeChannel: "https://www.youtube.com/@kenyaredeemedchurchriruta3521/streams",     // e.g. "https://www.youtube.com/@YourChannel"
  live: {
    alwaysShow: false,    // true = always show the video player, even outside service times
   //youtubeVideo: "https://basepic.com/vEqN24ZU/Church-Livestream-Waiting-Animation.gif ",loop: true,     // link of today's YouTube live video
    youtubeChannelId: "UCmbMoeGuv3zNllEfbY_8DcA", // OR the channel ID starting "UC..." (shows whatever is live)
    facebookVideo: "https://www.facebook.com/share/v/1EMPSifmaY/"     // link of today's Facebook live video
  },

  /* SERMONS. Newest first. Copy one line, remove the // and fill it in.
     url can be a YouTube or Facebook video link. date is YYYY-MM-DD. */
  sermons: [
    { title: "God's Mercy", speaker: "Pst. Vivian", date: "2026-11-22", series: "Mercy", url: "https://www.youtube.com/watch?v=pc-5BmagG9E" },
    { title: "Faith-Believing what God has promised", speaker: "Eld. Hon. Cosmas", date: "2026-09-27", series: "Faith", url: "https://www.youtube.com/watch?v=88nGeoq-edw&t=1014s" },
  ],

  /* PHOTO CAPTIONS: the text under a photo when it is opened large.
     showPhotoCaptions: false hides the default labels (like "School event 2").
     photoCaptions: gives one photo its own caption, using its slot name.
     A photo with its own caption always shows it. */
  showPhotoCaptions: false,
  photoCaptions: {
    // "academy-events-2": "Graduation day, October 2025",
  },

  /* PHOTO LINKS: paste a direct image link between the quotes for any photo.
     A link here is used instead of a file in assets/photos. Leave "" to skip.
     The link must open the picture itself (usually ends in .jpg/.png/.webp). */
  photoUrls: {

    // about.html
    "about-church": "",   // Our church
    "associate-pastor-1": "",   // Associate Pastor 1
    "associate-pastor-2": "",   // Associate Pastor 2
    "associate-pastor-3": "",   // Associate Pastor 3
    "associate-pastor-4": "",   // Associate Pastor 4
    "elder-1": "",   // Elder 1
    "elder-2": "",   // Elder 2
    "elder-3": "",   // Elder 3
    "elder-4": "",   // Elder 4
    "rev-1": "",   // Reverend
    "senior-elder-1": "",   // Senior Elder 1
    "senior-elder-2": "",   // Senior Elder 2
    "senior-elder-3": "",   // Senior Elder 3
    "senior-elder-4": "",   // Senior Elder 4
    "senior-pastor-1": "",   // Senior Pastor 1
    "senior-pastor-2": "",   // Senior Pastor 2

    // academy-admissions.html
    "academy-admissions": "",   // Pupils at school

    // academy.html
    "academy-activities-1": "",   // Activity 1
    "academy-activities-2": "",   // Activity 2
    "academy-activities-3": "",   // Activity 3
    "academy-activities-4": "",   // Activity 4
    "academy-classroom-1": "",   // Classroom 1
    "academy-classroom-2": "",   // Classroom 2
    "academy-classroom-3": "",   // Classroom 3
    "academy-classroom-4": "",   // Classroom 4
    "academy-early-years": "",   // Early years
    "academy-events-1": "",   // School event 1
    "academy-events-2": "",   // School event 2
    "academy-events-3": "",   // School event 3
    "academy-events-4": "",   // School event 4
    "academy-facilities-1": "",   // Facility 1
    "academy-facilities-2": "",   // Facility 2
    "academy-facilities-3": "",   // Facility 3
    "academy-facilities-4": "",   // Facility 4
    "academy-primary": "",   // Primary school

    // contact.html
    "contact-church": "",   // Church entrance

    // gallery.html
    "academy-1": "",   // Krevia Academy 1
    "academy-10": "",   // Krevia Academy 10
    "academy-11": "",   // Krevia Academy 11
    "academy-12": "",   // Krevia Academy 12
    "academy-2": "",   // Krevia Academy 2
    "academy-3": "",   // Krevia Academy 3
    "academy-4": "",   // Krevia Academy 4
    "academy-5": "",   // Krevia Academy 5
    "academy-6": "",   // Krevia Academy 6
    "academy-7": "",   // Krevia Academy 7
    "academy-8": "",   // Krevia Academy 8
    "academy-9": "",   // Krevia Academy 9
    "church-10": "",   // Church building and family 10
    "church-11": "",   // Church building and family 11
    "church-12": "",   // Church building and family 12
    "church-5": "",   // Church building and family 5
    "church-6": "",   // Church building and family 6
    "church-7": "",   // Church building and family 7
    "church-8": "",   // Church building and family 8
    "church-9": "",   // Church building and family 9
    "events-1": "",   // Conferences and events 1
    "events-10": "",   // Conferences and events 10
    "events-11": "",   // Conferences and events 11
    "events-12": "",   // Conferences and events 12
    "events-2": "",   // Conferences and events 2
    "events-3": "",   // Conferences and events 3
    "events-4": "",   // Conferences and events 4
    "events-5": "",   // Conferences and events 5
    "events-6": "",   // Conferences and events 6
    "events-7": "",   // Conferences and events 7
    "events-8": "",   // Conferences and events 8
    "events-9": "",   // Conferences and events 9
    "outreach-1": "",   // Community outreach 1
    "outreach-2": "",   // Community outreach 2
    "outreach-3": "",   // Community outreach 3
    "outreach-4": "",   // Community outreach 4
    "outreach-5": "",   // Community outreach 5
    "outreach-6": "",   // Community outreach 6
    "outreach-7": "",   // Community outreach 7
    "outreach-8": "",   // Community outreach 8
    "worship-10": "",   // Sunday worship 10
    "worship-11": "",   // Sunday worship 11
    "worship-12": "",   // Sunday worship 12
    "worship-9": "",   // Sunday worship 9

    // index.html
    "academy-hero": "",   // Krevia Academy
    "church-1": "",   // Church life 1
    "church-2": "",   // Church life 2
    "church-3": "",   // Church life 3
    "church-4": "",   // Church life 4
    "home-1": "",   // Sunday worship
    "home-2": "",   // Church family
    "home-3": "",   // Prayer
    "home-hero": "",   // large top picture (optional; replaces the 3D water scene)
    "sacco-hero": "",   // Kabiria Uzima SACCO

    // ministries.html
    "ministries-hero": "",   // Ministries together
    "ministry-children": "",   // Children's Ministry
    "ministry-men": "",   // Men of Destiny (MOD)
    "ministry-ushering": "",   // Ushering Ministry
    "ministry-women": "",   // Virtuous Daughters (VD)
    "ministry-worship": "",   // Worship Ministry
    "ministry-youth": "",   // Visionary Kings & Queens (VKQs)

    // ministry-childrens-ministry.html
    "children-1": "",   // Children's Ministry 1
    "children-2": "",   // Children's Ministry 2
    "children-3": "",   // Children's Ministry 3
    "children-4": "",   // Children's Ministry 4
    "children-5": "",   // Children's Ministry 5
    "children-6": "",   // Children's Ministry 6
    "children-7": "",   // Children's Ministry 7
    "children-8": "",   // Children's Ministry 8

    // ministry-men-of-destiny-mod.html
    "men-1": "",   // Men of Destiny 1
    "men-2": "",   // Men of Destiny 2
    "men-3": "",   // Men of Destiny 3
    "men-4": "",   // Men of Destiny 4
    "men-5": "",   // Men of Destiny 5
    "men-6": "",   // Men of Destiny 6
    "men-7": "",   // Men of Destiny 7
    "men-8": "",   // Men of Destiny 8

    // ministry-ushering-ministry.html
    "ushering-1": "",   // Ushering Ministry 1
    "ushering-2": "",   // Ushering Ministry 2
    "ushering-3": "",   // Ushering Ministry 3
    "ushering-4": "",   // Ushering Ministry 4
    "ushering-5": "",   // Ushering Ministry 5
    "ushering-6": "",   // Ushering Ministry 6
    "ushering-7": "",   // Ushering Ministry 7
    "ushering-8": "",   // Ushering Ministry 8

    // ministry-virtuous-daughters-vd.html
    "women-1": "",   // Virtuous Daughters 1
    "women-2": "",   // Virtuous Daughters 2
    "women-3": "",   // Virtuous Daughters 3
    "women-4": "",   // Virtuous Daughters 4
    "women-5": "",   // Virtuous Daughters 5
    "women-6": "",   // Virtuous Daughters 6
    "women-7": "",   // Virtuous Daughters 7
    "women-8": "",   // Virtuous Daughters 8

    // ministry-visionary-kings-queens-vkqs.html
    "youth-1": "",   // Visionary Kings & Queens 1
    "youth-2": "",   // Visionary Kings & Queens 2
    "youth-3": "",   // Visionary Kings & Queens 3
    "youth-4": "",   // Visionary Kings & Queens 4
    "youth-5": "",   // Visionary Kings & Queens 5
    "youth-6": "",   // Visionary Kings & Queens 6
    "youth-7": "",   // Visionary Kings & Queens 7
    "youth-8": "",   // Visionary Kings & Queens 8

    // ministry-worship-ministry.html
    "worship-1": "",   // Worship Ministry 1
    "worship-2": "",   // Worship Ministry 2
    "worship-3": "",   // Worship Ministry 3
    "worship-4": "",   // Worship Ministry 4
    "worship-5": "",   // Worship Ministry 5
    "worship-6": "",   // Worship Ministry 6
    "worship-7": "",   // Worship Ministry 7
    "worship-8": "",   // Worship Ministry 8

    // sacco-join.html
    "sacco-join": "",   // SACCO desk

    // sacco.html
    "sacco-1": "",   // SACCO activity 1
    "sacco-2": "",   // SACCO activity 2
    "sacco-3": "",   // SACCO activity 3
    "sacco-4": "",   // SACCO activity 4
    "sacco-5": "",   // SACCO activity 5
    "sacco-6": "",   // SACCO activity 6
    "sacco-7": "",   // SACCO activity 7
    "sacco-8": "",   // SACCO activity 8

    // welfare.html
    "welfare-hero": "",   // Welfare Department
    "welfare-mod": "",   // MOD card
    "welfare-vd": "",   // VD card
    "welfare-vkq": "",   // VKQ card
    "welfare-mod-1": "",   // MOD welfare group 1
    "welfare-mod-2": "",   // MOD welfare group 2
    "welfare-mod-3": "",   // MOD welfare group 3
    "welfare-mod-4": "",   // MOD welfare group 4
    "welfare-vd-1": "",   // VD welfare group 1
    "welfare-vd-2": "",   // VD welfare group 2
    "welfare-vd-3": "",   // VD welfare group 3
    "welfare-vd-4": "",   // VD welfare group 4
    "welfare-vkq-1": "",   // VKQ welfare group 1
    "welfare-vkq-2": "",   // VKQ welfare group 2
    "welfare-vkq-3": "",   // VKQ welfare group 3
    "welfare-vkq-4": "",   // VKQ welfare group 4

    // services.html
    "visit-welcome": "",   // Welcome team
  },

  /* LEADER NAMES: type each leader's name; it shows under their photo with the role.
     Example: "senior-pastor-1": "Rev. Jane Doe". Leave "" to show the role only. */
  leaderNames: {
    "associate-pastor-1": "Pst. Mrs. Cosmas",
    "associate-pastor-2": "Pst. Sandei",
    "associate-pastor-3": "Pst. Augustine",
    "associate-pastor-4": "Pst. Vivian",
    "elder-1": "Eld. Hon. Cosmas Ayecko",
    "elder-2": "Eld. Zacharia Mwai",
    "elder-3": "",
    "elder-4": "",
    "rev-1": "Rev. Dr. John Njenga",
    "senior-elder-1": "",
    "senior-elder-2": "",
    "senior-elder-3": "Eld. Kioko",
    "senior-elder-4": "",
    "senior-pastor-1": "Snr. Pst. Milton Ndolo",
    "senior-pastor-2": "Snr. Pst. Maurice Barasa"
  },

  /* PHOTOS: put files in assets/photos using the names in PHOTO-LIST.txt.
     When your photos are in, set this to false to hide the empty spaces. */
  showEmptyPhotoSlots: true
};

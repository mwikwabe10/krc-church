/* =====================================================================
   CHURCH CONTENT. This is the only file you need to edit for day-to-day
   updates. Open it with Notepad, change the text between the quotes,
   save, and upload it again. Keep the quotes and commas.
   ===================================================================== */
window.CHURCH = {
  phone: "0726274400",
  phoneInternational: "254726274400",
  email: "info@kenyaredeemedchurchriruta.co.ke",

  /* Weekly services. day: 0 = Sunday ... 6 = Saturday. Times use 24-hour clock. */
  services: [
    { name: "1st Celebration & Discipleship", day: 0, start: "08:00", end: "10:15", text: "Intercessory prayer, Bible study classes and morning worship." },
    { name: "2nd Family Oasis Service",       day: 0, start: "10:30", end: "13:00", text: "Praise and worship, Children’s Church and the Word." },
    { name: "Wednesday Prayer & Word",        day: 3, start: "17:30", end: "19:30", text: "Midweek renewal, fellowship and prayer." }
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
  youtubeChannel: "",     // e.g. "https://www.youtube.com/@YourChannel"
  live: {
    youtubeVideo: "",     // link of today's YouTube live video
    youtubeChannelId: "", // OR the channel ID starting "UC..." (shows whatever is live)
    facebookVideo: ""     // link of today's Facebook live video
  },

  /* SERMONS. Newest first. Copy one line, remove the // and fill it in.
     url can be a YouTube or Facebook video link. date is YYYY-MM-DD. */
  sermons: [
    // { title: "Message title", speaker: "Preacher's name", date: "2026-11-29", series: "Series name", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
  ],

  /* PHOTOS: put files in assets/photos using the names in PHOTO-LIST.txt.
     When your photos are in, set this to false to hide the empty spaces. */
  showEmptyPhotoSlots: true
};

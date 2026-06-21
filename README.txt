HOW TO MAKE THIS YOURS — read me first 🌸
============================================

This site has NO login system (it doesn't need one — it's just a file on
your computer/phone). That means YOU are the only one who can edit it,
because editing means opening the files yourself. Once you're happy with
it, you just send her the index.html (or host it — see bottom of this
file) and she only ever sees the final result, never the edit screen.

────────────────────────────────────────
1. ADD YOUR PHOTOS
────────────────────────────────────────
Put your photos inside the folder:

    assets/images/

Name them exactly:
    month1.jpg
    month2.jpg
    month3.jpg
    month4.jpg
    month5.jpg
    month6.jpg

(jpg or png both work — if you use png, open index.html and change
".jpg" to ".png" for that image's src.)

Until you add real photos, each slot will show a soft placeholder that
says "add a photo here" — so nothing looks broken, it just waits for you.

────────────────────────────────────────
2. ADD BACKGROUND MUSIC
────────────────────────────────────────
Put one song inside:

    assets/audio/

Name it exactly:
    our-song.mp3

When she opens the envelope, the music starts automatically. There's also
a small heart/note button in the bottom-right corner of the page the whole
time so she can pause or replay it whenever she wants.

A few notes on the song itself:
  - I can't include an actual song in this file for you, since songs are
    copyrighted — but you have good options:
      • A voice memo of you talking or singing to her (the most personal option)
      • A royalty-free romantic track from Pixabay Music or YouTube Audio Library
      • A song you already legally own, for this kind of personal/private use
  - Keep the file under ~8MB or so if you can, so it loads quickly on her phone.
  - If your file isn't an mp3 (e.g. .m4a or .wav), open index.html, find
    "our-song.mp3" and change just the file extension to match.

If no song is added yet, the music button will just quietly say
"add a song file" instead of breaking anything.

────────────────────────────────────────
3. WRITE YOUR OWN LETTER
────────────────────────────────────────
Open index.html in any text editor (Notepad, TextEdit, VS Code, etc).
Search for:

    ===== EDIT YOUR MESSAGE HERE =====

Replace the placeholder paragraph right below it with your real letter.
Leave the <br><br> tags between paragraphs — that's just what makes
the line breaks happen.

────────────────────────────────────────
4. EDIT EACH TIMELINE MOMENT
────────────────────────────────────────
Search for:

    ===== TIMELINE ITEMS — DUPLICATE THIS BLOCK FOR EACH MOMENT =====

You'll see 6 blocks (Month 1 through Month 6). For each one, change:
  - the <h3 class="timeline-title"> text (the little headline)
  - the <p class="timeline-note"> text (your memory/caption)
  - which photo it points to (already set to month1.jpg etc.)

Want more than 6 moments? Copy a whole block (from <div class="timeline-item">
to the closing </div>) and paste it again, then just update the text and
use a new image name like month7.jpg (don't forget to add that photo too).

────────────────────────────────────────
5. EDIT THE "REASONS" CARDS
────────────────────────────────────────
Search for "reason-card" — there are 6 short cards. Replace the text
inside each <p> with your own real reasons.

────────────────────────────────────────
6. RENAME "Boo" IF YOU WANT
────────────────────────────────────────
"Boo" appears a few times across index.html (page title, hero heading,
envelope text). Use Find & Replace in your text editor to swap it for
whatever you'd like.

────────────────────────────────────────
7. HOW TO SEND IT TO HER
────────────────────────────────────────
Easiest option: just send her the whole folder (zipped) or the
index.html file directly — she double-clicks it and it opens in her browser.

If you want it as a real shareable link instead of a file, you can
upload the whole folder for free to:
  - Netlify Drop (netlify.com/drop) — drag the folder in, get a link instantly
  - Vercel, GitHub Pages, or similar

Either way works — the file version is private and simple, a hosted
link is nicer if she's on mobile and you want it to feel like a real website.

That's it. Have fun filling this in — the more specific and real your
words and photos are, the better it'll hit. 🌸

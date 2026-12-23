# Ad-Dirasah Online Academy — website front end

Static site: open index.html, or host this folder anywhere (GitHub Pages, Netlify, Vercel).
Languages: Bangla, Arabic (right to left), English. Light and dark mode. Installable as an app (manifest.webmanifest + sw.js) once it is served over https.

Edit content in js/data.js (programs, courses, teachers, Kidsland, books, donation projects).
Each teacher has teach: 'course' (courses only), 'private' (one-to-one only) or 'both'; only 'private' and 'both' teachers appear on the private tutor pages. Tutor weekly hours are in AVAIL, in each tutor's own time zone.
Book sample pages and the ebook reader view are in js/previews.js (sample text; swap in the real pages).
The help chat (js/assistant.js) answers common questions from this data in all three languages and hands anything else to WhatsApp. It is not AI.
Interface text is in js/i18n.js and js/i18n2.js, each line [Bangla, Arabic, English].
After changing files on a live site, raise VERSION in sw.js so installed apps pick up the change.

Front end only: login, payments, enrolment, the course builder's Publish button and certificate checks need the server.
Teachers (except the founder), prices, book prices, donation figures and the sample student are placeholders.

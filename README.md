# Dental Harmony Clinic — Ιστοσελίδα

Στατική ιστοσελίδα (HTML/CSS/JS, χωρίς framework) για τη **Δρ. Μαγδαληνή Δήμου**,
Χειρουργό Οδοντίατρο — Σίνδος Θεσσαλονίκης. Παλέτα nude (μπεζ / καφέ / ροζ),
έμπνευση από vpapagiannopoulos.gr & smileatelier.gr.

## Δομή (28 σελίδες)

```
index.html                     Αρχική
i-giatros.html                 Βιογραφικό γιατρού
epikoinonia.html               Επικοινωνία + χάρτης
ypiresies/index.html           Όλες οι υπηρεσίες (hub)
ypiresies/<υπηρεσία>.html       10 σελίδες υπηρεσιών (μία ανά κατηγορία)
perioches/index.html           Περιοχές εξυπηρέτησης (hub)
perioches/<περιοχή>.html        6 τοπικές σελίδες SEO (Σίνδος, Θεσσαλονίκη, κ.λπ.)
blog/index.html                Blog (hub)
blog/<άρθρο>.html               6 άρθρα (long-tail keywords)
sitemap.xml, robots.txt        Τεχνικό SEO
assets/                        logo.jpg, dr-dimou.jpg
styles.css, main.js            Κοινό στυλ & συμπεριφορά
build/                         Γεννήτρια (data.mjs + build.mjs)
```

## SEO που υλοποιήθηκε

- **Πολλαπλές στοχευμένες σελίδες**: 10 υπηρεσίες + 6 τοπικές + 6 άρθρα, με μοναδικά
  keywords, μοναδικό `<title>` & `meta description` ανά σελίδα.
- **Structured data (JSON-LD)**: Dentist/LocalBusiness (διεύθυνση, ωράριο, geo,
  social), BreadcrumbList παντού, MedicalProcedure στις υπηρεσίες, FAQPage,
  BlogPosting, Physician, WebSite/ItemList.
- **Open Graph & Twitter cards**, canonical URLs, `lang="el"`, semantic HTML,
  εσωτερική διασύνδεση (internal linking), alt σε εικόνες, breadcrumbs.
- **sitemap.xml** + **robots.txt** έτοιμα για υποβολή στο Google Search Console.
- Mobile-first responsive, γρήγορο (χωρίς βαριά scripts), accessible (skip link,
  aria labels, focus states).

## Αναγέννηση σελίδων

Όλο το κείμενο/δεδομένα ζουν στο `build/data.mjs`. Μετά από αλλαγή:

```bash
node build/build.mjs
```

Παράγει ξανά όλες τις σελίδες + sitemap + robots. (Το `styles.css` & `main.js`
είναι χειρόγραφα — δεν τα ακουμπά η γεννήτρια.)

## ⚠️ Πριν το live — επιβεβαιώστε/διορθώστε

1. **Domain**: όλα τα canonical/OG/sitemap URLs χρησιμοποιούν
   `https://dentalharmonyclinic.gr`. Αλλάξτε το `BASE` στο `build/data.mjs` αν διαφέρει.
2. **Social URLs**: τα `instagram`/`tiktok`/`facebook` στο `data.mjs` είναι
   εικαζόμενα (`.../drmagdalinidimou`). Βάλτε τα πραγματικά profile links.
3. **Συντεταγμένες χάρτη** (`lat`/`lng` στο `data.mjs`): το pin της Google για
   Γερμανού Καραβαγγέλη 13. Αν δημιουργηθεί προφίλ Google Business, ταιριάξτε τις με αυτό.
4. **Email `info@dentalharmonyclinic.gr`**: πρέπει να δημιουργηθεί στον πάροχο του domain
   (π.χ. Google Workspace) — δεν αφορά τον κώδικα.
5. **Ραντεβού (ArtionJuno)**: το `booking` στο `data.mjs` δείχνει στο ημερολόγιο
   του ArtionJuno. Αν αλλάξει, αρκεί να αλλάξει εκεί και να ξανατρέξει το build.
6. Μετά το live: υποβολή `sitemap.xml` στο Google Search Console + δημιουργία
   Google Business Profile για τοπικό SEO.

## Ραντεβού (ArtionJuno)

- Κάθε κουμπί ραντεβού έχει `data-booking` και ανοίγει το ημερολόγιο σε **popup**
  (το `main.js` φτιάχνει το iframe του ArtionJuno μόνο στο πρώτο κλικ, και
  προσθέτει την παράμετρο `cu` με την τρέχουσα σελίδα σε base64).
- Στη σελίδα `epikoinonia.html` υπάρχει ενσωματωμένο (inline) ημερολόγιο στο
  `#booking` — εκεί τα κουμπιά κάνουν scroll αντί για popup.
- Χωρίς JavaScript, κάθε κουμπί οδηγεί στο `epikoinonia.html#booking`.
- Το URL ζει σε ένα σημείο (`BIZ.booking` στο `data.mjs`) και περνά στις σελίδες
  ως `<body data-booking="…">`.

## Τοπική προεπισκόπηση

Ανοίξτε το `index.html` σε browser, ή σερβίρετε τον φάκελο:
`python3 -m http.server` και επισκεφθείτε `http://localhost:8000`.
```

Made by CLINICBRAIN — https://clinicbrain.gr/

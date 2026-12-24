# People of the Roman World

**Live page:** [People of the Roman World on Winchester Rogue Traders](https://www.winchesterrtt.com/roman-names). More Roman research tools: [Roman History Timeline](https://www.winchesterrtt.com/roman-history-timeline), [Roman Military Units and Postings](https://www.winchesterrtt.com/roman-military-units), [Roman Gods and Cults](https://www.winchesterrtt.com/roman-gods), [Roman Offices, Ranks and Priesthoods](https://www.winchesterrtt.com/roman-offices) and the [Winchester Rogue Traders home page](https://www.winchesterrtt.com/).

A searchable list of **over 309,000 records of real people from the Roman world** and its neighbours. It runs from the legendary kings of Rome, through the Republic and the Empire, to the end of the Western Empire and the age of Justinian.

The list includes emperors, senators and generals, and also soldiers, freedmen and freedwomen, slaves, town councillors, priests, bishops and foreign kings. Many are ordinary people whose names survive only on a tombstone, an altar, a writing tablet or a maker's stamp.

The project is Vickery. It began as his own list of 95 people from Roman Britain and grew to cover the whole Roman world.

**Search it:** [winchesterrtt-sudo.github.io/Roman_Names](https://winchesterrtt-sudo.github.io/Roman_Names/)

## Where the people come from

| Source | People (approx.) |
|---|---|
| Ancient literature: histories, biographies, letters, speeches, poetry, law codes, church histories and Greek writers. Over 180 texts, including Caesar, Livy, Tacitus, Suetonius, Plutarch, Cassius Dio, Cicero, Pliny and Josephus | 36,000 |
| [Epigraphic Database Heidelberg](https://edh.ub.uni-heidelberg.de/) (EDH) | 65,000 |
| [Epigraphik-Datenbank Clauss-Slaby](http://www.manfredclauss.de/) (EDCS), via the LIST dataset | 196,000 |
| Vindolanda writing tablets and the Bath curse tablets | 207 |
| Milestones of Asia Minor: D. H. French, [*Roman Roads and Milestones of Asia Minor*](https://biaa.ac.uk/?p=1330) vol. 3 (governors and other officials named on the stones): 48 new people, and the office added to 23 already in the list | 48 new |
| [Roman Inscriptions of Britain](https://romaninscriptionsofbritain.org/) (RIB I and III): references added to about 1,800 people already in the list, plus 17 new people | 17 new |
| Inscriptions of Rome and Italy: [EDR, Epigraphic Database Roma](https://zenodo.org/records/18468635) (EpiDoc edition v12): people on inscriptions not in EDCS; EDR links added to about 85,000 people already listed | 1,062 |
| [DPRR](https://romanrepublic.ac.uk/), Digital Prosopography of the Roman Republic (CC BY-NC 4.0, no commercial reuse): offices, dates and family links (parents, wives, husbands, children, brothers and sisters) added to people already listed | 0 new |
| [Wikidata](https://www.wikidata.org/) (CC0): family links added to about 370 famous people already listed | 0 new |
| Greek inscriptions: [GIST v1.1](https://doi.org/10.5281/zenodo.10139110) (from PHI Greek Inscriptions): Roman citizens named with all three names in Greek (names, find-places, dates and PHI numbers only) | 4,734 |

## What each entry shows

- **Name** in Roman form where it applies:
  - *praenomen*: first name, e.g. Marcus;
  - *nomen*: family name, e.g. Julius;
  - *cognomen*: personal name, e.g. Facilis.
  
  Single-name people, such as Britons, slaves and many women, have the cognomen only.
- **Ethnicity** (Roman, Briton, Batavian, Greek and so on) and **gender**.
- **Father, mother, place of origin** and other family links, where known.
- **Rank or office**, e.g. Centurion, Prefect, Decurion, Consul, Bishop or King.
- **Class**: Imperial Family, Royalty, Patrician, Senatorial, Equestrian, Local Elite (Decurion), Plebeian, Freedman, Freedwoman, Slave or Peregrine (free non-citizen).
- **Approximate dates**, with a note on how each date was found.
- A short **description**, **references** to the exact passage or inscription, and **links** to the online record.
- **Every spelling** of the name found in the sources, so a search for *Julius* also finds *Iulius*.

## How it was made, and its limits

Most of the list was compiled from digital editions of the sources. When the same person appears in more than one source, the entries were merged where the match is clear. Examples are a Britain-list entry and its inscription, or one inscription recorded in both databases. The merged entry keeps every detail from each source.

Names that are simply the same are not merged, because many different people shared a name. A name repeated on one inscription is usually two people, such as a father and son, so it stays as two entries.

Names read from inscriptions, single names and estimated dates are less certain, and some entries will contain errors. **Treat the list as a finding aid** and check the original source before relying on an entry.

---

## About this website

A static website: it needs no server and runs on GitHub Pages. The browser downloads only the small parts of the database that each search needs.

### Files
- `index.html`: the search page
- `app.js`, `sqlite.worker.js`, `sql-wasm.wasm`: the search engine (SQLite in the browser, via sql.js-httpvfs)
- `db/`: the database, split into 10 MB pieces (`db.sqlite3.000` ...) plus `config.json`
- `data/office_tags.json`: the kinds of office offered by the four main filters
- `sources.json`: web addresses of the source texts
- `.nojekyll`: tells GitHub Pages to serve the files as they are

### Publish on GitHub Pages
1. Create a public repository. This one is [winchesterrtt-sudo/Roman_Names](https://github.com/winchesterrtt-sudo/Roman_Names).
2. Upload everything in this folder to the repository's top level, keeping the `db` and `data` folders as folders.
   On github.com: **Add file > Upload files**, drag the files and the `db` folder in, then **Commit changes**.
   (GitHub's web upload accepts files up to 25 MB; every file here is 10 MB or smaller.)
3. In the repository go to **Settings > Pages**, set **Source** to *Deploy from a branch*, choose branch `main` and folder `/ (root)`, and save.
4. After a minute or two the site is live at `https://winchesterrtt-sudo.github.io/Roman_Names/`.

### Show it on Squarespace
Add a **Code** block (HTML mode) to a page and paste:

    <iframe src="https://winchesterrtt-sudo.github.io/Roman_Names/" width="100%" height="1000" style="border:0" loading="lazy"></iframe>

### Linking to a search
Searches are kept in the address bar, e.g.
`https://winchesterrtt-sudo.github.io/Roman_Names/?q=boudicca` or `?status=Royalty&from=50%20BC` or `?period=Republic&auth=Military`.

## Licence
Copyright (c) 2026 Mark Vickery. The data is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); see `LICENSE`.
Names were extracted, merged, dated and annotated from the sources below, so the data has been changed from the originals.

## Credits
- **Inscription data:**
  - [Epigraphic Database Heidelberg](https://edh.ub.uni-heidelberg.de/) (CC BY-SA 4.0).
  - The [LIST dataset](https://doi.org/10.5281/zenodo.10473706) of the Epigraphik-Datenbank Clauss-Slaby, by Kase, Hermankova and Sobotkova (CC BY 4.0).
  - [EDR, Epigraphic Database Roma](https://zenodo.org/records/18468635), EpiDoc edition v12 (Sapienza University of Rome and partners; CC BY 4.0). Only names, find-places, dates and EDR record numbers were used.
  - [GIST v1.1](https://doi.org/10.5281/zenodo.10139110), Greek Inscriptions in Space and Time, by Kaše, Heřmánková and Sobotková (SDAM, Aarhus University; CC BY 4.0), built from [PHI Greek Inscriptions](https://epigraphy.packhum.org/) (Packard Humanities Institute) and Trismegistos. Only names, find-places, dates and PHI numbers were used; no inscription texts are reproduced.
  - D. H. French, [*Roman Roads and Milestones of Asia Minor*](https://biaa.ac.uk/?p=1330), vol. 3: Milestones (British Institute at Ankara, Electronic Monograph, 2012-2016; © British Institute at Ankara). Only the names, offices and milestone numbers of the Roman officials in its indices were used; no texts are reproduced.
  - [I.Sicily (Inscriptiones Siciliae), University of Oxford](https://sicily.classics.ox.ac.uk) (CC BY 4.0).
  - [Inscriptions of Aphrodisias 2007 (IAph2007), by J. Reynolds, C. Roueche and G. Bodard](https://insaph.kcl.ac.uk/iaph2007) (CC BY 2.5).
  - [IOSPE, Inscriptions of the Northern Black Sea, King's College London](https://iospe.kcl.ac.uk) (CC BY 2.0 UK).
  - [Inscriptions of Roman Tripolitania 2021 (IRT2021), King's College London](https://irt2021.inslib.kcl.ac.uk) (CC BY-NC-SA 4.0).
  - [MAMA XI, Monumenta Asiae Minoris Antiqua XI, by P. Thonemann and others](https://mama.csad.ox.ac.uk) (CC BY-NC-SA 3.0).
  - [Cretan Institutional Inscriptions, by I. Vagionakis](https://github.com/IreneVagionakis/CretanInscriptions) (CC BY-NC-SA 4.0).
  - Hispania Epigraphica 2012 to 2019, Universidad Complutense de Madrid (facts only).
  - [Inscriptions of Israel/Palestine (IIP), Brown University](https://library.brown.edu/iip) (CC BY-NC 4.0).
  - Only names, offices, find-places, dates and record numbers were used from these eight.
- **Inscriptions of Britain, and the Vindolanda and Bath tablets:** [Roman Inscriptions of Britain](https://romaninscriptionsofbritain.org/) (RIB Online, by Scott Vanderbilt with Alex Mullen and others; CC BY 4.0).
  - Inscriptions: *The Roman Inscriptions of Britain* I (R.G. Collingwood and R.P. Wright) and III (R.S.O. Tomlin, R.P. Wright and M.W.C. Hassall).
  - Vindolanda writing tablets: *Tabulae Vindolandenses* II–IV, ed. A.K. Bowman, J.D. Thomas and R.S.O. Tomlin. The print-edition material is © the Trustees of the British Museum.
  - Bath curse tablets: *Tabellae Sulis*, ed. R.S.O. Tomlin, in B.W. Cunliffe (ed.), *The Temple of Sulis Minerva at Bath* II (1988).
- **Coins:** Online Coins of the Roman Empire (OCRE) and Coinage of the Roman Republic Online (CRRO), American Numismatic Society (https://numismatics.org/ocre/, ODbL 1.0). 
- **Letters of Cassiodorus:** the translation by Thomas Hodgkin (1886), [Project Gutenberg](https://www.gutenberg.org/ebooks/18590).
- **Texts:**
  - [Perseus Digital Library](https://www.perseus.tufts.edu/), via the [Scaife Viewer](https://scaife.perseus.org/) (CC BY-SA 4.0).
  - [The Latin Library](https://www.thelatinlibrary.com/), via the [CLTK mirror](https://github.com/cltk/latin_text_latin_library).
  - [Tesserae](https://tesserae.caset.buffalo.edu/).
  - [First1KGreek](https://opengreekandlatin.github.io/First1KGreek/).
- **Search engine:** sql.js-httpvfs (Apache-2.0) and sql.js (MIT).

## Dates in the details (added 02/12/2026)

Each person's details also show, where known: Born, Died (year), Reign (BCE/CE), the years as consul and as dictator, and the date and time the record was last updated.

PEOPLE OF THE ROMAN WORLD
The Roman Names project Vickery
=======================================

Live page: https://www.winchesterrtt.com/roman-names
More Roman research tools:
  Roman History Timeline: https://www.winchesterrtt.com/roman-history-timeline
  Roman Military Units and Postings: https://www.winchesterrtt.com/roman-military-units
  Roman Gods and Cults: https://www.winchesterrtt.com/roman-gods
  Roman Offices, Ranks and Priesthoods: https://www.winchesterrtt.com/roman-offices
Winchester Rogue Traders: https://www.winchesterrtt.com/

What the project is
-------------------
People of the Roman World is a searchable list of over 309,000 records of
real people from the Roman world and its neighbours. It runs from the legendary kings of
Rome, through the Republic and the Empire, to the end of the Western Empire
and the age of Justinian.

The list includes emperors, senators and generals, and also soldiers,
freedmen and freedwomen, slaves, town councillors, priests, bishops and
foreign kings. Many are ordinary people whose names survive only on a
tombstone, an altar, a writing tablet or a maker's stamp.

How it started
--------------
The project began as Mark Vickery's own list of 95 people from Roman Britain.
They are soldiers, governors, officials, Britons, freedmen and women, taken
from inscriptions, tombstones, the Vindolanda tablets, curse tablets and
ancient writers. Each name was split into its Roman parts and given an
ethnicity, a gender and notes on who the person was.

The list then grew to cover the whole Roman world, using digital editions of
ancient texts and two large databases of Latin inscriptions.

Where the people come from
--------------------------
- Ancient literature, about 36,000 people: histories, biographies, letters,
  speeches, poetry, law codes, church histories and Greek writers of the
  Roman period. The more than 180 texts include Caesar, Livy, Tacitus,
  Suetonius, Plutarch, Cassius Dio, Cicero, Pliny and Josephus.
- The Epigraphic Database Heidelberg (EDH), about 65,000 people.
- The Epigraphik-Datenbank Clauss-Slaby (EDCS), about 196,000 people.
- The Vindolanda writing tablets (162 people) and the curse tablets from
  the sacred spring at Bath (45 people).
- The milestones of Asia Minor (D. H. French, Roman Roads and Milestones
  of Asia Minor, vol. 3): 48 governors and other officials added, and
  the office added to 23 people already in the list.
- Roman Inscriptions of Britain (RIB I and III): references added to
  about 1,800 people already in the list, plus 17 new people.
- Inscriptions of Rome and Italy (EDR, Epigraphic Database Roma): 1,062
  people from inscriptions not in EDCS, and EDR links for about 85,000
  people already in the list.
- Sicily (I.Sicily), about 2,200 people; the northern Black Sea (IOSPE),
  about 670; Roman Tripolitania (IRT2021), about 415; Israel and
  Palestine (IIP), about 390; and the Inscriptions of Aphrodisias.
- DPRR, Digital Prosopography of the Roman Republic (CC BY-NC 4.0):
  offices, dates and family links (parents, wives, husbands, children,
  brothers and sisters) added to people already in the list. These
  facts may not be reused commercially.
- Wikidata (CC0): parents, brothers, sisters, husbands and wives added to
  about 370 famous people already in the list.
- Greek inscriptions (GIST v1.1, from PHI Greek Inscriptions): about
  4,700 Roman citizens named with all three names in Greek.

What each entry shows
---------------------
- The name in Roman form where it applies: praenomen (first name, e.g.
  Marcus), nomen (family name, e.g. Julius) and cognomen (personal name,
  e.g. Facilis). Single-name people, such as Britons, slaves and many
  women, have the cognomen only.
- Ethnicity (e.g. Roman, Briton, Batavian, Greek), and gender.
- Father, mother, place of origin and other family links, where known.
- Rank or office, e.g. Centurion, Prefect, Decurion, Consul, Bishop, King.
- Class: Imperial Family, Royalty, Patrician, Senatorial, Equestrian,
  Local Elite (Decurion), Plebeian, Freedman, Freedwoman, Slave
  or Peregrine (free non-citizen).
- Approximate dates of life, with a note saying how each date was found
  (stated in the source, or estimated).
- A short description, references to the exact passage or inscription, and
  links to the online text or inscription record.
- Every spelling of the name found in the sources, so a search for Julius
  also finds Iulius.

How it was made, and its limits
-------------------------------
Most of the list was compiled from digital editions of the
sources. When the same person appeared in more than one source, the entries
were merged where the match was clear. Examples are a Britain-list entry
and its inscription, or the same inscription recorded in both databases.
The merged entry keeps all the details from each source.

Names that appear only once are not merged, because many different people
shared the same name. A name repeated on one inscription is usually two
people, such as a father and son, and is also left as two entries.

Names read from inscriptions, single names and estimated
dates are less certain, and some entries will contain errors. Treat the list
as a finding aid, and check the original source before relying on an entry.

What is in this folder
----------------------
This folder is laid out exactly as the GitHub repository
(github.com/winchesterrtt-sudo/Roman_Names), and the search website is
published from it at https://winchesterrtt-sudo.github.io/Roman_Names/

- readme.txt
    This file.
- README.md
    The same description for GitHub. It also explains how to publish the
    site and how to show it on a Squarespace page.
- data\office_tags.json
    The kinds of office offered by the four main filters.
- index.html, app.js, sqlite.worker.js, sql-wasm.wasm, sources.json,
  .nojekyll
    The search website. It runs in the browser with no server needed.
- db\
    The database of people, split into pieces of up to 10 MB.
- LICENSE
    The licence and credits.
- Roman_Source_list_squarespace.html
    The list of sources used, laid out for a Squarespace page.

Licence and credits
-------------------
Copyright (c) 2026 Mark Vickery. The list is licensed under the Creative
Commons Attribution-ShareAlike 4.0 International licence (CC BY-SA 4.0):
https://creativecommons.org/licenses/by-sa/4.0/
See LICENSE for the full terms.

Inscription data:
- Epigraphic Database Heidelberg (CC BY-SA 4.0).
- The LIST dataset of the Epigraphik-Datenbank Clauss-Slaby, by Kase,
  Hermankova and Sobotkova (CC BY 4.0).
- EDR, Epigraphic Database Roma (Sapienza University of Rome and
  partners), EpiDoc edition v12, https://zenodo.org/records/18468635,
  CC BY 4.0. Only names, find-places, dates and record numbers were used.
- GIST v1.1, Greek Inscriptions in Space and Time, by Kase, Hermankova
  and Sobotkova (SDAM, Aarhus University; CC BY 4.0),
  https://doi.org/10.5281/zenodo.10139110, built from PHI Greek
  Inscriptions (Packard Humanities Institute, epigraphy.packhum.org) and
  Trismegistos. Only names, find-places, dates and PHI numbers were
  used; no inscription texts are reproduced.
- D. H. French, Roman Roads and Milestones of Asia Minor, vol. 3:
  Milestones (British Institute at Ankara, Electronic Monograph,
  2012-2016; (c) British Institute at Ankara), https://biaa.ac.uk/?p=1330.
  Only the names, offices and milestone numbers of the Roman officials in
  its indices were used; no texts are reproduced.

- I.Sicily (Inscriptiones Siciliae), University of Oxford
  (CC BY 4.0), https://sicily.classics.ox.ac.uk.
- Inscriptions of Aphrodisias 2007 (IAph2007), by J. Reynolds, C. Roueche and G. Bodard
  (CC BY 2.5), https://insaph.kcl.ac.uk/iaph2007.
- IOSPE, Inscriptions of the Northern Black Sea, King's College London
  (CC BY 2.0 UK), https://iospe.kcl.ac.uk.
- Inscriptions of Roman Tripolitania 2021 (IRT2021), King's College London
  (CC BY-NC-SA 4.0), https://irt2021.inslib.kcl.ac.uk.
- MAMA XI, Monumenta Asiae Minoris Antiqua XI, by P. Thonemann and others
  (CC BY-NC-SA 3.0), https://mama.csad.ox.ac.uk/.
- Cretan Institutional Inscriptions, by I. Vagionakis (CC BY-NC-SA 4.0),
  https://github.com/IreneVagionakis/CretanInscriptions.
- Hispania Epigraphica 2012 to 2019, Universidad Complutense de Madrid
  (facts only).
- Inscriptions of Israel/Palestine (IIP), Brown University
  (CC BY-NC 4.0), https://library.brown.edu/iip.
  Only names, offices, find-places, dates and record numbers were used
  from these eight.

Inscriptions of Britain, and the Vindolanda and Bath tablets: Roman
Inscriptions of Britain (RIB Online, romaninscriptionsofbritain.org,
CC BY 4.0).
- Inscriptions: The Roman Inscriptions of Britain I (R.G. Collingwood and
  R.P. Wright) and III (R.S.O. Tomlin, R.P. Wright and M.W.C. Hassall).
- Vindolanda: Tabulae Vindolandenses II-IV, ed. A.K. Bowman, J.D. Thomas
  and R.S.O. Tomlin. The print-edition material is copyright the Trustees
  of the British Museum.
- Bath: Tabellae Sulis, ed. R.S.O. Tomlin, in B.W. Cunliffe (ed.), The
  Temple of Sulis Minerva at Bath II (1988).

Letters of Cassiodorus: the translation by Thomas Hodgkin (1886), from Project Gutenberg. 
Coins: Online Coins of the Roman Empire (OCRE) and Coinage of the Roman Republic Online (CRRO), American Numismatic Society (
https://numismatics.org/ocre/, ODbL 1.0).
Texts: Perseus Digital Library, The Latin Library (via the CLTK mirror),
Tesserae and First1KGreek.

The names were extracted, merged, dated and annotated from these sources,
so the data has been changed from the originals.

Dates in the details (added 02/12/2026): each person also shows, where
known, the year of birth and death, the reign (BCE/CE), the years as consul
and dictator, and when the record was last updated.

# Evidence behind the rules

Effect sizes are Cohen's d / Hedges' g. Mayer's own medians come from short lab studies by his
group and run high; independent meta-analyses land around 0.3-0.5. Plan with the smaller numbers.

## Multimedia learning

| Principle | Mayer 2021 median d | Independent estimate | Rule in SKILL.md |
|---|---|---|---|
| Words + pictures | 1.35 | | step 2 |
| Temporal / spatial contiguity | 1.31 / 0.82 | among the largest in Noetel et al. 2022 (29 reviews, 1,189 studies) | text next to diagram |
| Coherence (cut extras) | 0.86 | seductive details hurt: Sundararajan & Adesope 2020, 58 studies | step 1 |
| Pre-training (terms first) | 0.78 | possibly non-significant in Noetel 2022 - unresolved | step 3 |
| Generative activity | 0.71 | | step 5 |
| Signaling | 0.70 | g 0.53 retention / 0.33 transfer (Schneider 2018); d 0.38 (Alpizar 2020); larger for novices | idea colours, numbered headings |
| Segmenting | 0.67 | | stepper |
| Personalization ("you") | 1.00 | | step 6 |
| Redundancy (same text twice) | 0.10 | | don't repeat labels as prose |

Sources: Mayer, research-based principles (https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf);
Noetel et al. 2022, Review of Educational Research (https://journals.sagepub.com/doi/abs/10.3102/00346543211052329);
signaling summary (https://inspire.acu.edu.au/articles/signalling); seductive details (DOI 10.1007/s10648-020-09522-4).

## Expertise reversal

Scaffolding that helps novices slows or hurts experts (Kalyuga 2007, Educ. Psych. Review 19:509).
Rost et al. 2013 (n = 147): developers reject one-size-fits-all architecture docs and want
task-oriented navigation. -> layered page, reference collapsed, time per layer in the nav.

## Retrieval, pre-questions, self-explanation

- Testing effect: g 0.50 [0.42, 0.58], k = 159, vs restudy (Rowland 2014, https://doi.org/10.1037/a0037559);
  Adesope 2017 ~0.6-0.7. Moderators in Rowland: with feedback g 0.73 [0.61, 0.86], without 0.39 [0.29, 0.49];
  retention interval of a day or more 0.69, under a day 0.41; published 0.58, unpublished 0.25. Without feedback,
  questions most readers get wrong (≤ 50 % correct) give no benefit (g 0.03). -> feedback on every check question.
- Transfer of testing to new questions: d 0.40 [0.31, 0.50], 192 effect sizes (Pan & Rickard 2018,
  https://doi.org/10.1037/bul0000151); near zero without application-type questions or elaborated feedback.
  -> check questions apply an idea to a new situation.
  Dunlosky et al. 2013 rate only practice testing and spacing "high utility"; rereading and highlighting low
  (https://www.aft.org/ae/fall2013/dunlosky).
- Pre-questions: g 0.54 for the pre-asked content, ~0 for other content (St. Hilaire, Chan & Ahn 2023,
  https://doi.org/10.3758/s13423-023-02353-8). -> ask about the core ideas only.
- Self-explanation: g 0.55, prompts that say what to explain g 0.70 vs generic 0.40 (Bisra et al. 2018,
  https://doi.org/10.1007/s10648-018-9434-x).

## Spacing (the re-check)

- Spaced vs massed retrieval practice: g 1.02 uncorrected, **g 0.74 [0.55, 0.92] after trim-and-fill**,
  11 studies / 39 effect sizes, independent group (Latimier, Peyre & Ramus 2021,
  https://doi.org/10.1007/s10648-020-09572-8). Expanding vs uniform gaps: g ≈ 0.03, no difference.
- Best gap is about 10-20 % of how long the material must be remembered (≈ 20 % for a few weeks, ≈ 5 % for a year);
  a gap that is too long costs less than one that is too short (Cepeda et al. 2008,
  https://www.yorku.ca/ncepeda/publications/CVRWP2008.html; proponent group). Distributed practice d 0.85 in Donoghue &
  Hattie 2021 (https://doi.org/10.3389/feduc.2021.581216), no bias correction, so likely inflated.
- Successive relearning (Rawson & Dunlosky): retrieve with feedback until correct, then again in later sessions;
  later sessions take about a minute per concept. Gains are on the practised items, small on new questions
  (Higham et al. 2022). The claim that one relearning session already helps is from an APS summary, primary papers
  not checked.
- Boundary: most studies use word pairs and cued recall; classroom concept learning shows the effect, procedural
  maths only d 0.28 (Dunlosky et al., successive relearning chapter).
  -> `check.js`: same questions again when the reader returns after ≥ 1 day, missed ones first, a suggestion to
  come back after about a week; one fixed gap, no expanding schedule; no second question set.

## Feedback

- Feedback overall d 0.48 [0.44, 0.51], k = 994; reinforcement only 0.24, corrective 0.46, high-information 0.99
  (Wisniewski, Zierer & Hattie 2020, https://doi.org/10.3389/fpsyg.2019.03087).
- Computer-based item feedback: elaborated (with explanation) 0.49, "correct answer" 0.32, "right/wrong" 0.05
  (Van der Kleij et al. 2015, https://doi.org/10.3102/0034654314564881).
  -> every check question explains why the answer is right and why the chosen wrong option is wrong; no praise.

## Generative activities

- Teaching: preparing to teach g 0.35, preparing and then teaching g 0.56, 28 studies (Kobayashi 2019,
  https://doi.org/10.1111/jpr.12221). Teaching helps most when done from memory (Fiorella, "Learning by teaching",
  citing Koh et al. 2018). -> the explain box says "without scrolling up" and keeps the model answer closed until
  the reader wrote something.
- Drawing: median d 0.40 in Mayer's group (Fiorella & Mayer 2015, via Lawson & Mayer 2024,
  https://doi.org/10.3389/fpsyg.2024.1452385), but in that 2024 study with animated lessons drawing did not help
  and summarizing did (d 0.54 after a week). Support for drawing only helps when it makes the learner compare their
  drawing with a correct one, g 0.35 (Leutner & Biele 2025, https://doi.org/10.1007/s10648-025-10067-7).
- Concept maps: g 0.58 overall, constructing 0.72 vs studying 0.43 (Schroeder et al. 2018, via the Clearinghouse
  Unterricht review), but only 0.29-0.48 against comparable activities. Mapping added nothing on top of retrieval
  practice (O'Day & Karpicke 2021), and the earlier retrieval-over-mapping advantage vanished with equal study time
  (Mayrhofer et al. 2023, https://doi.org/10.3389/fpsyg.2023.1258359).
  -> no drawing or rebuild-the-diagram activity: the pages are already visual and the quiz already retrieves.
- The per-strategy medians usually quoted for Fiorella & Mayer (teaching 0.77, mapping 0.62) come from the
  proponents' book via secondary sources; the 2016 article was not readable. Plan with the independent numbers.

## Misconceptions

- Refutation text (state the wrong belief, refute it, explain): g 0.41, 44 comparisons, n = 3,869 (Schroeder &
  Kucera 2022, Educ Psychol Rev, PMC8784251). -> correct a misconception the readers are known to hold.

## Examples, comparison, concreteness

- Worked examples g 0.48, correct examples beat incorrect (Barbieri et al. 2023). -> trace one real request end to end.
- Comparing cases d ~0.50, best when the principle is stated after the comparison (Alfieri, Nokes-Malach & Schunn 2013,
  https://www.lrdc.pitt.edu/Schunn/papers/ContrastingCasesMeta-AlfieriEtAl2013.pdf). -> before/after, then the rule.
- Concreteness fading: concrete first, then abstract (Fyfe et al. 2014, review; called underspecified by Fyfe & Nathan 2018).
- Productive failure g 0.36 (0.87 bias-corrected, Sinha & Kapur 2021) - needs active problem solving, weak fit for docs;
  at most pose the problem before the solution.
- Narrative beats expository text for recall and comprehension (Mar et al. 2021, 75+ samples). -> problem -> mechanism -> consequence.

## Diagrams and notation

- Moody 2009 "Physics of Notations" (IEEE TSE 35(6)), theory not tested effects: one symbol per concept, discriminable
  symbols, semantic transparency, complexity management (hierarchy), cognitive integration across diagrams, several
  visual variables, dual coding, graphic economy, cognitive fit.
- Edge crossings are the strongest layout factor for comprehension (Purchase 1997); crossings on the traced path matter most.
- Labels near the data beat distant legends (Huestegge & Philipp 2011), not a panacea in dense graphs.
- Larkin & Simon 1987: a diagram helps when it groups related information by location and makes relations perceptual.
- Animation: d 0.37 (Höffler & Leutner 2007), g 0.23 (Berney & Bétrancourt 2016). The gain comes from representational
  animations that show the change being learned; decorational animation does not help. Tversky et al. 2002: animation
  must match the concept (congruence) and be slow and discrete enough to perceive (apprehension); much of the reported
  benefit disappears against well-designed static step sequences. Segmenting an animation and letting the learner pace
  it helps (Mayer & Chandler 2001; Spanjers et al. 2010). -> reader-paced step animations of the changing thing only,
  each step with a caption, final frame a complete static diagram.

## How developers use docs

- Diagrams are mostly informal and transient (Cherubini et al. 2007); 35 of 50 professionals used no UML (Petre 2013).
  -> informal boxes and arrows, no formal notation.
- Sequence diagrams helped only experienced readers (Scanniello et al. 2013): notation familiarity matters.
- "Why" questions are the hardest to answer from code and docs (LaToza & Myers 2010; LaToza, Venolia & DeLine 2006).
  -> state rationale and the rejected alternative.
- Good docs: intent, examples, matching to scenarios, penetrability, format (Robillard & DeLine 2011).
- Information foraging (Pirolli & Card): readers follow cues and leave when they weaken -> headings say what the section answers.

## LLM output

- Longer LLM explanations raise confidence without improving discrimination of right vs wrong answers
  (Steyvers et al. 2024, Nature Machine Intelligence, https://www.nature.com/articles/s42256-024-00976-7).
- Verbosity bias in preference labels (Saito et al. 2023). -> length is not quality; restructure, then cut.
- Curse of knowledge: experts mispredict novices and debiasing mostly fails (Hinds 1999). -> cold-reader test.

## Visual design (type, colour, layout)

Type
- Larger text read and understood better: n = 104, eye tracking, 10-26 pt; more correct answers at 18 and 26 pt
  (Rello, Pielot & Marcos 2016, https://doi.org/10.1145/2858036.2858204). Reading speed is flat over a wide size band
  (Legge, Rubin & Luebker 1987). -> body 19px, small labels never below 12px.
- Line spacing: only the extremes hurt (0.8 and 1.8, Rello 2016); speed plateaus from about 1.25x standard spacing
  (Chung 2004, via Chung et al. 2008, PMC2729069). -> 1.65 for the serif body, 1.5-1.55 for UI text.
- Line length: longer lines (up to 100 cpl) are not slower and do not cost comprehension, but readers prefer moderate
  lengths (Dyson 2004, Behav & IT 23(6)). -> about 70 characters.
- Typeface: no font is best for everyone; preference does not predict speed, comprehension unaffected (Wallace et al.
  2022, https://doi.org/10.1145/3502222). Hard-to-read fonts do not help learning: recall d = -0.01, transfer d = 0.03
  (Xie, Zhou & Liu 2018, https://doi.org/10.1007/s10648-018-9442-x). Uppercase loses its advantage at comfortable
  sizes (Arditi & Cho 2007); extra letter spacing neither helps nor hurts reading (Perea et al. 2016). -> keep caps and
  tracking to short labels.
- Polarity: dark text on light is read more accurately, more so for small text (Piepenbrock, Mayr & Buchner 2013/2014).
  -> light theme is the default; dark is an option.

Colour
- Cueing in multimedia: retention d = 0.27 [0.08, 0.46], transfer d = 0.34 [0.12, 0.56] (Xie et al. 2017,
  https://doi.org/10.1371/journal.pone.0183884). A temporary colour change on the part being explained improved
  transfer, not retention (Ozcelik et al. 2010, https://doi.org/10.1016/j.chb.2009.09.001). -> the current element in a
  step animation changes form and colour; idea colours are cues, not decoration.
- Pleasant colour in learning material ("emotional design"): retention d = 0.39, transfer 0.33 (Brom, Stárková &
  D'Mello 2018, https://doi.org/10.1016/j.edurev.2018.09.004); replicated at g 0.27-0.35 (Wong & Adesope 2021).
- Background tint and colour combination did not change retention (Hall & Hanna 2004,
  https://doi.org/10.1080/01449290410001669932); no study found on grey or beige grounds. -> the ground colour is a
  taste choice; boundaries that matter get a 3:1 rule (WCAG 1.4.11), never a fill difference alone.
- Colour blindness: the earlier idea set had blue and plum at ΔE 3.1 under protanopia (dataviz validator,
  --pairs all). The current set passes all pairs in light and dark; every idea also carries its number and name, so
  colour is never the only cue (Okabe & Ito, https://jfly.uni-koeln.de/color/).

Layout and diagrams
- Scrolling one long page hurt comprehension of complex web text, most for readers with low working memory
  (Sanchez & Wiley 2009, https://doi.org/10.1177/0018720809352788); screen reading of expository text trails paper by
  g = -0.32 (Clinton 2019, https://doi.org/10.1111/1467-9817.12269). Readers relocate information better in page-like
  units (Piolat et al. 1997, via Sanchez & Wiley). -> sections far apart, each idea opening with one large heading, and a
  persistent section menu that marks where the reader is.
- Segmenting helps retention and transfer, small to medium effects, 56 studies (Rey et al. 2019,
  https://doi.org/10.1007/s10648-018-9456-4).
- Margins improved reading speed and comprehension; leading changed only preference (Chaparro et al. 2004, small study).
- Good grouping and alignment went with faster search and higher preference (Parush, Nadir & Shtub 1998); common region
  groups on its own (Palmer 1992). -> one text column and one figure track, fixed columns inside diagrams, related
  parts grouped by space and a rule rather than by a tinted box.
- Diagram layout: reduce edge crossings first, then bends (Purchase 1997, via Purchase et al. 2010); keep paths
  continuous (Ware et al. 2002); UML comprehension drops with size, keep to about 30-60 elements (Störrle,
  https://doi.org/10.1007/s10270-016-0529-x). Presentation size alone did not change learning (Zhang et al. 2024,
  https://doi.org/10.1002/acp.4223). -> diagrams fill the plate for legible labels, but splitting beats enlarging.

## Weak or rejected

Learning styles (myth); Mayer's large medians (inflated); decorative or autoplaying animation; interactive articles
(Hohman et al. 2020, mainly engagement evidence); Physics of Notations (untested theory).
Interleaving: g 0.42 [0.34, 0.50] overall but not significant for expository texts and negative for words; it helps
inductive category learning from many examples (Brunmair & Richter 2019, https://doi.org/10.1037/bul0000209).
Productive failure (needs a real problem-solving phase). Predicting before a reveal (Brod 2021): plausible, no pooled
effect; the pre-questions cover it. Elaborative interrogation d 0.56 (Donoghue & Hattie 2021): mostly isolated facts,
covered by the self-explanation box.

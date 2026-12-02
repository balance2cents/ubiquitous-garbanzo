from _dsl import L

GLANCE = {
    "citation": "Tukachinsky, R., Walter, N., & Saucier, C. J. (2020). Antecedents and effects of parasocial relationships: A meta-analysis. Journal of Communication, 70(6), 868–894. https://doi.org/10.1093/joc/jqaa034",
    "question": "After 40 years and 120 studies, what do we actually know about who forms parasocial relationships, what drives them, and what they do to us?",
    "answer": "PSRs are not a crutch for lonely people (no link with loneliness, shyness or self-esteem). They work like ordinary friendships: driven by similarity, attractiveness and time spent, slightly stronger in women and anxiously attached people. They go hand in hand with deep media involvement and with persuasion (r ≈ .40 with attitudes, intentions and behavior). PSR and PSI are related (r = .44) but distinct.",
    "method": "A meta-analysis: the authors pooled correlations from 120 PSR studies (1979–2019) plus 23 PSI studies, using random-effects models, and tested whether study methods (samples, designs, scales) change the results.",
    "numbers": [
        ["k = 120", "PSR studies pooled (≈1,200–16,000 people per correlate)"],
        [".06 (n.s.)", "PSR with loneliness: the 'lonely viewer' idea fails"],
        [".60 / .52", "PSR with social attractiveness / perceived similarity (homophily)"],
        [".44", "correlation between PSR and PSI: related, not the same"],
        [".43 / .39", "PSR with persona-related attitudes / behavior"],
    ],
    "verdict": "The best single overview of the field and a great anchor for the other papers on this shelf. Its numbers are averages over very different studies (huge heterogeneity) and almost all correlational, so read them as 'how strongly things go together', not 'what causes what'.",
}

LECTURES = [

L(1, "What a Meta-Analysis Does, and PSR vs. PSI",
  "Instead of trusting one study, pool 120. First result: interaction and relationship correlate only moderately.",
  [
   ("Meta-analysis in plain words", """
<p>A <b>meta-analysis</b> is a study of studies. It collects every relevant study it can find, extracts the same statistic from each (here, the <b>correlation r</b> between PSR and some other variable), and combines them into a <b>pooled estimate</b>, giving larger studies more weight. The number of studies is written <b>k</b>.</p>
<p>Why it matters: single studies are noisy, small and context-bound. A pooled result over many samples is far more trustworthy. A meta-analysis can also test whether <b>study features</b> (students vs. adults, surveys vs. experiments, which scale) change the results; these are <b>moderators</b>.</p>
<p>This one searched databases in 2019 for "parasocial," asked 16 experts for unpublished work, contacted authors for missing correlations (got 27 of 38), and included only people aged 13+. Result: <b>120 PSR studies</b> and <b>23 PSI studies</b>, mostly published after 2010.</p>
"""),
   ("Classifying by what was measured, not what it was called", """
<p>Because the field mixed up its terms, the authors classified studies by the <b>actual measure</b>: Rubin's "PSI-Scale," the CPPI and Tukachinsky's Multiple-PSR scale count as <b>PSR</b> (ongoing sense of kinship); the EPSI and PSI-Process scales count as <b>PSI</b> (give-and-take during exposure). This follows directly from Dibble et al. (2016), the first paper on your Media shelf.</p>
<p>They call the old confusion a <b>jingle-jangle fallacy</b>: the "jingle" is using one name for different things; the "jangle" is using different names for the same thing.</p>
"""),
   ("Result: related, not redundant", """
<p>PSR and PSI correlate <b>r = .44</b> (k = 6): moderate. That fits both views in the literature: PSRs can grow from repeated PSIs, but you can have one without the other (a relationship with a character who never addresses you; an interaction with a host you don't care about). Some even argue they're <b>orthogonal</b> (independent).</p>
"""),
  ],
  ["Meta-analysis pools results across studies; k = number of studies.",
   "Studies were classified by the measure used, not the label.",
   "Jingle-jangle fallacy: same name for different things, or different names for the same thing.",
   "PSR–PSI correlation r = .44: related but distinct."],
  [("Meta-analysis", "A study that statistically combines the results of many studies on the same question.", "concept"),
   ("Pooled estimate", "The combined effect size across studies, weighted by their precision.", "concept"),
   ("k", "The number of studies (or samples) included in a meta-analytic estimate.", "concept"),
   ("Moderator (meta-analysis)", "A study characteristic that changes the size of an effect across studies.", "concept"),
   ("Jingle-jangle fallacy", "Using one label for different constructs (jingle) or different labels for the same construct (jangle).", "concept"),
   ("Orthogonal constructs", "Concepts that vary independently of each other.", "concept"),
   ("Riva Tukachinsky", "Communication scholar, lead author of this meta-analysis and creator of the Multiple-PSR scale.", "person")],
  [("mc", "In a meta-analysis, 'k' refers to:",
    ["The correlation", "The number of studies", "The number of people", "The confidence level"], 1,
    "k = studies; n = participants."),
   ("mc", "How were studies classified as PSR or PSI?",
    ["By the term the authors used", "By the measure actually used", "By publication year", "Randomly"], 1,
    "E.g., Rubin's 'PSI-Scale' counted as a PSR measure."),
   ("tf", "PSR and PSI correlated almost perfectly (r ≈ .90).", False,
    "r = .44, moderate."),
   ("mc", "Calling two different constructs by the same name is the:",
    ["Jangle fallacy", "Jingle fallacy", "Ecological fallacy", "Sunk cost fallacy"], 1,
    "Jingle = same name, different things."),
  ],
  ("One study vs. many",
   """A news site reports: "New study: Netflix bingers form fake friendships because they're lonely!" The study surveyed 150 students once.""",
   [("Why should you weigh this meta-analysis more than that single study?",
     """The meta-analysis pools 11 studies on loneliness (thousands of people across samples) and finds no meaningful link (r = .06, n.s.). One small student survey can easily produce a chance or context-specific result; pooled evidence is far more stable."""),
    ("What would make you take the single study more seriously?",
     """A large, preregistered, diverse sample; a validated PSR measure that isn't just liking; longitudinal data showing loneliness preceding PSR; and replication by other teams.""")]),
  ["Name a belief about media you hold because of one striking study or story. What would a meta-analysis say?",
   "Can you think of a jingle-jangle example in your own field (two words used for the same thing, or one word for two)?"]),

L(2, "Lonely Viewers? Substitution vs. Extension",
  "The 'parasocial bonds replace real friends' idea mostly fails. PSRs extend your social life instead.",
  [
   ("The substitution hypothesis", """
<p>Rooted in <b>uses and gratifications</b>, the <b>substitution</b> (or compensation, deficiency) hypothesis says people with poor social lives, such as lonely, shy, insecurely attached or low self-esteem people, turn to one-sided media bonds because those carry no risk of rejection. It dominated research for decades.</p>
<p>Attachment styles matter here: <b>secure</b> (comfortable with closeness), <b>anxious</b> (clings, fears abandonment), <b>avoidant</b> (keeps distance).</p>
"""),
   ("The Panksepp–Jakobson hypothesis", """
<p>The alternative: our brains didn't evolve separate circuits for media figures, so we process characters with the same "<b>ancient emotion circuits</b>" we use for real people. We know they're not real, but the same social machinery runs. Prediction: PSRs <b>mirror</b> real relationships. People who seek bonds in life also form PSRs, and the same things that make friendships form (similarity, attraction, time together) drive PSRs.</p>
"""),
   ("What the data say", """
<ul>
<li>PSR is linked to <b>social motives</b> for media use: companionship (r = .41) and social interaction (.36), but not habitual pastime use (.03).</li>
<li><b>Loneliness</b>: r = .06, not significant. <b>Shyness/low gregariousness</b>: .07, n.s. <b>Self-esteem</b>: .08, n.s.</li>
<li>Only <b>anxious attachment</b> showed a small link (r = .19): people who cling to others also bond more with media figures, which fits "extension" as much as "substitution."</li>
</ul>
<p>Verdict: <b>PSRs are an extension of social life, not a substitute for it.</b></p>
"""),
  ],
  ["Substitution hypothesis: PSRs compensate for social deficits.",
   "Panksepp–Jakobson: we process media figures with the same social circuits as real people.",
   "No link with loneliness, shyness or self-esteem.",
   "Small link with anxious attachment; strong link with social motives.",
   "PSRs extend rather than replace social life."],
  [("Substitution hypothesis", "The idea that people with poor social lives form PSRs to compensate for missing real relationships.", "concept"),
   ("Panksepp–Jakobson hypothesis", "The idea that media figures are processed by the same ancient social and emotional brain circuits as real people.", "concept"),
   ("Attachment style", "A relational pattern formed in childhood: secure, anxious or avoidant.", "concept"),
   ("Anxious attachment", "An attachment style marked by clinging and fear of abandonment.", "concept"),
   ("Ritualized vs. instrumental media use", "Using media habitually to pass time vs. purposefully for specific goals.", "concept")],
  [("mc", "What was the pooled correlation between PSR and loneliness?",
    [".06, not significant", ".41", ".60", "−.30"], 0,
    "No support for the 'lonely viewer' idea."),
   ("mc", "Which 'social deficit' variable WAS significantly linked to PSR?",
    ["Loneliness", "Low self-esteem", "Anxious attachment", "Shyness"], 2,
    "r = .19."),
   ("tf", "PSR intensity was linked to habitual, pastime media use.", False,
    "r = .03, n.s.; it was linked to social motives instead."),
   ("mc", "The Panksepp–Jakobson view predicts that PSRs:",
    ["Replace real friendships", "Mirror real relationships and their drivers", "Only happen with fictional characters", "Are rare"], 1,
    "Same circuits, same drivers."),
  ],
  ("The worried parent",
   """A parent says: "My 16-year-old talks about her favorite streamer like a friend. She must be lonely.\"""",
   [("What does the meta-analysis suggest?",
     """Probably not. Across 11 studies there was no meaningful link between PSR and loneliness. PSRs tend to go along with a social orientation, not a lack of it, so a teen who bonds with streamers is typically also someone who values friendships."""),
    ("What would actually be worth watching for?",
     """Whether the bond crowds out real-life activities or relationships, or involves anxious, clingy patterns (the one small link). The PSR itself isn't a red flag; displacement and distress would be.""")]),
  ["Who are your 'parasocial friends'? Do they extend your social life or stand in for it?",
   "Why do you think the 'lonely fan' stereotype is so persistent despite weak evidence?"]),

L(3, "What Drives PSRs, and What They Do",
  "Similarity, attractiveness and hours spent drive PSRs. PSRs travel with deep involvement and persuasion.",
  [
   ("Drivers, just like friendship", """
<ul>
<li><b>Social attractiveness</b> (would fit in your social circle): r = .60</li>
<li><b>Perceived homophily</b> (they're similar to you): .52</li>
<li><b>Physical attractiveness</b>: .51</li>
<li><b>Exposure</b> (time spent with the figure): .31. In real life, casual friendship takes about 30 hours and good friendship about 140.</li>
<li><b>Sex</b>: women report slightly stronger PSRs (r = .05, tiny). No difference between same-sex and cross-sex PSRs.</li>
<li>No difference between <b>fictional and real</b> figures, or <b>interactive vs. non-interactive</b> media.</li>
</ul>
"""),
   ("PSR as part of media involvement", """
<p>PSR correlates strongly with <b>identification</b> (r = .65: seeing the story through the character's eyes) and <b>transportation</b> (.59: getting lost in the story world). That looks paradoxical, since in a PSR you relate to the character as a separate person. The explanation: identification happens moment to moment during viewing and people switch perspectives back and forth, while PSR is the overall bond, so both can be reported afterward.</p>
<p>PSR related more strongly to identification (.64) than PSI did (.45). Breaking the fourth wall boosts PSI but not PSR or identification.</p>
"""),
   ("PSRs and persuasion", """
<p>The <b>Entertainment Overcoming Resistance Model (EORM)</b> (Moyer-Gusé) says liked characters act like trusted "super peers": we resist their messages less and counterargue less. Results:</p>
<ul>
<li>PSR with persona-related <b>attitudes</b> r = .43, <b>behavioral intentions</b> .40, <b>behavior</b> .39.</li>
<li>PSI did about the same for attitudes (.43) and intentions (.47).</li>
<li>Too few studies (k = 3) measured counterarguing or reactance to test the proposed mechanism.</li>
</ul>
<p>This is why influencer marketing works, and why the K-pop and comeback papers on this shelf care about PSR.</p>
"""),
  ],
  ["PSR drivers: social attractiveness (.60), homophily (.52), physical attractiveness (.51), exposure (.31).",
   "No difference for fictional vs. real or interactive vs. not.",
   "PSR travels with identification (.65) and transportation (.59).",
   "PSR correlates ≈ .40 with persona-related attitudes, intentions and behavior.",
   "The mechanism (less counterarguing) remains untested."],
  [("Homophily", "Perceived similarity between oneself and another person (or media figure).", "concept"),
   ("Social attractiveness", "Judging someone as someone who'd fit comfortably in your social circle.", "concept"),
   ("Identification", "Temporarily adopting a character's perspective and experiencing the story through them.", "concept"),
   ("Transportation", "Becoming mentally immersed in a story world and losing track of your surroundings.", "concept"),
   ("EORM", "Entertainment Overcoming Resistance Model: liked characters reduce resistance and counterarguing to persuasive messages.", "concept"),
   ("Reactance", "Resistance triggered when people feel their freedom is threatened by persuasion.", "concept"),
   ("Counterarguing", "Generating arguments against a persuasive message.", "concept")],
  [("mc", "Which driver had the strongest correlation with PSR?",
    ["Exposure", "Physical attractiveness", "Social attractiveness", "Sex"], 2,
    "r = .60."),
   ("tf", "PSRs with fictional characters were significantly weaker than with real people.", False,
    "No significant difference."),
   ("mc", "Which involvement variable correlated r = .65 with PSR?",
    ["Transportation", "Identification", "Loneliness", "Reactance"], 1,
    "Transportation was .59."),
   ("mc", "Why couldn't the EORM mechanism be tested?",
    ["It was disproven", "Only 3 studies measured counterarguing/reactance", "PSR had no effect", "Data were lost"], 1,
    "Too few studies."),
   ("tf", "PSR correlated about .40 with persona-related attitudes, intentions and behavior.", True,
    ".43, .40, .39."),
  ],
  ("Designing an influencer campaign",
   """A health nonprofit wants to promote HPV vaccination among 18–25-year-olds using creators.""",
   [("Using the drivers above, what kind of creator should they pick?",
     """Someone the audience already has a PSR with and sees as similar (homophily .52) and socially attractive, i.e., a peer who'd fit in their friend group (.60), with a long posting history the audience has spent time with (exposure .31). Pick an established creator in their niche over a celebrity with polish but little relatability."""),
    ("What evidence gap should make them cautious, and how could they address it?",
     """The PSR–persuasion link is correlational, and the mechanism (less counterarguing) is untested. Run a small A/B test: the same message from a high-PSR creator vs. a neutral spokesperson, measuring both attitudes and counterarguing, before scaling up.""")]),
  ["Which media figure feels most 'like you'? Does that similarity explain your bond?",
   "Have you changed a habit or bought something because a creator you like recommended it?"]),

L(4, "Method Lessons: Samples, Scales and Publication Bias",
  "Students give smaller effects, the scale you pick changes your answer, and the field is very WEIRD.",
  [
   ("Moderators: do methods change the results?", """
<ul>
<li><b>Students vs. general adults</b>: student samples gave <b>weaker</b> PSR–attitude (.27 vs. .56) and PSR–intention (.22 vs. .46) correlations. So student samples are, if anything, conservative.</li>
<li><b>U.S. vs. non-U.S.</b>: no significant differences.</li>
<li><b>Surveys vs. experiments</b>: no significant differences.</li>
<li><b>Which scale</b>: it matters. Rubin's PSI-Scale gave much stronger PSR–attitude correlations (.50) than the Multiple-PSR scale (.26), likely because Rubin's scale is "muddled by empathy and attraction items." The CPPI scale correlated more with identification (.77 vs. .52).</li>
<li>The full Rubin scale and ad hoc subsets of it performed the same.</li>
</ul>
"""),
   ("Publication bias", """
<p>The <b>file-drawer problem</b>: studies with null results often go unpublished, which inflates pooled effects. The authors ran three checks (<b>Egger's regression</b>, <b>Begg and Mazumdar's rank test</b> and <b>trim-and-fill</b>, which estimates missing studies and corrects the estimate). Bias was minimal; e.g., identification dropped only from .65 to .60 after correction.</p>
"""),
   ("Who's missing: the WEIRD problem", """
<p>Most samples were from <b>WEIRD</b> countries (Western, Educated, Industrialized, Rich, Democratic) and racially homogeneous. Of 120 studies, only 13 were East Asian, 4 Middle Eastern, 2 South Asian, and 1 each from Africa, Oceania and South America. Ethnic minorities, who see fewer non-stereotyped media figures like themselves, are especially understudied.</p>
"""),
  ],
  ["Student samples gave smaller (more conservative) effects.",
   "No differences by country (U.S./non-U.S.) or design (survey/experiment).",
   "Rubin's scale inflates attitude links vs. the Multiple-PSR scale (.50 vs. .26).",
   "Little publication bias.",
   "The evidence base is overwhelmingly WEIRD."],
  [("Publication bias (file-drawer problem)", "The tendency for non-significant results to go unpublished, inflating the apparent effect.", "concept"),
   ("Trim-and-fill", "A method that estimates 'missing' studies and adjusts the pooled effect for publication bias.", "concept"),
   ("Egger's regression test", "A statistical test for asymmetry that signals possible publication bias.", "concept"),
   ("WEIRD samples", "Participants from Western, Educated, Industrialized, Rich and Democratic societies.", "concept"),
   ("Convenience sample", "Participants chosen because they're easy to reach, such as college students.", "concept")],
  [("mc", "Compared with general adult samples, student samples produced:",
    ["Stronger correlations", "Weaker correlations for attitudes and intentions", "Identical results everywhere", "No PSRs"], 1,
    "So student samples are conservative."),
   ("mc", "Why did Rubin's PSI-Scale give stronger PSR–attitude correlations than the Multiple-PSR scale?",
    ["It's more recent", "It includes attraction/empathy items, overlapping with attitudes", "It's longer", "It's only used on adults"], 1,
    ".50 vs. .26."),
   ("tf", "The meta-analysis found substantial publication bias that wiped out most effects.", False,
    "Bias was minimal."),
   ("mc", "How many of the 120 studies came from Africa?",
    ["0", "1", "13", "40"], 1,
    "One each from Africa, Oceania and South America."),
  ],
  ("Choosing a scale",
   """You're planning a thesis on whether PSRs with finance influencers predict risky investing intentions.""",
   [("Which PSR measure would you choose, and why, given this paper?",
     """A validated relational measure such as the Multiple-PSR scale (or CPPI) rather than Rubin's PSI-Scale, because Rubin's scale includes attraction/liking items that inflate correlations with attitudes and intentions (.50 vs. .26 here). Otherwise you might 'find' a strong PSR effect that's really just liking."""),
    ("What sampling choice would strengthen generalizability?",
     """A non-student adult sample of actual investors from more than one country, since student samples give weaker attitude effects and the field is overwhelmingly WEIRD.""")]),
  ["If you ran a study tomorrow, where would your participants come from? What would that miss?",
   "Why might 'what scale you use' quietly change a research field's conclusions?"]),

L(5, "Reading It Critically",
  "The best overview available, with three big caveats: correlation, heterogeneity, and measures that overlap with liking.",
  [
   ("The authors' own limitations", """
<ul>
<li><b>Correlational evidence</b>: causal arrows could run backward. More exposure might build PSRs, or PSRs might lead to more viewing. Homophily might start PSRs, or people in good PSRs might come to see the figure as more similar (as happens in real friendships).</li>
<li>Very few studies measured both PSI and PSR, or counterarguing.</li>
<li>Samples are WEIRD and racially homogeneous.</li>
</ul>
"""),
   ("Further caveats", """
<ul>
<li><b>Huge heterogeneity</b>: I² values were mostly above 90%, meaning results varied enormously between studies, far more than chance. A pooled r of .43 is an average across very different situations, not "the" effect.</li>
<li><b>Measures overlap with liking</b>: the authors themselves warn that PSR measures overlap with attraction. So "attractiveness predicts PSR (.60)" is partly built in: liking is in both.</li>
<li><b>Small k</b> for some key estimates: PSR–PSI (k = 6), several deficit variables (k = 5).</li>
<li><b>Author involvement</b>: Tukachinsky created the Multiple-PSR scale that comes out "cleaner." That's not wrong, but it's worth noting.</li>
<li><b>"Behavior"</b> in many studies is self-reported.</li>
</ul>
"""),
   ("Use it as your map", """
<p>Read the other papers on this shelf against it: the comeback paper found attractiveness mattered most (fits .51–.60); the K-pop paper used a Rubin-type PSR scale (which this meta-analysis says inflates attitude links); Dibble et al. supplied the PSI/PSR split this meta-analysis builds on.</p>
"""),
  ],
  ["Correlational: direction of effects is unknown (exposure ↔ PSR, homophily ↔ PSR).",
   "Heterogeneity is massive (I² > 90%): pooled r's are averages over very different contexts.",
   "PSR measures overlap with liking, inflating 'attraction' links.",
   "Small k for some estimates; lead author created one of the compared scales.",
   "Best used as a map for reading individual papers."],
  [("Heterogeneity (I²)", "The share of variation in effects across studies that reflects real differences rather than chance; above 75% is high.", "concept"),
   ("Random-effects model", "A meta-analytic model assuming the true effect varies across studies, not one fixed value.", "concept"),
   ("Reverse causality", "When Y actually causes X rather than X causing Y.", "concept")],
  [("mc", "An I² above 90% means:",
    ["Studies agree almost perfectly", "Effects vary enormously across studies beyond chance", "No publication bias", "Small samples"], 1,
    "Pooled estimates average very different contexts."),
   ("tf", "The meta-analysis proves that more exposure causes stronger PSRs.", False,
    "It's correlational; PSRs may also drive more viewing."),
   ("mc", "Why is 'attractiveness predicts PSR' partly built in?",
    ["Attractive people are rare", "PSR measures include liking/attraction-type items", "The sample was small", "It's an experiment"], 1,
    "The authors warn about this overlap."),
   ("mc", "Which estimate rests on only 6 studies?",
    ["PSR with sex", "PSR with PSI", "PSR with attitudes", "PSR with exposure"], 1,
    "k = 6."),
  ],
  ("Connect the shelf",
   """You're writing a one-page summary of your Media shelf for a friend.""",
   [("Use this meta-analysis to evaluate one finding from another paper on the shelf.",
     """Example: the K-pop study found ads lowered 'parasocial relationship' measured with Rubin-type items after one post. The meta-analysis shows Rubin's scale inflates links with attitudes because it contains liking/attraction items, so that finding may be mostly 'ads lower liking'. Or: the comeback study's strongest predictor was attractiveness, consistent with the pooled .51–.60 attractiveness links."""),
    ("What single study would most improve the field, given this paper's gaps?",
     """A longitudinal, multi-country study (beyond WEIRD samples) that measures PSI (EPSI) and PSR (a relational scale) separately, plus liking as a control, and tracks exposure, homophily and persuasion over months to establish causal order and test the counterarguing mechanism.""")]),
  ["Which finding here most changed your view of fans and 'fake friendships'?",
   "Pick one pooled correlation and explain in a sentence what it does and doesn't mean."]),
]

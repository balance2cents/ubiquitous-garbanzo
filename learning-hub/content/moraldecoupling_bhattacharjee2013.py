from _dsl import L

GLANCE = {
    "citation": "Bhattacharjee, A., Berman, J. Z., & Reed, A., II. (2013). Tip of the hat, wag of the finger: How moral decoupling enables consumers to admire and admonish. Journal of Consumer Research, 39(6), 1167–1184. https://doi.org/10.1086/667786",
    "question": "When a star you admire does something immoral, how do you keep supporting them without feeling like a bad person?",
    "answer": "Besides the classic move of downplaying the wrong ('moral rationalization'), people use 'moral decoupling': they keep condemning the act but separate it from the person's performance ('terrible husband, great golfer'). It raises performance ratings without making the act seem less wrong, feels easier to justify, and is harder when the wrongdoing touches the job itself.",
    "method": "Six studies: five lab experiments and surveys with University of Pennsylvania participants (scenarios about an athlete, a CEO, a baseball player and a governor), plus a field study coding 124 online comments about Tiger Woods before his 2010 comeback.",
    "numbers": [
        ["6", "studies (5 lab, 1 field)"],
        ["64.5%", "chose a decoupling argument over a rationalization one when free to pick"],
        ["5.22 vs 3.66", "ease of justifying a decoupling vs. rationalizing argument (7-point scale)"],
        ["3.19 vs 4.62", "support for a baseball player who used steroids vs. evaded taxes"],
        ["124", "Tiger Woods comments coded: separation predicted support, integration predicted opposition"],
    ],
    "verdict": "A classic, clearly argued consumer-psychology paper that gave a name to something everyone does. The evidence is clever but mostly from students reading hypothetical scenarios, and the comparison with 'rationalization' is tilted by how extreme the rationalization statements are.",
}

LECTURES = [

L(1, "The Big Picture: Admire and Admonish",
  "'Tip of the hat, wag of the finger': praising the performance while condemning the person's act.",
  [
   ("The puzzle", """
<p>Bill Clinton left office with a 66% approval rating after impeachment over an affair. Roman Polanski won an Oscar decades after fleeing a statutory-rape conviction. Kobe Bryant's jersey was the NBA's best-seller years after a sexual assault accusation. Martha Stewart's company stock tripled within a year of her insider-trading conviction. How do fans keep supporting people who did wrong?</p>
<p>Supporting a transgressor creates tension (cognitive <b>dissonance</b>) between two motives: staying loyal to someone you're attached to, and seeing yourself as a moral person.</p>
"""),
   ("Two ways out", """
<ul>
<li><b>Moral rationalization</b>: reconstrue the act as <i>less immoral</i>. The classic version is Bandura's <b>moral disengagement</b>: redefine the harm, minimize your role, distort the consequences, or blame or dehumanize the victim ("it wasn't that bad," "she provoked it," "the pressure was huge"). It works, but you have to condone the act, which threatens your own moral self-image.</li>
<li><b>Moral decoupling</b> (the paper's new concept): keep the act fully immoral but <i>separate</i> it from judgments of <b>performance</b>: "What he did was wrong, but it doesn't change that he's a brilliant golfer." You can support the performer without excusing anything.</li>
</ul>
"""),
   ("Why it matters", """
<p>Moral psychology says we judge by intuition first and then reason like an "<b>intuitive lawyer</b>," building a case for the conclusion we want (<b>motivated reasoning</b>), but only as far as a neutral observer would find plausible. Rationalization exploits ambiguity about <i>how bad</i> the act was; decoupling exploits ambiguity about <i>where performance ends</i>.</p>
<p>The authors' claim about public debate: it's rarely about whether the act was wrong. It's about whether it's relevant to the job. Clinton's supporters said his private life didn't affect his governing; opponents said character is part of being president.</p>
"""),
  ],
  ["Supporting a transgressor pits loyalty against your moral self-image.",
   "Moral rationalization: make the act seem less wrong (moral disengagement).",
   "Moral decoupling: keep it wrong, but separate it from performance.",
   "Public debates usually fight over relevance, not over immorality."],
  [("Moral decoupling", "Separating judgments of someone's performance from judgments of their morality, so you can admire one and condemn the other.", "concept"),
   ("Moral rationalization", "Reconstruing an immoral act as less immoral to keep supporting the person who did it.", "concept"),
   ("Moral disengagement", "Bandura's set of mechanisms (redefining harm, minimizing responsibility, distorting consequences, blaming victims) that make wrongdoing feel acceptable.", "concept"),
   ("Cognitive dissonance", "Discomfort from holding conflicting beliefs or motives, which people try to reduce.", "concept"),
   ("Motivated reasoning", "Reasoning that searches for support for a conclusion you already want.", "concept"),
   ("Intuitive lawyer", "Haidt's metaphor: moral reasoning often argues for an intuitive verdict rather than seeking truth.", "concept"),
   ("Albert Bandura", "Psychologist known for social learning theory and the theory of moral disengagement.", "person")],
  [("mc", "'What he did was disgusting, but he's still the best player in the league' is an example of:",
    ["Moral rationalization", "Moral decoupling", "Moral disengagement", "Dehumanization"], 1,
    "Condemns the act while protecting the performance judgment."),
   ("mc", "'She was asking for it' is an example of:",
    ["Moral decoupling", "Moral rationalization (blaming the victim)", "Halo effect", "Loyalty"], 1,
    "A moral disengagement mechanism."),
   ("tf", "Moral decoupling requires you to see the act as less immoral.", False,
    "The act stays fully immoral; only its link to performance is cut."),
   ("mc", "According to the authors, public debates about scandals mostly concern:",
    ["Whether the act was immoral", "Whether the act is relevant to performance", "The victim's identity", "Legal penalties"], 1,
    "E.g., Clinton's private life vs. ability to govern."),
  ],
  ("The idol scandal",
   """A K-pop idol you love is revealed to have bullied classmates in school. Fan forums split: some say 'it was years ago and kids are cruel', others say 'his music and talent have nothing to do with this', others demand he leave the group.""",
   [("Classify the three reactions using the paper's concepts.",
     """'It was years ago and kids are cruel' is moral rationalization: minimizing and redefining the harm. 'His music and talent have nothing to do with this' is moral decoupling: separating performance from morality. 'He should leave the group' is moral coupling: integrating morality into how he's judged as a performer."""),
    ("Why might the decoupling camp feel more comfortable defending their position publicly?",
     """Because they don't have to excuse bullying. They can say it was wrong and still support the music, which protects their moral self-image. The rationalizers are publicly condoning the act, which feels worse and invites criticism.""")]),
  ["Think of a public figure you kept supporting after a scandal. Did you rationalize or decouple?",
   "Is there a public figure you refuse to separate from their actions? Why that one?"]),

L(2, "Proving It's a Separate Process (Studies 1–3)",
  "Decoupling raises performance ratings; rationalization lowers immorality ratings. Relevant wrongdoing is harder to decouple.",
  [
   ("Study 1a: two different footprints", """
<p>98 Penn participants read about an Olympic gold-winning hockey player later found to have abused his wife, then rated decoupling statements, rationalization statements (adapted from moral disengagement), performance and immorality.</p>
<p>An <b>exploratory factor analysis</b> found four separate factors. Then two <b>regressions</b>: only <b>decoupling</b> predicted <b>performance</b> ratings (b = 0.39); only <b>rationalization</b> predicted lower <b>immorality</b> ratings (b = −0.63). Different processes, different outcomes.</p>
<p><b>Study 1b</b> pooled 327 participants across studies (including two unreported ones) and ran a <b>confirmatory factor analysis</b>: a two-factor model fit far better than a one-factor model, so the two scales measure distinct things.</p>
"""),
   ("Study 2: priming each strategy", """
<p>121 participants first read and wrote about statements priming decoupling ("it's inappropriate to consider someone's personal actions when assessing job performance"), rationalization ("people shouldn't always be blamed because situational pressures are high"), or humor (control). Then, in an "unrelated" study, they read about a visionary electronics CEO who backed racist and sexist hiring.</p>
<ul>
<li><b>Support</b> (keep buying): higher in both decoupling (75) and rationalization (74) than control (58), on a 0–100 scale.</li>
<li><b>Performance</b>: highest after decoupling (5.82 vs. 5.04 rationalization, 4.64 control).</li>
<li><b>Immorality</b>: lower only after rationalization (5.69 vs. 6.22 decoupling, 6.45 control).</li>
<li>In control and rationalization groups, performance and immorality ratings were negatively correlated (r = −.27); in the decoupling group, they were unrelated (.08). Decoupling literally cuts the link.</li>
</ul>
"""),
   ("Study 3: relevance makes decoupling harder", """
<p>89 participants; a 2 × 2 design: <b>baseball player or governor</b> × <b>steroids or tax evasion</b>. Steroids are relevant to a baseball player's job; tax evasion is relevant to a governor's.</p>
<p>Support dropped when the transgression was <b>relevant</b>: baseball player with steroids 3.19 vs. tax evasion 4.62; governor with tax evasion 3.48 vs. steroids 4.85. <b>Mediation</b> showed the path: relevance → less decoupling → lower performance ratings → less support. Relevance did <b>not</b> affect rationalization.</p>
"""),
  ],
  ["Study 1a: decoupling predicts performance; rationalization predicts (lower) immorality.",
   "Study 1b: two-factor model fits better, so the constructs are distinct.",
   "Study 2: priming either strategy boosts support, via different routes.",
   "Decoupling erases the usual negative link between immorality and performance.",
   "Study 3: job-relevant wrongdoing is harder to decouple, lowering support."],
  [("Exploratory factor analysis (EFA)", "A statistical method that discovers which items group together into underlying factors.", "concept"),
   ("Priming", "Making a concept or mindset more mentally accessible so it influences later judgments.", "concept"),
   ("Transgression relevance", "How closely the wrongdoing relates to the person's domain of performance.", "concept"),
   ("Multiple-step mediation", "Testing a chain of mediators: X → M1 → M2 → Y.", "concept"),
   ("Regression coefficient (b)", "How much the outcome changes for a one-unit change in a predictor, holding others constant.", "concept")],
  [("mc", "In Study 1a, what predicted performance ratings?",
    ["Moral rationalization", "Moral decoupling only", "Both equally", "Neither"], 1,
    "b = 0.39; rationalization was not significant."),
   ("mc", "In Study 2, which prime lowered judgments of immorality?",
    ["Decoupling", "Rationalization", "Humor control", "All three"], 1,
    "5.69 vs. 6.22 and 6.45."),
   ("tf", "Both decoupling and rationalization primes increased intended support for the CEO's company.", True,
    "75 and 74 vs. 58 for control."),
   ("mc", "In Study 3, support was lowest for:",
    ["A governor who took steroids", "A baseball player who took steroids", "A baseball player who evaded taxes", "All equal"], 1,
    "3.19: a relevant transgression is harder to decouple."),
   ("tf", "Transgression relevance changed how much people rationalized.", False,
    "It affected decoupling, not rationalization."),
  ],
  ("The chef and the scandal",
   """A celebrated chef is exposed for (A) cheating on his partner, or (B) knowingly serving expired meat to cut costs.""",
   [("Predict how fans' support differs between A and B, using Study 3's logic.",
     """Support should drop much more in B. Serving expired meat is directly relevant to his performance as a chef, so fans can't easily separate it from his cooking (decoupling is hard). Infidelity is irrelevant to cooking, so fans can decouple: 'bad partner, great food.'"""),
    ("Which reasoning would fans who still support him in B likely have to use, and why?",
     """Moral rationalization, e.g., 'everyone in the industry cuts corners' or 'no one got sick'. Decoupling isn't available because the wrongdoing is part of the performance, so the remaining route is downplaying the wrong.""")]),
  ["Name a scandal where the wrongdoing was directly relevant to the person's job. Did fans stay?",
   "Why might decoupling be easier in sports than in politics?"]),

L(3, "Why Decoupling Feels Better (Studies 4–5)",
  "When free to choose, most people pick decoupling, and it's easier to defend no matter how bad the act was.",
  [
   ("Study 4: free choice", """
<p>62 participants saw the same 2 × 2 scenarios (baseball player/governor × steroids/tax evasion), picked one of five arguments supporting the figure (two decoupling, three rationalization), wrote a persuasive argument for it, and rated how easy it was to justify.</p>
<ul>
<li><b>64.5%</b> chose a decoupling statement.</li>
<li>People chose decoupling less when the wrongdoing was job-relevant.</li>
<li>Decoupling arguments felt much <b>easier to justify</b>: 5.22 vs. 3.66 (on 7). Irrelevant transgressions were also easier to justify (5.35 vs. 3.99).</li>
</ul>
"""),
   ("Study 5: random assignment rules out self-selection", """
<p>Maybe only people comfortable with decoupling chose it. So Study 5 (213 participants) <b>randomly assigned</b> people to argue with decoupling or rationalization statements, about a governor whose wrongdoing was <b>moderate</b> (tax evasion) or <b>severe</b> (bribery for contracts), and <b>irrelevant</b> (7 years before office) or <b>relevant</b> (during his term).</p>
<ul>
<li>Decoupling was again <b>easier to justify</b> (4.57 vs. 3.95), regardless of severity or relevance.</li>
<li>Support was lower for severe (3.41 vs. 3.84) and relevant (3.28 vs. 3.97) transgressions.</li>
<li>Decoupling led to only <b>marginally</b> more support (3.81 vs. 3.45, p = .052).</li>
</ul>
"""),
   ("The logic", """
<p>Rationalization requires you to <b>condone</b> the act, which threatens your moral self-image and invites judgment from others. Decoupling lets you keep your moral standards intact, so it "feels less wrong." That's why it's the more popular public argument.</p>
"""),
  ],
  ["Given a free choice, about two-thirds chose decoupling.",
   "Decoupling arguments were easier to justify (5.22 vs. 3.66; 4.57 vs. 3.95).",
   "The ease advantage held across severity and relevance.",
   "Severe and relevant transgressions reduce support.",
   "Decoupling protects the supporter's moral self-image."],
  [("Self-selection", "When people choose their own condition, so differences may reflect who chose, not the condition itself.", "concept"),
   ("Ease of justification", "How comfortable and defensible a person finds their own argument.", "concept"),
   ("Marginal significance", "A p-value just above .05 (e.g., .052), weaker evidence than a significant result.", "concept"),
   ("Transgression severity", "How serious the wrongdoing is (e.g., bribery vs. tax evasion).", "concept")],
  [("mc", "Why did Study 5 randomly assign reasoning strategies?",
    ["To save time", "To rule out that only comfortable people chose decoupling (self-selection)", "To increase severity", "To test Tiger Woods"], 1,
    "Study 4 let people choose."),
   ("tf", "Decoupling was easier to justify only when the transgression was irrelevant.", False,
    "It was easier regardless of relevance and severity."),
   ("mc", "In Study 4, what share of participants chose a decoupling statement?",
    ["25%", "50%", "64.5%", "90%"], 2,
    "40 of 62."),
   ("mc", "The effect of decoupling vs. rationalization on SUPPORT in Study 5 was:",
    ["Large and significant", "Marginal (p = .052)", "Reversed", "Not measured"], 1,
    "3.81 vs. 3.45."),
  ],
  ("Defending a friend's favorite",
   """Your friend is a huge fan of a director accused of verbally abusing crew members on set, and asks you to help write a public post explaining why she'll still watch his films.""",
   [("Draft two short versions, one decoupling and one rationalizing, and say which the paper predicts will feel easier to defend.",
     """Decoupling: 'The abuse reports are serious and he should face consequences. His films are still remarkable work, and I can watch them while holding him accountable.' Rationalizing: 'Film sets are stressful and directors yell. It's not as bad as people make it sound.' The paper predicts the decoupling version feels easier to justify and less wrong, because it doesn't excuse the abuse."""),
    ("What's the catch in this case for decoupling?",
     """The abuse happened on set, so it's arguably relevant to how he makes the films, which Studies 3–5 suggest makes decoupling harder and support lower. Critics can argue the work is produced through the misconduct.""")]),
  ["When you defend something you like, do you argue 'it's not that bad' or 'that's separate'?",
   "Is decoupling always ethically fine? Where would you draw the line?"]),

L(4, "Out in the Wild: Tiger Woods, and What It Means",
  "In real comments, separating or integrating morality and performance predicted support far better than excuses did.",
  [
   ("Study 6: the field test", """
<p>Before Tiger Woods's 2010 return to golf after his infidelity scandal, the authors pulled 33 articles from the New York Times, CNN, ESPN and HuffPost (5,963 comments), randomly sampled 250, and kept <b>124</b> substantive comments. Three coders blind to the hypotheses rated each for support, opposition, rationalization, <b>separation</b> (decoupling) and <b>integration</b> (coupling).</p>
<ul>
<li>63% showed some rationalization, 59% some separation, 44% some integration.</li>
<li><b>Support</b> was predicted strongly by separation (+) and integration (−); rationalization was only marginal.</li>
<li><b>Opposition</b> was predicted by integration (+) and separation (−); rationalization didn't matter.</li>
</ul>
<p>So real-world arguments for and against Woods were mostly about <b>whether his private life should count</b>, not about how bad the affair was.</p>
"""),
   ("Implications and open questions", """
<ul>
<li>Decoupling is easier where performance is <b>objectively measured</b> (sports, business) and harder where it's <b>subjective</b> (art) or <b>intertwined with morality</b> (politics).</li>
<li>Individuals differ in which moral foundations they weigh.</li>
<li>Decoupling challenges the <b>halo effect</b> (one trait coloring all judgments): people can strategically switch the halo off.</li>
<li>Brands built on virtue (sincere personalities) may be hurt more by a spokesperson's transgression; rebels may even gain ("I am not a role model," Charles Barkley's Nike ad).</li>
<li>Reported support may not equal real behavior; how scandals evolve over time is untested.</li>
</ul>
"""),
   ("Bridge to your Media shelf", """
<p>Fans with strong parasocial relationships (see the meta-analysis) are exactly the "motivated supporters" this paper studies. When idols face scandals, decoupling explains why fandoms can condemn and stream at the same time, and why scandals that touch the performance itself (lip-syncing, plagiarized songs) hit harder than private ones.</p>
"""),
  ],
  ["Field study: 124 Tiger Woods comments, coded blind.",
   "Separation predicted support; integration predicted opposition; rationalization barely mattered.",
   "Decoupling is easier with objective performance (sports) than subjective (art) or moral (politics) domains.",
   "It challenges the halo effect.",
   "Parasocial fans are the motivated supporters most likely to decouple."],
  [("Moral coupling (integration)", "Treating someone's morality as part of how their performance should be judged.", "concept"),
   ("Halo effect", "When a general impression of a person colors judgments of their specific traits.", "concept"),
   ("External validity", "Whether findings hold in real-world settings beyond the lab.", "concept"),
   ("Blind coding", "Coders rate material without knowing the hypotheses, to avoid bias.", "concept")],
  [("mc", "In Study 6, what best predicted expressed SUPPORT for Tiger Woods?",
    ["Rationalization", "Separation of morality and performance", "Article source", "Comment length"], 1,
    "Integration predicted it negatively; rationalization only marginally."),
   ("tf", "Rationalization strongly predicted opposition to Woods.", False,
    "It didn't significantly predict opposition."),
   ("mc", "In which domain do the authors expect decoupling to be HARDEST?",
    ["Sports", "Business", "Politics", "Golf"], 2,
    "Performance there is naturally tied to moral concerns."),
   ("mc", "Decoupling challenges which classic bias?",
    ["Anchoring", "Halo effect", "Sunk cost", "Availability"], 1,
    "People can strategically separate dimensions."),
  ],
  ("Brand crisis room",
   """A sportswear brand's star athlete is caught in a private scandal (an affair), and separately, a rival brand's athlete is caught doping.""",
   [("Advise both brands using the paper.",
     """Affair (irrelevant to performance): consumers can decouple, so the brand can keep the athlete while publicly condemning the behavior, focusing messaging on athletic performance. Doping (relevant): decoupling is hard because the wrongdoing is part of the performance, so support will fall more and the brand should likely distance itself."""),
    ("What would change if the brand's identity were built on family values and integrity?",
     """The affair becomes relevant to the brand's own identity, so coupling is more likely and the damage bigger. Brands with 'sincere' personalities are hurt more by transgressions than 'rebel' brands.""")]),
  ["Find comments under a recent celebrity scandal. Are people arguing about how bad it was, or whether it's relevant?",
   "Which fandom you know is best at decoupling? What does it say?"]),

L(5, "Reading It Critically",
  "A sticky concept with real limits: student samples, hypothetical scenarios, and a stacked comparison.",
  [
   ("What the authors acknowledge", """
<ul>
<li>They aim for <b>proof of concept</b>, not claims that decoupling is always more common or more predictive.</li>
<li>Both processes may operate at once.</li>
<li>Boundary conditions (e.g., extreme severity) weren't explored.</li>
<li>Reported support may not translate into behavior; Study 6 is correlational.</li>
<li>One alternate version of Study 1a (an athlete who cheated) was "inconclusive."</li>
</ul>
"""),
   ("Further problems to notice", """
<ul>
<li><b>A stacked comparison</b>: the rationalization statements are extreme ("It is alright to beat your wife if she belittles you"; "If a man abuses his wife, it's usually her fault"). Almost nobody will feel comfortable endorsing those, while decoupling statements ("judgments of performance should remain separate") sound reasonable. Part of "decoupling is easier to justify" is built into the wording.</li>
<li><b>Samples</b>: Penn students and locals (mean age about 20–22), small samples (62–213).</li>
<li><b>Hypothetical scenarios</b> about unnamed figures, so participants have little real attachment, while the theory is about motivated, attached fans.</li>
<li><b>Demand effects</b> possible in Study 2's priming task (the authors argue against this).</li>
<li><b>Weak measures</b>: the immorality index had α = .56 in Study 3.</li>
<li><b>Study 6 overlap</b>: coders rated both "support" and "separation" from the same short comments, so the two ratings can't be fully independent.</li>
<li><b>Age</b>: published in 2013, before today's "cancel culture" debates; newer research has explored decoupling much further.</li>
</ul>
"""),
   ("Bottom line", """
<p>The core distinction is useful and has held up in later research: people defend admired figures by arguing relevance more often than by excusing wrongs. Be skeptical of the size of the "easier to justify" advantage, given how the comparison was built.</p>
"""),
  ],
  ["Proof-of-concept aims; behavior and boundary conditions untested.",
   "Extreme rationalization items stack the 'easier to justify' comparison.",
   "Small student samples and hypothetical, low-attachment scenarios.",
   "Some weak measures (α = .56) and overlapping field-study codes.",
   "The core distinction is still valuable."],
  [("Demand effects", "When participants guess the study's purpose and behave the way they think the researchers want.", "concept"),
   ("Proof of concept", "Showing that a phenomenon exists and is distinct, without claiming how common or strong it is.", "concept"),
   ("Item wording bias", "When the phrasing of survey items, rather than the construct, drives the responses.", "concept")],
  [("mc", "Why might the comparison between decoupling and rationalization be unfair?",
    ["Decoupling items were longer", "Rationalization items were extreme statements few would endorse", "Different samples were used", "Rationalization was never measured"], 1,
    "E.g., 'It is alright to beat your wife if she belittles you.'"),
   ("tf", "The lab studies used real public figures that participants were attached to.", False,
    "They used hypothetical, unnamed figures."),
   ("mc", "What reliability did the immorality index reach in Study 3?",
    [".93", ".84", ".72", ".56"], 3,
    "Low; the authors also analyzed items separately."),
   ("tf", "The authors claim moral decoupling is always more prevalent than rationalization.", False,
    "They explicitly say they don't."),
  ],
  ("Make the test fairer",
   """You're redesigning Study 5 to fairly compare decoupling and rationalization.""",
   [("How would you rewrite the rationalization statements?",
     """Make them as mild and socially acceptable as the decoupling ones, e.g., 'Given the circumstances he faced, his actions are more understandable than they first seem' or 'The harm caused was smaller than the headlines suggest', and pretest both sets so they're equally agreeable before comparing ease of justification."""),
    ("How would you increase realism and motivation?",
     """Use real public figures participants already admire (measured beforehand), recruit actual fans (e.g., of a sports team or idol), and measure real behavior afterward, such as streaming, buying, or signing a petition, not just stated support.""")]),
  ["Write one rationalization and one decoupling sentence of equal 'niceness' about the same scandal.",
   "Has 'separate the art from the artist' ever felt like a convenient excuse to you? When?"]),
]

from _dsl import L

GLANCE = {
    "citation": "Ma, Z., Song, L., Zhou, J., Chong, W., & Xiong, W. (2022). How do comeback Korean pop performers acquire audience empathetic attachment and sustained loyalty? Parasocial interactions through live stream shows. Frontiers in Psychology, 13, 865698. https://doi.org/10.3389/fpsyg.2022.865698",
    "question": "Former K-pop idols who return without agency backing ('comeback performers') must win fans themselves through live streams. What makes viewers attached, loyal and willing to pay?",
    "answer": "Seeming still talented and appealing ('sustained attractiveness') mattered most, followed by feeling close to the performer during streams ('parasocial interaction'). Both raised attachment and loyalty, which in turn predicted purchase intention. Nostalgia, surprisingly, did nothing.",
    "method": "A survey of 288 K-pop fans (176 Chinese, 112 Korean; mostly 20–24-year-old women in dance clubs), analyzed with structural equation modeling (SEM) to test 8 hypothesized paths.",
    "numbers": [
        ["288", "usable surveys (700 sent, 302 returned)"],
        ["0.41", "strongest path: attractiveness → loyalty (standardized β)"],
        ["0.24 / 0.19", "parasocial interaction → attachment / loyalty"],
        ["0.07 / 0.10", "nostalgia → attachment / loyalty: not significant"],
        ["6 of 8", "hypotheses supported"],
    ],
    "verdict": "An interesting, socially relevant question (what happens to idols after the '7-year curse'), answered with a single cross-sectional survey of pre-screened supporters. Treat the paths as plausible associations, not proof, and note its 'parasocial interaction' items actually describe a relationship.",
}

LECTURES = [

L(1, "The Big Picture: Life After the Agency",
  "Most idols are 'obsolete' by 30. Some come back alone, on live streams. Can they keep fans paying?",
  [
   ("The problem", """
<p>K-pop is ruthlessly competitive: roughly 0.2% of musicians succeed. Agencies run an "<b>idol farm system</b>" (recruit, train, debut, promote), and contracts often end around the "<b>7-year curse</b>." Many former members, often around age 30, then work solo without agency money or marketing; some live precariously, and there have been suicides.</p>
<p>The paper studies <b>comeback K-pop performers</b>: idols who left their groups (marriage, scandal, military service, contract end) and later returned, often by themselves on live stream platforms like YouTube or V Live. Examples: Sunye (Wonder Girls; left 2012, back 2018) and Shoo (S.E.S.; married 2010, back 2017).</p>
"""),
   ("The research question", """
<p><b>How do comeback performers keep audience attachment and loyalty through live stream shows, and does that lead people to pay?</b> The authors frame it partly as a social issue: if fans support returning idols, consumers can improve performers' wellbeing. They also link it to the <b>gig economy</b>: freelancers co-creating value with audiences on digital platforms.</p>
"""),
   ("Three theories in play", """
<ul>
<li><b>Attachment theory</b> (Bowlby): we form enduring emotional bonds with people who supported us in hard times. Idols comforted fans through lyrics and events in their heyday, so fans may feel bonded and want to support them now.</li>
<li><b>Loyalty theory</b> (Oliver): loyalty is a deeply held commitment to rebuy despite competing offers.</li>
<li><b>Parasocial interaction theory</b>: the feeling of a relationship or interaction with a media figure. The authors argue live streams make it more <b>two-way</b> (chat, responses), unlike classic one-sided TV.</li>
</ul>
"""),
  ],
  ["Comeback performers return without agency support, often via live streams.",
   "The '7-year curse' and post-idol precarity frame the social stakes.",
   "Theories: attachment (Bowlby), loyalty (Oliver), parasocial interaction.",
   "Key claim: live streaming makes parasocial contact more two-way."],
  [("Comeback K-pop performer", "A former idol who left their group and agency and later returned to performing, often independently via live streams.", "concept"),
   ("Idol farm system", "The agency model of recruiting, training, debuting and promoting idols.", "concept"),
   ("7-year curse", "The pattern of K-pop group contracts, and often groups, ending around seven years.", "concept"),
   ("Attachment theory", "Bowlby's theory that people form enduring emotional bonds, especially with those who supported them in need.", "concept"),
   ("Loyalty (Oliver)", "A deeply held commitment to rebuy or keep supporting a brand or person despite alternatives.", "concept"),
   ("Gig economy", "Work done by independent freelancers, often through digital platforms.", "concept"),
   ("Value co-creation", "When producers and consumers create value together, e.g., performers and fans interacting on a stream.", "concept")],
  [("mc", "Who are 'comeback K-pop performers' in this paper?",
    ["New trainees", "Former idols who left their group/agency and returned, often independently", "Western pop stars covering K-pop", "Agency managers"], 1,
    "E.g., Sunye and Shoo."),
   ("mc", "Attachment theory (Bowlby) suggests fans may bond with idols because:",
    ["Idols are attractive", "Idols supported them emotionally in the past", "Streams are cheap", "Agencies require it"], 1,
    "Bonds form with those who helped in times of need."),
   ("tf", "The authors argue live streaming makes parasocial contact more two-way than classic TV.", True,
    "Chat and real-time responses allow some reciprocity."),
   ("mc", "Which economy do the authors link comeback performers to?",
    ["Sharing economy", "Gig economy", "Planned economy", "Attention economy"], 1,
    "Freelancers co-creating value on platforms."),
  ],
  ("A returning idol's plan",
   """A former girl-group member, 31, wants to relaunch through weekly paid live streams. She has no agency, a small budget, and an old fan base that hasn't heard from her in five years.""",
   [("Using the three theories, explain why her old fans might pay to support her.",
     """Attachment: fans who leaned on her music during hard times may feel an enduring bond and want to give back now. Loyalty: some fans have a deep commitment to her that survived the break. Parasocial interaction: live streams let her talk to fans directly, rebuilding the felt closeness that agencies once staged through fan meetings."""),
    ("What might make this harder than it looks?",
     """Her old fans are older now and may have moved on; competition from current idols is intense; without agency marketing she must create content and reach on her own; and attachment to who she was doesn't guarantee interest in who she is now.""")]),
  ["Which artist from your teens would you still pay to see today? Why, exactly?",
   "Does supporting a struggling former star feel like consumption or care to you?"]),

L(2, "The Model: Five Ingredients and Purchase Intention",
  "Attractiveness, nostalgia and parasocial interaction feed attachment and loyalty, which feed buying.",
  [
   ("The variables", """
<ul>
<li><b>Sustained attractiveness (SA)</b>: still talented, enjoyable streaming style, interesting personality, appealing appearance.</li>
<li><b>Nostalgic experience (NE)</b>: the stream takes you back in time; you fantasize about the past.</li>
<li><b>Parasocial interaction (PSI)</b>: feeling like friends, a sense of "we-ness," the performer cares about your responses, "like an old friend."</li>
<li><b>Empathetic attachment (EA)</b>: the performer is dear to you, has special meaning, you feel empathy for their situation, their life has moved you.</li>
<li><b>Sustained loyalty (SL)</b>: you support them and will keep paying for their shows.</li>
<li><b>Purchase intention (PI)</b>: you will likely pay for their streaming products.</li>
</ul>
"""),
   ("The eight hypotheses", """
<p>H1: EA → PI. H2: SL → PI. H3/H4: SA → EA / SL. H5/H6: NE → EA / SL. H7/H8: PSI → EA / SL.</p>
<p>In words: what you perceive in the stream (attractiveness, nostalgia, closeness) shapes your attitudes (attachment, loyalty), which shape your intention to pay.</p>
"""),
   ("Method: a survey and SEM", """
<p>The authors approached members of <b>K-pop dance schools and clubs</b> (5 in China, 3 in Korea). Respondents had to confirm they were loyal fans of one of 100 disbanded groups <b>and</b> that they would support those performers coming back; anyone answering "no" was screened out. 700 invited, 302 returned, <b>288 usable</b>. Sample: 61% Chinese, 74% female, 87.5% aged 20 to 24, 74% students. All items on 1 to 5 agreement scales.</p>
<p><b>Structural equation modeling (SEM)</b> tests a whole network of paths at once while accounting for measurement error. First a <b>confirmatory factor analysis (CFA)</b> checks that items load on their intended constructs; then the structural paths are estimated.</p>
"""),
  ],
  ["Perceptions (SA, NE, PSI) → attitudes (EA, SL) → purchase intention (PI).",
   "Eight hypothesized paths.",
   "288 pre-screened fans from Chinese and Korean dance clubs.",
   "SEM with a CFA measurement check first."],
  [("Sustained attractiveness", "A comeback performer still seeming talented, enjoyable, interesting and appealing.", "concept"),
   ("Nostalgic experience", "A longing for a cherished past, triggered here by a performer's stream.", "concept"),
   ("Empathetic attachment", "An emotional bond to a performer that includes empathy for their current situation.", "concept"),
   ("Purchase intention", "A stated likelihood of buying, which is not the same as actual buying.", "concept"),
   ("Structural equation modeling (SEM)", "A technique that tests a network of relationships among latent constructs at once.", "concept"),
   ("Confirmatory factor analysis (CFA)", "A test of whether survey items group onto the constructs they're supposed to measure.", "concept"),
   ("Latent construct", "An unobservable concept (like loyalty) inferred from several survey items.", "concept")],
  [("mc", "In the model, which variables directly predict purchase intention?",
    ["Attractiveness and nostalgia", "Empathetic attachment and sustained loyalty", "Only parasocial interaction", "Age and gender"], 1,
    "H1 and H2."),
   ("mc", "Who could take the survey?",
    ["Any adult", "Dance-club fans who were loyal to a disbanded group AND would support comebacks", "Only Korean students", "Idols themselves"], 1,
    "Others were screened out."),
   ("tf", "SEM can test several hypothesized paths simultaneously.", True,
    "That's its main advantage."),
   ("mc", "What does a CFA check?",
    ["Causal direction", "That items measure their intended constructs", "Sample representativeness", "Purchase behavior"], 1,
    "The measurement model comes before the structural model."),
  ],
  ("Draw your own model",
   """You want to explain why people keep paying for a podcaster's Patreon.""",
   [("Propose three perceptions, one attitude, and the outcome, in the same structure as this paper.",
     """Perceptions: content quality, felt closeness to the host (parasocial), community belonging. Attitude: loyalty or commitment to the podcast. Outcome: intention to keep the subscription (better: actual renewal from Patreon data). Paths: each perception → loyalty → renewal."""),
    ("What design choice would make your study stronger than this one?",
     """Measure actual behavior (renewals, cancellations) over time, not just intention, and don't screen to only people who already say they'd pay, which inflates the relationships.""")]),
  ["Which of the six variables do you think drives your own spending on creators?",
   "Why might 'intention to pay' overstate actual paying?"]),

L(3, "Results: Attractiveness Wins, Nostalgia Fails",
  "Six of eight paths held. Being still good and appealing mattered more than closeness; nostalgia mattered not at all.",
  [
   ("Measurement quality", """
<p>All constructs were reliable (Cronbach's alpha > .87) with strong item loadings (> .75). <b>Convergent validity</b> held (average variance extracted, AVE, > .50; composite reliability > .87). <b>Discriminant validity</b> was checked with the <b>Fornell-Larcker</b> criterion (each construct shares more variance with its own items than with other constructs) and by showing a six-factor model fits better than models merging constructs. Model fit was good (CFI 0.98, RMSEA 0.033).</p>
<p>A <b>Harman's single-factor test</b> for <b>common method bias</b> (inflated correlations because everything came from one questionnaire) found the first factor explained 38% of variance, below the usual 50% red flag.</p>
"""),
   ("The paths (standardized β)", """
<ul>
<li>Attractiveness → loyalty <b>0.41</b>; attractiveness → attachment <b>0.26</b></li>
<li>Parasocial interaction → attachment <b>0.24</b>; → loyalty <b>0.19</b></li>
<li>Loyalty → purchase intention <b>0.34</b>; attachment → purchase intention <b>0.27</b></li>
<li>Nostalgia → attachment 0.07, → loyalty 0.10: <b>not significant</b> (H5, H6 rejected)</li>
</ul>
<p>Controls (age, gender, occupation, spending) had no effect.</p>
"""),
   ("How the authors read it", """
<p>Comebacks are not sold on memory alone. Performers must still look and perform well today (attractiveness), and create closeness in real time (parasocial interaction). Nostalgia may fail because K-pop is hedonic and live streams are transient, demanding fresh content, or because low-budget streams can't deliver a strong nostalgic experience.</p>
<p>Advice: agencies should prepare trainees for post-group careers (e.g., live-stream commerce); performers should keep up skills and appearance and build two-way interaction; platforms could train retired idols and connect them with brands.</p>
"""),
  ],
  ["Measures were reliable and distinct; model fit was good.",
   "Strongest: attractiveness → loyalty (0.41).",
   "Parasocial interaction mattered, but less than attractiveness.",
   "Nostalgia had no significant effect.",
   "Loyalty and attachment both predicted purchase intention."],
  [("Standardized beta (β)", "A path coefficient on a common scale; larger means a stronger relationship within the model.", "concept"),
   ("Average variance extracted (AVE)", "How much of the items' variance a construct captures; > .50 indicates convergent validity.", "concept"),
   ("Fornell-Larcker criterion", "A discriminant validity check: a construct should share more variance with its items than with other constructs.", "concept"),
   ("Model fit (CFI, RMSEA)", "Indices of how well the hypothesized model reproduces the data (CFI > .90, RMSEA < .08 are common thresholds).", "concept"),
   ("Common method bias", "Inflated relationships because all variables were measured the same way, at the same time, from the same people.", "concept"),
   ("Harman's single-factor test", "A rough check for common method bias: does one factor explain most of the variance?", "concept")],
  [("mc", "Which path was strongest?",
    ["Nostalgia → loyalty", "Attractiveness → loyalty", "PSI → attachment", "Attachment → purchase intention"], 1,
    "β = 0.41."),
   ("tf", "Nostalgic experience significantly increased attachment and loyalty.", False,
    "Both nostalgia paths were non-significant."),
   ("mc", "Harman's single-factor test is used to check for:",
    ["Sample size", "Common method bias", "Causality", "Nostalgia"], 1,
    "First factor 38% (< 50%) was taken as acceptable."),
   ("mc", "Which explanation do the authors give for the nostalgia null result?",
    ["Fans were too old", "Live streams are transient and K-pop is hedonic, needing fresh content", "The scale was in English", "Nostalgia was not measured"], 1,
    "Or low-budget streams failing to evoke nostalgia."),
   ("tf", "Parasocial interaction had a weaker effect than sustained attractiveness on both attachment and loyalty.", True,
    "0.24/0.19 vs. 0.26/0.41."),
  ],
  ("Coaching the comeback",
   """The 31-year-old former idol from Part 1 asks you how to spend her limited time each week.""",
   [("Based on the results, where should she invest effort?",
     """First, in staying good and appealing now: rehearse, improve stream production and personality-driven formats (attractiveness had the largest effects). Second, in genuine two-way interaction: answer chat, remember regulars, involve viewers (PSI). Don't build the show around 'remember 2012' throwback nights alone, since nostalgia showed no effect."""),
    ("What would you warn her about in taking these numbers at face value?",
     """The survey only included fans who already said they'd support comebacks, the data are cross-sectional (no proof of cause), and it measured intentions, not payments. The strategy is plausible, but she should test it with her own stream data.""")]),
  ["Why might 'still good now' beat 'remember the good old days' for a returning artist?",
   "Think of a reunion tour that flopped or soared. Which ingredient made the difference?"]),

L(4, "Reading It Critically",
  "Good measurement statistics can't fix who was asked and what was asked.",
  [
   ("The authors' limitations", """
<ul>
<li>Sample from dance schools and clubs in China and Korea limits generalizability.</li>
<li>Chinese and Korean cultures are similar; Western fans may differ.</li>
<li>Other theories (e.g., social identity) weren't tested.</li>
</ul>
"""),
   ("Bigger issues a critical reader should raise", """
<ul>
<li><b>Selection on the outcome</b>: respondents were screened to people who said they'd support comebacks. That pre-selects for high loyalty and purchase intention, which can distort relationships (range restriction and a biased sample).</li>
<li><b>Which performer?</b> It's unclear whether respondents rated a specific comeback performer they'd watched or an imagined one. Rating "the comeback performer's live stream show" without a defined stream makes answers partly hypothetical.</li>
<li><b>Cross-sectional, self-report</b>: all variables measured once, from the same people. Paths show associations; the causal arrows come from theory, not the data. Harman's test is a weak safeguard.</li>
<li><b>"PSI" that's really PSR</b>: items like "the streamer and I are friends" and "like an old friend" describe a <b>relationship</b>. The paper even cites Dibble et al. (2016), whose whole point is that such items aren't in-the-moment interaction. Only "cares about my responses during the stream" is close to EPSI.</li>
<li><b>Overlapping constructs</b>: "The performer is very dear to me" (attachment) and "I support this performer" (loyalty) sit close to each other and to purchase intention, so strong correlations are partly built in.</li>
<li><b>Sloppy details</b>: purchase intention is described as five items but three are listed, and control variables are justified as "predictors of employee performance," a likely copy-paste from another study.</li>
</ul>
"""),
   ("Bottom line", """
<p>A worthwhile topic and a reasonable model. The most useful, robust-looking finding is the contrast: being good and appealing now beats nostalgia. But treat the whole thing as a hypothesis-generating survey of committed fans, not evidence of what makes the general public pay.</p>
"""),
  ],
  ["Pre-screening for supporters biases the sample toward the outcome.",
   "It's unclear which (real or imagined) performer was rated.",
   "Cross-sectional self-report → associations, not causes.",
   "'PSI' items are relationship items, contradicting the Dibble et al. paper it cites.",
   "Reporting slips (item counts, copy-pasted justifications) lower confidence."],
  [("Selection bias", "When the way participants are chosen makes the sample systematically different from the population of interest.", "concept"),
   ("Range restriction", "When a sample covers only part of a variable's range (e.g., only loyal fans), which distorts correlations.", "concept"),
   ("Cross-sectional design", "Measuring all variables at one point in time, which can't establish causal order.", "concept")],
  [("mc", "Why is screening out people who wouldn't support comebacks a problem?",
    ["It shrinks the sample", "It pre-selects people high on the outcome, biasing results", "It violates ethics", "It makes SEM impossible"], 1,
    "Selection on the outcome."),
   ("tf", "This paper's 'parasocial interaction' items match the EPSI-Scale's in-the-moment awareness items.", False,
    "They're mostly friendship/relationship items ('like an old friend')."),
   ("mc", "Cross-sectional survey data can show:",
    ["Causation", "Associations", "Actual purchases", "Long-term change"], 1,
    "The arrows' direction comes from theory."),
   ("tf", "A good CFI and high alpha guarantee the sample is representative.", False,
    "Fit and reliability say nothing about who was sampled."),
  ],
  ("Fix the study",
   """You get funding to redo this study properly.""",
   [("Describe a better design in four or five sentences.",
     """Partner with a streaming platform and pick several real comeback performers. Survey a broad set of viewers (not pre-screened supporters) right after watching specific streams, measuring EPSI-type in-the-moment interaction separately from relationship items. Link answers to actual behavior over three months: subscriptions, tips, renewals. Optionally run an experiment varying direct address or throwback content within streams to test nostalgia and PSI causally."""),
    ("Which single finding would you most want to confirm, and why?",
     """That current attractiveness beats nostalgia, because it has the clearest practical implication for performers' limited time and it ran against prior nostalgia research, so it may be a fluke of this sample or of weak low-budget streams.""")]),
  ["Name a survey you've seen that only asked people who already liked the product. What could it never tell you?",
   "Rewrite one 'PSI' item from this paper so it truly measures in-the-moment interaction."]),
]

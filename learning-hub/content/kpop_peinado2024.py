from _dsl import L

GLANCE = {
    "citation": "Peinado, O., & Shim, M. (2024). The intersection of “real” and “reel”: An investigation of K-pop idol dual self-presentation, paid advertisements, and fan engagement. Computers in Human Behavior, 161, 108414. https://doi.org/10.1016/j.chb.2024.108414",
    "question": "When K-pop idols post on their personal Instagram, does showing their 'real life' instead of their work, or adding paid ads, change how fans see them and how much they engage?",
    "answer": "Ads are the clear villain: posts with paid ads made idols seem less authentic, less professional and less 'close', and that drop in closeness (parasocial relationship) lowered willingness to like, comment and share. Personal posts got far more real likes, but in the experiment personal vs. professional made little difference.",
    "method": "Two studies. Study 1: content analysis of 260 Instagram posts (10 each from 26 top K-pop idols) linked to their real likes and comments. Study 2: a 2 × 2 online experiment with 240 Korean Instagram users (personal vs. professional post, with vs. without an ad).",
    "numbers": [
        ["56%", "of idols' posts were personal (44% professional)"],
        ["25%", "of posts contained paid ads, mostly on professional posts (34% vs. 18.5%)"],
        ["≈2×", "the likes and comments for personal vs. professional posts (Study 1)"],
        ["3.68 vs 2.94", "willingness to 'like' without vs. with an ad (7-point scale)"],
        ["1 of 7", "hypotheses/mediation paths supported (H3b: ads → less PSR → less engagement)"],
    ],
    "verdict": "A useful two-method study with a clear practical message (ads cost closeness), but the experiment was weak (one post, non-fans) and the reporting has some statistical inconsistencies worth noticing. Read the engagement differences in Study 1 as associations, not causes.",
}

LECTURES = [

L(1, "The Big Picture: 'Real' vs. 'Reel'",
  "Idols run personal Instagram accounts that mix work posts, everyday-life posts and ads. Which mix keeps fans close?",
  [
   ("Why K-pop, why Instagram", """
<p>K-pop idols are trained and managed by Korean labels, yet many now also run <b>personal</b> Instagram accounts next to the agency's official ones. That's where the "real person behind the idol" is supposed to show. Instagram suits this: it's visual, it has stories and reels for "behind the scenes" moments, and it's also a <b>commercial</b> platform where brands pay celebrities to feature products.</p>
<p>The tension the paper studies: <b>authenticity</b> is central to K-pop's appeal, but every post also builds a brand, and some posts are literally paid for.</p>
"""),
   ("Goffman: front stage and backstage", """
<p>Sociologist <b>Erving Goffman</b> (1956) described <b>self-presentation</b> as managing two selves: the <b>front stage</b> (the curated self shown to an audience, adapted to the situation) and the <b>backstage</b> (the self when no one is watching). Celebrities constantly negotiate that line online.</p>
<p>The authors split idols' posts into two types of <b>dual self-presentation</b>:</p>
<ul>
<li><b>Professional</b>: career content such as releases, concerts, acting roles, photo shoots. It signals skill and success.</li>
<li><b>Personal</b>: hobbies, friends, travel, home life, acting like an "ordinary Instagram user." It signals the "real" person and builds intimacy.</li>
</ul>
<p>Note: even "personal" posts are still front stage. They're a curated "public private self."</p>
"""),
   ("What the authors expected", """
<p>Three <b>perceptions</b> sit between a post and fan engagement (likes, comments, shares), acting as <b>mediators</b> (the mechanism through which one thing affects another):</p>
<ul>
<li><b>Perceived authenticity</b>: the idol seems to act according to their true self. Expected to rise with personal posts and drop with ads (H1a, H1b).</li>
<li><b>Perceived professionalism</b>: expert, skilled, qualified. Expected to rise with professional posts (H2); the effect of ads was left open (RQ6).</li>
<li><b>Perceived parasocial relationship</b>: the one-sided sense of knowing and feeling close to the idol. Expected to rise with personal posts and drop with ads (H3a, H3b).</li>
</ul>
"""),
  ],
  ["Idols blend professional and personal self-presentation on personal accounts.",
   "Goffman: front stage (curated) vs. backstage (private); even 'personal' posts are front stage.",
   "Three proposed mediators: authenticity, professionalism, parasocial relationship.",
   "Paid ads are the commercial wildcard that may undercut authenticity."],
  [("Self-presentation", "Goffman's idea that people manage the impression they give others, choosing what to reveal or hide.", "concept"),
   ("Front stage / backstage", "Goffman's metaphor: the curated public self vs. the private self out of view.", "concept"),
   ("Dual self-presentation", "Mixing professional (career) and personal (everyday life) content within one public persona.", "concept"),
   ("Perceived authenticity", "The impression that a celebrity behaves according to their true self.", "concept"),
   ("Perceived professionalism", "The impression that a celebrity is skilled, expert and qualified in their field.", "concept"),
   ("Mediator", "A variable that explains how or why one variable affects another (X → M → Y).", "concept"),
   ("Erving Goffman", "Sociologist whose 'Presentation of Self in Everyday Life' introduced front stage and backstage.", "person")],
  [("mc", "In Goffman's terms, an idol's 'personal' Instagram post about their weekend is:",
    ["Backstage", "Still front stage, just a curated 'private' self", "Not self-presentation", "A paid advertisement"], 1,
    "Anything posted for an audience is curated, even if it shows private life."),
   ("mc", "Which was NOT one of the paper's proposed mediators?",
    ["Perceived authenticity", "Perceived professionalism", "Perceived parasocial relationship", "Perceived attractiveness"], 3,
    "The three were authenticity, professionalism and PSR."),
   ("tf", "The authors expected personal posts to increase perceived professionalism more than professional posts.", False,
    "H2 predicted professional posts increase professionalism."),
   ("mc", "A mediator explains:",
    ["Which group someone belongs to", "How or why X affects Y", "The sample size", "Measurement error"], 1,
    "X → mediator → Y."),
   ("tf", "The paper studies idols' personal accounts, not only agency-run official accounts.", True,
    "That's where dual self-presentation happens."),
  ],
  ("Your favorite artist's feed",
   """A singer you follow posts this week: a rehearsal clip, a photo with her dog, a selfie tagged with a skincare brand, and a concert announcement.""",
   [("Classify each post using the paper's categories and say which mediator each is likely to boost or hurt.",
     """Rehearsal clip and concert announcement: professional, likely to boost perceived professionalism. Dog photo: personal, likely to boost perceived authenticity and parasocial closeness. Tagged skincare selfie: personal presentation plus a paid ad, which the paper suggests lowers authenticity, professionalism and PSR, even though the selfie itself looks personal."""),
    ("Why does Goffman's framework make 'authenticity' on social media a slippery idea?",
     """Because every post is front stage: chosen, framed and timed for an audience. 'Authentic' really means 'perceived as consistent with the true self', not 'unperformed'. Personal posts perform intimacy; they don't remove the performance.""")]),
  ["Which celebrity's 'personal' posts feel the most authentic to you, and what exactly creates that feeling?",
   "Do you present a professional and a personal self online? Where's your front stage/backstage line?"]),

L(2, "Study 1: What Idols Actually Post",
  "260 real posts, coded by hand, matched to millions of real likes.",
  [
   ("Method: a content analysis", """
<p>A <b>content analysis</b> systematically codes media content into categories and counts them. Sample: the 26 highest-ranked K-pop artists on Spotify's 2022 global list who had active, personal, public Instagram accounts (for groups, the member with most followers). They took each idol's <b>10 most recent posts</b> on August 13, 2023: <b>260 posts</b>, 11 male and 15 female idols. Only the first image of a carousel counted.</p>
<p>Each post was coded for self-presentation type (professional vs. personal) and paid ad presence (brand event, brand tag or mention, sponsored product). Two coders agreed very well: <b>Krippendorff's alpha above .91</b> (a standard measure of agreement between coders; 1 = perfect).</p>
"""),
   ("Results", """
<ul>
<li><b>RQ1</b>: 56% personal, 44% professional. Per idol, 1 to 9 of 10 posts were personal.</li>
<li><b>RQ2</b>: 25% contained paid ads (brand tag 12%, sponsored product 9%, brand event 4%). Ads appeared more often on professional posts (<b>34%</b>) than personal ones (<b>18.5%</b>), a significant difference (χ² = 6.73).</li>
<li><b>RQ3</b>: Personal posts got about <b>twice as many likes</b> (≈1.79M vs. 0.93M) and comments. This held even as a share of followers (13.8% vs. 9.0% liked).</li>
<li><b>RQ4</b>: Posts without ads got more likes and nearly twice the comments. But as a share of followers, the like difference was <b>not significant</b> (12.0% vs. 10.7%); only comments differed.</li>
</ul>
<p>Scale check: posts averaged 1.4 million likes from accounts averaging 14.5 million followers.</p>
"""),
   ("What it can and can't tell us", """
<p>Study 1 is <b>descriptive</b> and <b>correlational</b>: it shows which posts got more engagement, not why. Personal posts might get more likes because of their content, their timing, or because certain idols post more personal content and also have more engaged fans. That's why the authors added an experiment.</p>
"""),
  ],
  ["Content analysis of 260 recent posts from 26 top idols; coder agreement > .91.",
   "56% personal; 25% had ads, more often on professional posts.",
   "Personal posts ≈ 2× likes and comments, even relative to followers.",
   "No-ad posts got more comments; the like difference vanished relative to followers.",
   "Descriptive data: associations, not causes."],
  [("Content analysis", "A method that systematically codes and counts features of media content.", "concept"),
   ("Coding scheme", "The rules that define how each unit of content is classified.", "concept"),
   ("Krippendorff's alpha", "A measure of how consistently different coders classify the same content (1 = perfect agreement).", "concept"),
   ("Engagement metrics", "Countable reactions such as likes, comments and shares.", "concept"),
   ("Correlational data", "Data that show variables move together but can't establish cause and effect.", "concept")],
  [("mc", "How were the 26 idols selected?",
    ["Random sampling", "Top of Spotify's 2022 global K-pop artist list, with active personal Instagram accounts", "Most followers on TikTok", "Agency recommendations"], 1,
    "Replaced by the next-ranked artist if they lacked a suitable account."),
   ("mc", "Paid ads appeared more often on:",
    ["Personal posts", "Professional posts", "Equally on both", "Neither"], 1,
    "34% of professional vs. 18.5% of personal posts."),
   ("tf", "Personal posts received about twice as many likes as professional posts.", True,
    "≈1.79M vs. ≈0.93M on average."),
   ("tf", "Study 1 proves personal posts cause more engagement.", False,
    "It's descriptive and correlational."),
   ("mc", "What does Krippendorff's alpha > .91 tell you?",
    ["The effect is large", "The two coders classified posts very consistently", "The sample is representative", "Ads work"], 1,
    "It's an intercoder reliability measure."),
  ],
  ("Reading the likes",
   """A brand manager reads Study 1 and says: "Personal posts get double the likes, so we'll only pay idols to post personal-style selfies with our product.""",
   [("What's the flaw in this reasoning, based on Study 1's design?",
     """Study 1 is correlational: personal posts got more likes, but that doesn't prove the personal format caused it. Also, personal posts in the data mostly had no ad (only 18.5% did), so 'personal' and 'ad-free' are tangled together. A personal-style selfie with a product is a different thing from the ad-free personal posts that got the likes."""),
    ("What does the data suggest the brand should worry about?",
     """That ads themselves are linked to fewer comments (and, in Study 2, lower closeness and liking intentions). Disguising an ad as a personal post may not escape that, since disclosure tags are still visible and Study 2 found the ad, not the format, drove perceptions.""")]),
  ["Look at the last 10 posts of a celebrity you follow. What's their personal/professional/ad mix?",
   "Why might normalizing likes by follower count change a conclusion? Explain with one example."]),

L(3, "Study 2: The Experiment",
  "A 2 × 2 test with 240 people: ads, not personal vs. professional, moved perceptions.",
  [
   ("Design", """
<p>A <b>2 × 2 between-subjects experiment</b>: each participant saw <b>one</b> post, either professional or personal, either with or without a paid ad. Stimuli were real posts from one male and one female idol from Study 1. Each idol was shown alone, and the advertised brand was identical across professional and personal versions, to avoid <b>confounds</b> (other differences that could explain results).</p>
<p>Participants: <b>240 Korean</b> Instagram users in their 20s to 40s who follow at least one celebrity (balanced by gender and age; mean age about 35). Only 7.5% followed the specific idol shown.</p>
<p>A <b>manipulation check</b> (asking participants what they saw) confirmed people noticed professional vs. personal content and the ad.</p>
"""),
   ("Measures", """
<ul>
<li><b>Engagement intentions</b>: single items for willingness to like, comment, share (1 to 7).</li>
<li><b>Authenticity</b>: sincere, honest, reliable, trustworthy, genuine, authentic.</li>
<li><b>Professionalism</b>: expert, experienced, knowledgeable, qualified, skilled, professional.</li>
<li><b>Parasocial relationship</b>: six items such as "makes me feel comfortable as if I am with friends," "I would like to meet [them] in person," "a natural, down-to-earth person."</li>
</ul>
<p>Analysis: <b>ANCOVA</b> (comparing group means while statistically controlling for covariates, here prior interest in the idol and following them), then <b>mediation</b> with Hayes's PROCESS macro and 10,000 bootstrap samples.</p>
"""),
   ("Results", """
<ul>
<li><b>Prior interest in the idol</b> was the strongest predictor of everything.</li>
<li><b>Ads</b> lowered: liking intention (3.68 → 2.94), authenticity (4.61 → 3.96), professionalism (4.83 → 4.31) and parasocial relationship (3.23 → 2.80). Comment and share intentions didn't directly change.</li>
<li><b>Professional vs. personal</b> only changed perceived professionalism (4.77 vs. 4.37). No effect on authenticity, PSR or engagement.</li>
<li>No <b>interaction</b> between the two factors.</li>
<li><b>Mediation</b>: the only significant indirect paths went <b>ad → lower PSR → lower intention</b> to like, comment and share. Authenticity and professionalism didn't carry the effect once all three mediators were tested together.</li>
</ul>
<p>Verdict on hypotheses: only <b>H3b</b> was supported.</p>
"""),
  ],
  ["2 × 2 between-subjects: format × ad; one post per person; real idol posts.",
   "Prior interest dominated all outcomes.",
   "Ads lowered authenticity, professionalism, PSR and liking intention.",
   "Format only changed perceived professionalism.",
   "Key mechanism: ad → lower parasocial relationship → lower engagement (H3b)."],
  [("Between-subjects design", "Each participant experiences only one condition; groups are compared.", "concept"),
   ("2 × 2 design", "An experiment crossing two factors with two levels each, producing four conditions.", "concept"),
   ("Confound", "An unintended difference between conditions that could explain the results.", "concept"),
   ("Manipulation check", "A measure confirming participants noticed the intended difference between conditions.", "concept"),
   ("ANCOVA", "Analysis comparing group means while statistically controlling for other variables (covariates).", "concept"),
   ("Covariate", "A variable controlled for in the analysis, such as prior interest in the idol.", "concept"),
   ("Interaction effect", "When the effect of one factor depends on the level of another.", "concept"),
   ("Bootstrapping", "Resampling the data thousands of times to estimate a confidence interval, e.g., for an indirect effect.", "concept"),
   ("Indirect effect", "The part of X's effect on Y that travels through a mediator.", "concept")],
  [("mc", "Which factor most strongly predicted all outcomes?",
    ["Paid ad", "Self-presentation type", "Prior interest in the idol", "Participant gender"], 2,
    "It was controlled as a covariate and had the biggest effects."),
   ("mc", "Personal vs. professional posts significantly changed only:",
    ["Authenticity", "Perceived professionalism", "Parasocial relationship", "Sharing intention"], 1,
    "4.77 professional vs. 4.37 personal."),
   ("tf", "The ad effect on engagement was carried mainly through perceived parasocial relationship.", True,
    "The only significant indirect paths ran through PSR (H3b)."),
   ("mc", "Why was the same brand used in professional and personal ad posts?",
    ["To save money", "To avoid a confound", "Because only one brand paid", "To test brand loyalty"], 1,
    "Otherwise brand differences could explain results."),
   ("tf", "There was a significant interaction between post type and ad presence.", False,
    "No interaction effects were found."),
  ],
  ("Interpreting a 2 × 2",
   """Average willingness to like (1–7): Personal/no ad 3.77, Personal/ad 2.80, Professional/no ad 3.58, Professional/ad 3.08.""",
   [("Describe the pattern in plain words. Is there a main effect of ads? Of format? An interaction?",
     """Ads lower liking in both formats (3.77 → 2.80 and 3.58 → 3.08): a main effect of ads. Personal and professional are close overall (≈3.29 vs. ≈3.33): no main effect of format. The ad drop looks bigger for personal posts (−0.97 vs. −0.50), but the paper found that interaction not significant, so we can't claim it."""),
    ("If you were advising an idol's management, what would you take from this?",
     """Paid posts cost likes and closeness regardless of format, so keep them limited and clearly separate the personal feed from sponsorships where possible. Don't bet on personal-style ads to escape the penalty; the experiment gives no evidence that they do.""")]),
  ["Sketch a 2 × 2 experiment about something you care about. What are the two factors?",
   "Why might 'prior interest' overwhelm everything else in a one-post experiment?"]),

L(4, "Why the Two Studies Disagree, and What It Means",
  "Real fans liked personal posts far more. In the lab, format barely mattered. Both can be true.",
  [
   ("The puzzle", """
<p>Study 1: personal posts got about twice the likes. Study 2: personal vs. professional didn't change engagement intentions at all. The authors offer explanations:</p>
<ul>
<li><b>One exposure</b> to one post is weak compared with years of following an idol.</li>
<li><b>Different people</b>: Study 1 reflects real fans; Study 2 used general Instagram users who mostly didn't follow the idol.</li>
<li><b>Behavior vs. intention</b>: Study 1 counted real likes; Study 2 asked about willingness to like.</li>
<li><b>Method</b>: in the experiment, reactions to the specific photo may have outweighed the broad category.</li>
</ul>
"""),
   ("The consistent finding: ads cost closeness", """
<p>Across both studies, posts with ads drew less engagement, and the experiment showed the mechanism: ads made the idol feel less like someone you have a relationship with. For K-pop, where fan devotion drives streams, votes and purchases, that's a real cost. It fits prior work showing celebrities seem less authentic endorsing outside brands than their own.</p>
"""),
   ("Practical implications", """
<ul>
<li>Personal content seems valuable for real fans, though the causal evidence is thin.</li>
<li>Paid content has a relational price; manage frequency and placement.</li>
<li>Categorize posts precisely: "the idol's image" isn't one thing.</li>
</ul>
"""),
  ],
  ["Study 1 (real fans, real behavior) vs. Study 2 (non-fans, intentions, one post) answer different questions.",
   "Consistent: ads lower engagement, via reduced parasocial closeness.",
   "Intentions predict behavior, but they're not the same thing."],
  [("Intention vs. behavior", "What people say they'd do vs. what they actually do; related but not identical.", "concept"),
   ("Ecological validity", "How well a study's setting reflects real-world conditions.", "concept")],
  [("mc", "Which is NOT an explanation the authors give for the studies' disagreement?",
    ["Single exposure in Study 2", "Non-fan participants in Study 2", "Intentions vs. actual behavior", "Study 1 used fake accounts"], 3,
    "Study 1 used real public accounts."),
   ("tf", "Ads were associated with lower engagement in both studies.", True,
    "That's the consistent thread."),
   ("mc", "Study 1 has higher ecological validity because:",
    ["It used random assignment", "It used real posts, real fans and real likes", "It had more hypotheses", "It used ANCOVA"], 1,
    "But lower causal certainty."),
   ("tf", "Study 2's lack of a format effect proves personal posts don't matter to fans.", False,
    "It tested non-fans with one post; absence of evidence isn't evidence of absence."),
  ],
  ("Advising a label",
   """A label wants to maximize engagement on an idol's personal account while honoring three brand deals per month.""",
   [("Propose a posting strategy grounded in both studies.",
     """Keep most posts personal and ad-free (Study 1: strongest real engagement). Concentrate the three brand deals, ideally on professional posts or clearly framed partnership posts, instead of mixing ads into casual life posts, since ads lower perceived closeness (Study 2). Track comments per follower for ad vs. non-ad posts to see the cost."""),
    ("What would you test before trusting that strategy?",
     """A field experiment with real followers: randomly vary ad placement or format across many posts and measure real likes, comments and follower retention over time, which addresses the single-post, non-fan and intention-only limits.""")]),
  ["When did a creator's sponsored post change how you felt about them? Was it the ad itself or how it was done?",
   "Which matters more to you as evidence: real-world data or a controlled experiment? Why?"]),

L(5, "Reading It Critically",
  "A useful paper with a few cracks: a borrowed PSR measure, a weak manipulation, and numbers that don't quite add up.",
  [
   ("The authors' limitations", """
<ul>
<li>Professional vs. personal is a <b>blunt two-way split</b> of richer content.</li>
<li>Study 1 used only the <b>10 most recent posts</b> per idol (possible sampling bias).</li>
<li>Study 2 used <b>one post per condition</b> (case-category confound: reactions to that photo vs. the category).</li>
<li>Korean participants, Instagram only; global fandom may differ.</li>
</ul>
"""),
   ("Connect it to Dibble et al. (2016)", """
<p>Look at the PSR items: "makes me feel comfortable as if I am with friends," "I would like to meet [them] in person," "a natural, down-to-earth person." Those are nearly the classic <b>PSI-Scale</b> items. As the Dibble paper showed, that scale may largely measure <b>liking</b>. So "ads reduce parasocial relationship" may partly mean "ads make people like the idol less," which is less novel. Calling it PSR after a single post is also a stretch: a relationship normally builds over repeated exposure.</p>
"""),
   ("Check the numbers yourself", """
<ul>
<li>Some reported tests look <b>internally inconsistent</b>: e.g., t(258) = 1.11 with p = .007 for comments. With 258 degrees of freedom, t = 1.11 corresponds to roughly p = .27, not .007.</li>
<li>In Table 2, the mean likes for ad posts (925,038.45) is identical to the mean for professional posts, which looks like a <b>copy error</b>.</li>
<li>Single-item engagement measures and many tests on one dataset raise the chance of noise.</li>
</ul>
<p>These don't overturn the main ad finding (which appears in both studies), but they're a reminder that peer review misses things.</p>
"""),
   ("Bottom line", """
<p>Trust: ads are linked to lower engagement and lower felt closeness. Be careful with: claims that personal posts <i>cause</i> engagement, and with what "parasocial relationship" means when measured this way after one post.</p>
"""),
  ],
  ["Authors' limits: blunt categories, recent-posts sample, single stimulus, Korean/Instagram only.",
   "Its PSR scale is essentially the PSI-Scale, which may measure liking (Dibble et al., 2016).",
   "Some statistics look inconsistent (t = 1.11, p = .007) and one table value looks duplicated.",
   "Robust takeaway: ads cost felt closeness and engagement."],
  [("Case-category confound", "When one example stands in for a category, so effects may come from the specific example.", "concept"),
   ("Internal consistency of reporting", "Whether reported statistics (t, df, p) agree with each other mathematically.", "concept"),
   ("Single-item measure", "Measuring a concept with one question, which is quicker but less reliable.", "concept")],
  [("mc", "Why does the PSR measure here connect to Dibble et al. (2016)?",
    ["It uses EPSI items", "Its items closely resemble the PSI-Scale, which may measure liking", "It uses eye-tracking", "It was invented by Dibble"], 1,
    "E.g., 'natural, down-to-earth person', 'would like to meet in person'."),
   ("tf", "t(258) = 1.11 is consistent with p = .007.", False,
    "With df = 258, t = 1.11 is roughly p = .27."),
   ("mc", "Which finding is most robust across both studies?",
    ["Personal posts cause engagement", "Ads are linked to lower engagement", "Professional posts raise authenticity", "Followers don't matter"], 1,
    "It appears in both the content analysis and the experiment."),
   ("tf", "Measuring a 'relationship' after a single post is conceptually tricky.", True,
    "Relationships usually build over repeated encounters."),
  ],
  ("Your peer review",
   """You're reviewing this paper before publication.""",
   [("Name the two most important problems you'd ask the authors to fix.",
     """1) Statistical reporting: recheck the t and p values (e.g., t = 1.11, p = .007) and the duplicated mean in Table 2. 2) Construct validity: the 'parasocial relationship' scale uses PSI-Scale-type liking items after one exposure, so either justify it, add a liking control, or rename the construct (e.g., 'attraction/liking')."""),
    ("Suggest one design improvement for Study 2.",
     """Use actual followers and several posts per condition (or many idols), measure real engagement or at least multi-item intentions, and add a direct liking measure so you can test whether 'PSR' does anything beyond liking.""")]),
  ["Pick a statistic from any article and sanity-check it: do the numbers agree with each other?",
   "Name one concept you see measured with 'liking' questions that are labeled as something grander."]),
]

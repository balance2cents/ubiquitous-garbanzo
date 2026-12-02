from _dsl import L

GLANCE = {
    "citation": "Dibble, J. L., Hartmann, T., & Rosaen, S. F. (2016). Parasocial interaction and parasocial relationship: Conceptual clarification and a critical assessment of measures. Human Communication Research, 42(1), 21–44. https://doi.org/10.1111/hcre.12063",
    "question": "Do researchers who say they measure 'parasocial interaction' actually measure it, or are they measuring something else, like liking a media figure?",
    "answer": "The most popular tool, the PSI-Scale, mostly seems to measure liking and relationship-like feelings (closer to a parasocial relationship). The newer EPSI-Scale captures the in-the-moment feeling that a performer is aware of you, which is what parasocial interaction originally meant.",
    "method": "Online experiment, 383 U.S. adults (Amazon MTurk). Everyone watched the same 41-second dating-profile video of 'Amy'. Half saw her looking into the camera, half saw her in side profile. Then they filled in 12 scales.",
    "numbers": [
        ["383", "valid participants (446 recruited)"],
        ["41 s", "video length: long enough for an in-the-moment feeling, too short for a real 'relationship'"],
        ["6 of 6", "EPSI items that reacted to eye contact"],
        ["3 of 15", "PSI-Scale items that did (1 of 8 in the short version)"],
        [".64", "r-alerting-CV: how well the EPSI's correlations matched the predicted pattern (large)"],
    ],
    "verdict": "A short, clear methods paper whose main value is conceptual: name the thing you want to measure before you pick a scale, because a scale's name doesn't guarantee what it measures. The evidence is solid but modest (small effects, one performer, one short clip).",
}

LECTURES = [

L(1, "The Big Picture: Why This Paper Exists",
  "Two ideas with almost the same name got blended together, and decades of studies may have measured the wrong one.",
  [
   ("The problem in one paragraph", """
<p>When you watch a YouTuber who looks into the camera and says "you guys," part of your brain reacts as if she's talking to <i>you</i>. That fleeting feeling is <b>parasocial interaction</b>. Over months of watching, you may also start feeling you know her, like her, and would miss her. That longer bond is a <b>parasocial relationship</b>.</p>
<p>Dibble, Hartmann and Rosaen argue that researchers have mixed these two up for decades, in how they define them and especially in how they <b>measure</b> them. Since a study's conclusions can never be more valid than its measures, a mixed-up measure means mixed-up findings.</p>
"""),
   ("What the authors set out to do", """
<ol>
<li><b>Clarify the concepts</b>: go back to the 1956 origin and separate interaction (during viewing) from relationship (beyond viewing).</li>
<li><b>Test the measures</b>: compare the most popular tool, the <b>PSI-Scale</b> (Rubin, Perse & Powell, 1985), with a newer one, the <b>EPSI-Scale</b> (Hartmann & Goldhoorn, 2011), in an experiment.</li>
<li><b>Give advice</b>: tell researchers to choose measures deliberately rather than by habit.</li>
</ol>
"""),
   ("How to read a paper like this", """
<p>Almost every empirical social-science paper has the same skeleton. Knowing it lets you skip to what you need:</p>
<ul>
<li><b>Abstract</b>: the whole paper in five sentences. Read it first and last.</li>
<li><b>Introduction and literature review</b>: the problem and what others have said. Here: the history of the concepts.</li>
<li><b>Hypotheses (H) and research questions (RQ)</b>: the specific predictions. H = the authors have a prediction; RQ = they're asking without predicting.</li>
<li><b>Method</b>: who took part, what they did, which measures were used.</li>
<li><b>Results</b>: the numbers, hypothesis by hypothesis.</li>
<li><b>Discussion and limitations</b>: what the authors think it means, and where they could be wrong.</li>
</ul>
<p>Good habit: after the abstract, jump to the hypotheses, then the discussion, and only then read the method and results in detail.</p>
"""),
   ("Why you should care beyond academia", """
<p>The paper's core lesson travels: <b>the label on a measurement is not the thing measured.</b> A "customer satisfaction score," an "engagement rate" or a "brand love index" can be measuring something other than its name. The same discipline applies whenever you read a survey, a market study or a dashboard.</p>
"""),
  ],
  ["Parasocial interaction = feeling, during viewing, that a performer is aware of you.",
   "Parasocial relationship = a longer-term, one-sided bond that lasts beyond viewing.",
   "The paper argues these were conflated, especially in the popular PSI-Scale.",
   "It tests PSI-Scale vs. EPSI-Scale in an experiment.",
   "Core lesson: a scale's name doesn't guarantee what it measures."],
  [("Parasocial interaction (PSI)", "The illusion, during viewing, of a two-way social exchange with a media performer, as if they were aware of and responding to you.", "concept"),
   ("Parasocial relationship (PSR)", "A longer-lasting, one-sided bond a viewer forms with a media figure that extends beyond any single viewing.", "concept"),
   ("Hypothesis", "A specific, testable prediction the authors make before looking at the data.", "concept"),
   ("Research question", "A question the authors investigate without committing to a predicted answer.", "concept"),
   ("Measure (scale)", "A set of questionnaire items used to put a number on a concept.", "concept")],
  [("mc", "What is the paper's central complaint?",
    ["Parasocial research is unimportant", "Parasocial interaction and relationship are often conflated, especially in measurement", "TV causes loneliness", "Surveys are always invalid"], 1,
    "The authors argue the two concepts are mixed up conceptually and methodologically."),
   ("tf", "In this paper, parasocial interaction is something that can last for months after viewing.", False,
    "That's the parasocial relationship. Interaction is limited to the viewing episode."),
   ("mc", "Which two measures does the experiment compare?",
    ["PSI-Scale and EPSI-Scale", "IOS and RCI", "API Scale and URCS", "Big Five and PSI-Process"], 0,
    "The classic PSI-Scale (1985) and the newer EPSI-Scale (2011)."),
   ("mc", "In a paper, 'RQ1' signals that the authors:",
    ["Have a firm prediction", "Ask a question without predicting the answer", "Report a limitation", "Cite a previous study"], 1,
    "Hypotheses predict; research questions explore."),
   ("tf", "According to the authors, conclusions about a concept can never be more valid than the measure used for it.", True,
    "That's the backbone of their argument."),
  ],
  ("The 'engagement' dashboard",
   """Your marketing team reports a new 'Audience Connection Score' for a brand's TikTok creator. It's built from: likes per video, number of followers, and how many people answered 'yes' to 'Would you watch more of her videos?' in a survey. Your boss wants to use it to prove the creator makes viewers feel personally spoken to during videos.""",
   [("Using this paper's logic, does the score measure what your boss wants? Explain.",
     """Probably not. 'Feeling personally spoken to during the video' is parasocial interaction: an in-the-moment sense of mutual awareness. The score's ingredients (likes, followers, wanting to watch more) measure liking, popularity and intention to keep watching, which is closer to a parasocial relationship or simple liking. The score's name ('connection') hides that mismatch, exactly the PSI-Scale problem the paper describes."""),
    ("What would you add or change to actually capture the 'spoken to' feeling?",
     """Ask about the viewing moment itself, EPSI-style: 'While watching, I felt she was aware of me', 'I felt she knew I was paying attention', 'I felt she was reacting to me'. Ideally test it: compare a version where she looks into the camera with one where she doesn't, and see whether the score moves. If it doesn't react to eye contact, it isn't measuring the feeling.""")]),
  ["Think of a creator or host you watch regularly. Separate the in-the-moment feeling ('she's talking to me') from the long-term bond ('I feel I know her'). Which is stronger for you?",
   "Name one number you rely on at work or school whose name might not match what it measures."]),

L(2, "Where the Idea Came From: Horton & Wohl (1956)",
  "A 1950s Chicago essay described TV viewers feeling 'in conversation' with performers who couldn't hear them.",
  [
   ("The original definition", """
<p>Donald Horton and Richard Wohl, sociologists at the University of Chicago, coined <b>parasocial interaction</b> in a 1956 essay. Their department was steeped in <b>symbolic interactionism</b> (the George Herbert Mead tradition that studies how meaning is built through social interaction), so they looked at TV as a new kind of social interaction.</p>
<p>They defined parasocial interaction as a "<b>simulacrum of conversational give-and-take</b>": viewers respond to a performer (the "persona") as if in an intimate, reciprocal conversation, <b>even though they know it's an illusion</b>.</p>
"""),
   ("Who starts it, and how", """
<p>Horton and Strauss (1957) added that parasocial interaction is <b>initiated and directed by the performer</b>, which separates it from daydreaming about a character. Performers trigger it when they:</p>
<ul>
<li>acknowledge the audience is there,</li>
<li>adopt the informal style of a face-to-face chat, and</li>
<li><b>bodily and verbally address</b> the viewer (look into the camera, speak to "you").</li>
</ul>
<p>Think of a talk-show host's opening, a news anchor's "good evening," or a streamer reading chat.</p>
"""),
   ("The modern version: EPSI (Hartmann & Goldhoorn, 2011)", """
<p>Hartmann and Goldhoorn went back to Horton and Wohl and added social psychology. They define the <b>experience of parasocial interaction</b> as "felt reciprocity with a TV performer that comprises a sense of <b>mutual awareness, attention, and adjustment</b>."</p>
<p>The mechanism: cues like <b>eye gaze</b> and <b>bodily addressing</b> automatically trigger our <b>mindreading</b> (inferring what another person perceives and intends). The result is a gut feeling of being in a normal social interaction. Two experiments (Hartmann & Goldhoorn, 2011; Cummins & Cui, 2014) found these cues do trigger the experience.</p>
"""),
   ("The relationship side was ambiguous from the start", """
<p>Horton and Wohl also wrote about parasocial <b>relationships</b>, but used the term two ways: (1) the lopsided structure of any single viewing encounter (the performer can't respond to you), and (2) a lasting, usually positive "<b>intimacy at a distance</b>" built over repeated encounters. That ambiguity left the door open for later confusion.</p>
"""),
  ],
  ["Horton & Wohl (1956): PSI = 'simulacrum of conversational give-and-take,' known to be an illusion.",
   "PSI is triggered by the performer: acknowledging the audience, informal style, bodily and verbal address.",
   "EPSI view: felt mutual awareness, attention and adjustment, triggered automatically by eye gaze.",
   "Horton & Wohl used 'relationship' ambiguously, which later fueled confusion."],
  [("Symbolic interactionism", "Sociological tradition (from George Herbert Mead) that studies how people create meaning through social interaction.", "concept"),
   ("Simulacrum of conversational give-and-take", "Horton & Wohl's phrase for PSI: an imitation of a real back-and-forth conversation.", "concept"),
   ("Persona", "Horton & Wohl's term for the media performer as the audience experiences them.", "concept"),
   ("Bodily addressing", "A performer orienting body and gaze toward the camera, i.e., toward the viewer.", "concept"),
   ("Mindreading", "Automatically inferring what another person perceives, thinks or intends.", "concept"),
   ("Intimacy at a distance", "Horton & Wohl's description of the lasting one-sided closeness viewers feel toward performers.", "concept"),
   ("Horton and Wohl", "Donald Horton and Richard Wohl, University of Chicago sociologists who coined 'parasocial interaction' in 1956.", "person"),
   ("Hartmann and Goldhoorn", "Tilo Hartmann and his co-author Goldhoorn, who created the EPSI-Scale in 2011.", "person")],
  [("mc", "Horton and Wohl described parasocial interaction as a:",
    ["Simulacrum of conversational give-and-take", "Long-term friendship", "Form of addiction", "Type of identification"], 0,
    "Their famous phrase, p. 215."),
   ("tf", "In the original view, viewers genuinely believe the performer can hear them.", False,
    "They experience it as reciprocal while knowing it's an illusion."),
   ("mc", "According to Horton and Strauss (1957), who initiates parasocial interaction?",
    ["The viewer", "The media performer", "The TV network", "Other viewers"], 1,
    "That separates it from purely imaginative interactions."),
   ("mc", "The EPSI definition centers on a felt sense of:",
    ["Mutual awareness, attention and adjustment", "Attraction and love", "Identification and envy", "Trust and loyalty"], 0,
    "Felt reciprocity with the performer."),
   ("mc", "Which cue most reliably triggers the EPSI experience?",
    ["Background music", "Eye gaze and bodily addressing", "Long episodes", "Celebrity status"], 1,
    "Shown in Hartmann & Goldhoorn (2011) and Cummins & Cui (2014)."),
   ("tf", "Horton and Wohl used the term 'parasocial relationship' in a single, precise way.", False,
    "They used it ambiguously: for the lopsided single encounter and for lasting intimacy at a distance."),
  ],
  ("The streamer's camera setup",
   """A Twitch streamer has two setups: (A) a face camera in the corner while she plays, eyes on the game, rarely looking up; (B) a 'just chatting' segment, centered, looking into the lens, greeting viewers by name and answering chat. Her viewer numbers are similar for both, but viewers say segment B 'feels different.'""",
   [("Using Horton & Wohl and the EPSI view, explain why B 'feels different.'",
     """B contains the classic triggers: she acknowledges the audience, uses informal chat style, and bodily and verbally addresses viewers by looking into the lens and answering them. Eye gaze and direct address automatically trigger mindreading, so viewers feel a sense of mutual awareness, attention and adjustment: parasocial interaction. In A she isn't addressing anyone, so the in-the-moment illusion of give-and-take is weak, even if viewers still like her."""),
    ("Could viewers of setup A still have a parasocial relationship with her? Why?",
     """Yes. A relationship (liking, feeling you know her, missing her) can build from repeated viewing even without direct address, just as people bond with fictional characters who never break the fourth wall. Interaction and relationship are distinct, and the second doesn't require the first.""")]),
  ["When did you last feel a performer was 'talking to you'? What exactly did they do to create that feeling?",
   "Can you think of a media figure you feel a relationship with but who never addresses the audience directly?"]),

L(3, "How the Concepts Got Tangled",
  "In the 1970s and 80s, researchers folded interaction and relationship into one broad 'involvement,' and the most popular scale was built on that blend.",
  [
   ("Uses and gratifications changed the question", """
<p><b>Uses-and-gratifications</b> research (1970s and 80s) asks what people <i>get out of</i> media: information, escape, company. From that angle, parasocial phenomena weren't a special kind of social interaction; they were one more <b>gratification</b>, a form of social involvement people seek.</p>
<p>A few studies kept the distinction. <b>Rosengren and colleagues (1976)</b> defined parasocial interaction as existing mainly during viewing, separate from short- or long-term identification with a character.</p>
"""),
   ("Nordlund (1978): everything becomes 'media interaction'", """
<p><b>Nordlund</b> erased those distinctions. His umbrella concept, <b>"media interaction,"</b> covered everything from musing about characters and talking about them, to relating their lives to yours, feeling you have a relationship, and getting fully absorbed in their fate. He openly said his concept resembled but <b>differed from</b> Horton and Wohl's parasocial interaction.</p>
"""),
   ("Rubin, Perse & Powell (1985): the influential merge", """
<p>Rubin and colleagues built the <b>PSI-Scale</b>, the field's most popular measure, on a concept closely resembling Nordlund's. They explicitly rejected Horton and Wohl's idea that parasocial interaction "exists only for the duration of the viewing experience," and counted interaction, identification and long-term identification all as parasocial interaction.</p>
<p>Their broad definition: "interpersonal involvement of the media user with what he or she consumes," including seeking guidance from a persona, seeing them as friends, imagining being part of the program's world, and wanting to meet them. Most of that is relationship territory.</p>
"""),
   ("The authors' clarified position", """
<ul>
<li><b>Parasocial interaction</b>: a faux sense of <b>mutual awareness</b> that can only happen <b>during viewing</b>.</li>
<li><b>Parasocial relationship</b>: a <b>longer-term association</b> that may start during viewing but extends beyond it.</li>
<li>They're related but distinct. A relationship can form <b>without any interaction</b>: most fictional characters never break the <b>"fourth wall"</b> (the invisible wall between the stage and the audience), yet viewers bond with them.</li>
</ul>
<p>Clear concepts first, then measures. Mixing them produces measures that tap the wrong thing.</p>
"""),
  ],
  ["Uses-and-gratifications treated parasocial phenomena as a gratification, not a type of interaction.",
   "Rosengren et al. (1976) kept PSI as a during-viewing phenomenon.",
   "Nordlund (1978) merged everything into 'media interaction.'",
   "Rubin et al. (1985) built the PSI-Scale on a similarly broad, merged concept.",
   "Authors: PSI = during-viewing mutual awareness; PSR = longer-term bond; PSR can exist without PSI."],
  [("Uses and gratifications", "Research approach asking which needs people satisfy through media (information, company, escape).", "concept"),
   ("Gratification", "A benefit or need-satisfaction a person seeks or gets from media use.", "concept"),
   ("Media interaction (Nordlund)", "Nordlund's 1978 umbrella concept covering all forms of audience involvement with media characters.", "concept"),
   ("Fourth wall", "The imaginary wall between performers and audience; 'breaking' it means addressing the viewer directly.", "concept"),
   ("Rubin, Perse and Powell", "Authors of the 1985 PSI-Scale, which defined parasocial interaction broadly as long-term social involvement.", "person"),
   ("Nordlund", "Media researcher whose 1978 'media interaction' concept merged distinct forms of audience involvement.", "person")],
  [("mc", "Which early study kept parasocial interaction as a during-viewing phenomenon?",
    ["Nordlund (1978)", "Rosengren et al. (1976)", "Rubin et al. (1985)", "Levy (1979)"], 1,
    "It separated PSI from identification with a character."),
   ("mc", "Rubin et al. (1985) defined parasocial interaction as:",
    ["Mutual awareness during viewing", "Broad interpersonal involvement with what one consumes", "Physical attraction to a performer", "Talking back to the TV"], 1,
    "Including seeing personas as friends and wanting to meet them."),
   ("tf", "According to the authors, a parasocial relationship requires parasocial interaction first.", False,
    "A relationship can form without interaction, e.g., with fictional characters who never break the fourth wall."),
   ("mc", "Why did uses-and-gratifications research blur the concepts?",
    ["It ignored TV", "It treated parasocial phenomena as a gratification sought from media, not a type of interaction", "It only studied radio", "It used experiments only"], 1,
    "The focus shifted to what users get from media."),
   ("mc", "'Breaking the fourth wall' means:",
    ["Ending a series", "A performer directly addressing the audience", "Changing TV channels", "Building a film set"], 1,
    "It's the key trigger for parasocial interaction."),
   ("tf", "Nordlund himself noted that his 'media interaction' concept differed from Horton and Wohl's parasocial interaction.", True,
    "He said it 'resembles, yet differs from' theirs."),
  ],
  ("Fleabag vs. a sitcom",
   """In the series Fleabag, the main character constantly glances and speaks to the camera mid-scene. In a typical sitcom, characters never acknowledge the camera. A researcher surveys fans of both shows with one question set: 'I feel like she is my friend,' 'I would like to meet her,' 'I'd miss her if the show ended.' She concludes both shows create equally strong parasocial interaction.""",
   [("What's wrong with the researcher's conclusion, using the authors' clarified definitions?",
     """Her items measure parasocial relationship (friendship, wanting to meet, missing her), not parasocial interaction. Interaction is the during-viewing sense of mutual awareness triggered by breaking the fourth wall. Fleabag's direct address should create much more interaction than the sitcom, but her items can't detect that. Equal scores mean similar relationship strength or liking, not equal interaction. She repeats Rubin et al.'s merge."""),
    ("How would you redesign the study to compare interaction properly?",
     """Use during-viewing items (EPSI-style: 'she was aware of me', 'she knew I was watching') right after a scene, and compare scenes with and without direct address, ideally the same character in both. Keep relationship items separately so you can show the two concepts behave differently.""")]),
  ["Which media figures do you 'know' only through fiction, with no direct address? What is that bond made of?",
   "Where have you seen a field merge two ideas under one fashionable label? What got lost?"]),

L(4, "Measurement 101: The Tools Under Review",
  "To judge a scale, read its items. The PSI-Scale mostly asks about liking; the EPSI asks about being noticed.",
  [
   ("Five measurement words you need", """
<ul>
<li><b>Operational definition</b>: what a concept means in practice, i.e., what the items actually ask. You find it by reading the items.</li>
<li><b>Reliability</b> (e.g., <b>Cronbach's alpha</b>, 0 to 1): do the items hang together consistently? High alpha does <i>not</i> prove the scale measures the right thing.</li>
<li><b>Content validity</b>: do the items cover the concept as defined, and nothing else?</li>
<li><b>Construct validity</b>: does the scale measure the intended concept? Shown partly by <b>convergent validity</b> (correlates with other measures of the same thing) and <b>discriminant validity</b> (correlates less with measures of different things).</li>
<li><b>Nomological network</b>: the web of theoretically expected relationships between a concept and others. A valid measure should correlate with neighbors the way theory predicts.</li>
</ul>
"""),
   ("The PSI-Scale (Rubin et al., 1985)", """
<p>The most widely used tool: a <b>20-item</b> version and a popular <b>10-item short version</b> (Rubin & Perse, 1987). Built for local TV newscasters, later adapted to avatars, movie characters and politicians. It's internally consistent and unidimensional.</p>
<p>But read the items. Many were borrowed from earlier measures of <b>parasocial involvement</b> (Levy, 1979), newscaster PSI (Houlberg, 1984), and even Nordlund's measures of <b>long-term media interaction</b>, a concept explicitly different from PSI. Examples: "I see my favorite newscaster as a natural, down-to-earth person," "If my favorite newscaster appeared on another program, I would watch that program." Only a few items tap the in-the-moment illusion ("When I'm watching the newscast, I feel as if I am part of their group"). Most capture <b>liking</b>, seeing them as almost a friend, and wanting to meet them.</p>
<p>Earlier evidence fits: Auter (1992) found direct address raised PSI-Scale scores only <b>weakly</b>, possibly because viewers simply liked an addressing character more; Dibble and Rosaen (2011) found much higher PSI-Scale scores for <b>liked</b> than disliked characters.</p>
"""),
   ("The EPSI-Scale (Hartmann & Goldhoorn, 2011)", """
<p><b>Six items</b>, all about the viewing moment. Stem: "While watching, [the performer]..."</p>
<ol>
<li>...was aware of me.</li><li>...knew I was there.</li><li>...knew I was aware of her.</li>
<li>...knew I paid attention to her.</li><li>...knew that I reacted to her.</li><li>...reacted to what I said or did.</li>
</ol>
<p>In three prior experiments it was reliable and valid, reacted to eye gaze and bodily address, correlated only <b>moderately</b> with the PSI-Scale, loaded on a separate factor, and was <b>barely affected by liking</b>.</p>
"""),
   ("Other scales in the field", """
<ul>
<li><b>PSI-Process Scales</b> (Schramm & Hartmann, 2008): 112 items on cognitive, affective and behavioral involvement during exposure.</li>
<li><b>Audience-Persona Interaction (API) Scale</b> (Auter & Palmgreen, 2000): 22 items on positive long-term involvement with a favorite character.</li>
<li><b>Multiple-PSR Scale</b> (Tukachinsky, 2010): 24 items on <b>parafriendship</b> (imagined support and intimacy) and <b>para-love</b> (physical attraction and romantic desire).</li>
</ul>
"""),
  ],
  ["Read the items to find a scale's real operational definition.",
   "High reliability (alpha) ≠ validity.",
   "PSI-Scale: popular, reliable, but mostly items about liking and long-term involvement.",
   "EPSI-Scale: six 'was aware of me' items, sensitive to eye gaze, hardly to liking.",
   "Validity = convergent + discriminant + fitting the nomological network."],
  [("Operational definition", "What a concept means in a study, as revealed by the actual items or procedures used to measure it.", "concept"),
   ("Cronbach's alpha", "A reliability statistic (0–1) showing how consistently a scale's items measure the same thing.", "concept"),
   ("Content validity", "Whether a measure's items cover the defined concept and nothing extra.", "concept"),
   ("Construct validity", "Whether a measure actually assesses the concept it claims to, and nothing else.", "concept"),
   ("Convergent validity", "A measure correlating strongly with other measures of the same concept.", "concept"),
   ("Discriminant validity", "A measure correlating weakly with measures of different concepts.", "concept"),
   ("Nomological network", "The theoretically expected pattern of relationships between a concept and related concepts.", "concept"),
   ("PSI-Scale", "Rubin et al.'s 1985 scale (20 or 10 items), the most used 'parasocial interaction' measure.", "concept"),
   ("EPSI-Scale", "Hartmann & Goldhoorn's 2011 six-item measure of the felt mutual awareness during viewing.", "concept"),
   ("Parafriendship and para-love", "Tukachinsky's two PSR dimensions: imagined friendship and support vs. attraction and romantic desire.", "concept")],
  [("mc", "How do you find a scale's real operational definition?",
    ["Read its name", "Read its items", "Check its alpha", "Count its citations"], 1,
    "The items show what is actually being asked."),
   ("tf", "A scale with a high Cronbach's alpha is guaranteed to measure what it claims to.", False,
    "Reliability is necessary but not sufficient for validity."),
   ("mc", "Most PSI-Scale items seem to assess:",
    ["Mutual awareness during viewing", "Liking a media character and seeing them as almost a friend", "Physical attraction only", "Attention span"], 1,
    "Only a few items tap the in-the-moment illusion."),
   ("mc", "Dibble and Rosaen (2011) found PSI-Scale scores were much higher for:",
    ["Characters who looked at the camera", "Liked vs. disliked characters", "Longer shows", "Older viewers"], 1,
    "Suggesting the scale is sensitive to liking."),
   ("mc", "Correlating weakly with measures of different concepts is evidence of:",
    ["Convergent validity", "Discriminant validity", "Reliability", "Content validity"], 1,
    "Convergent = strong with the same concept; discriminant = weak with different ones."),
   ("mc", "How many items does the EPSI-Scale have?",
    ["6", "10", "20", "112"], 0,
    "Six 'While watching, X was aware of me...' items."),
  ],
  ("Auditing an 'employee loyalty' survey",
   """An HR team uses a 'Loyalty Index' with five items: 'I like my manager,' 'My coworkers are friendly,' 'I enjoy the office snacks,' 'I'd recommend this company's products,' 'I plan to stay here for the next two years.' Alpha is .89, and leadership says that proves it's a great loyalty measure.""",
   [("Evaluate the index using reliability and content validity.",
     """Alpha of .89 only shows the items hang together; it doesn't show they measure loyalty. Content validity is weak: liking a manager, friendly coworkers and snacks measure job satisfaction or liking; recommending products is brand attitude. Only 'plan to stay' is close to loyalty. Like the PSI-Scale, the name promises one concept while most items tap liking."""),
    ("How would you test construct validity, using the paper's approach?",
     """Define loyalty precisely (e.g., commitment to stay despite attractive alternatives). Check convergent validity: does the index correlate strongly with another loyalty measure, or with actual retention? Check discriminant validity: does it correlate less with a pure satisfaction scale? Predict a nomological pattern in advance (strongest with intention to stay, weaker with snack satisfaction) and see whether the data match.""")]),
  ["Pick any survey you've filled in recently. Read the items: what do they really measure, compared with the title?",
   "Explain the difference between reliability and validity to a friend in two sentences without using either word."]),

L(5, "The Experiment: Amy, Two Camera Angles, 383 People",
  "Same 41 seconds, same words, filmed from two angles at once. Only the eye contact differs.",
  [
   ("The predictions", """
<ul>
<li><b>H1</b>: Being bodily addressed (vs. not) will change <b>EPSI</b> scores more than <b>PSI-Scale</b> scores.</li>
<li><b>RQ1</b>: At the level of single items, which EPSI and PSI-Scale items react to the manipulation?</li>
<li><b>H2</b>: The EPSI's correlations with 12 related measures will follow the <b>predicted pattern</b>, measured by <b>r-alerting-CV</b> (Westen & Rosenthal, 2003), which should be significant and large.</li>
<li><b>H3</b>: The PSI-Scale will correlate more with Tukachinsky's <b>parasocial relationship</b> scales than with the EPSI. (If true, the PSI-Scale behaves like a relationship measure.)</li>
</ul>
"""),
   ("Why these predictions make sense", """
<p>The logic of H2: the EPSI should correlate most with other <b>during-viewing</b> measures (PSI-Process, predicted r ≈ .50), then with <b>relationship</b> measures (PSI-Scale ≈ .40, PSR ≈ .30), and least with <b>identification</b> and <b>relationship closeness</b> (≈ .20), because those need you to actually know someone, which you can't after 41 seconds. Cohen's benchmarks: r = .10 small, .30 medium, .50 large.</p>
<p>The authors used closeness scales as rough stand-ins for parasocial relationship, since Horton and Wohl called it "intimacy at a distance" and parasocial bonds work like real ones (they give support, and "parasocial breakups" hurt).</p>
<p>A subtle point: they expected the EPSI to correlate <i>more</i> with the PSI-Scale than with closeness. Why? PSI-Scale items ask about hypothetical futures ("I would like to meet X"), which you can agree with after a short clip, while closeness items ask about a bond you feel <i>now</i> ("My relationship with X is close"), which you can't have yet.</p>
"""),
   ("Participants", """
<p>Recruited on <b>Amazon Mechanical Turk</b>, paid <b>$0.25</b>. Of 446, they dropped 46 who didn't finish, 1 with technical problems, 10 who stayed on the video page less than its <b>41-second</b> length (not paying attention), and 6 who stayed over <b>5 minutes</b> (long exposure might start a real parasocial relationship). Final <b>N = 383</b>: 52% women, ages 18 to 70 (mean about 35), 79% white, 46 U.S. states, varied jobs and education. MTurk samples are more diverse than college-student samples.</p>
"""),
   ("Procedure and the clever manipulation", """
<p>Everyone watched "<b>Amy</b>," a college-aged woman recording a dating-profile video about her ideal partner. Randomly assigned:</p>
<ul>
<li><b>Direct condition</b> (n = 194): Amy looks into the camera, body turned to the viewer.</li>
<li><b>Side-profile condition</b> (n = 189): the same performance from the side.</li>
</ul>
<p>Two cameras filmed the <b>same performance simultaneously</b>, so the only difference was the angle. That's tight <b>experimental control</b>: words, voice, looks and timing are identical, so any score difference must come from being addressed.</p>
"""),
   ("Measures used", """
<p>All Likert-type rating scales (higher = more of the construct): PSI-Scale (15 applicable items, plus the 8-item short-form subset), EPSI (6), PSI-Process (cognitive, affective, behavioral), Tukachinsky's PSR (friendship-communication, friendship-support, love-physical attraction, love-emotional response), three closeness measures (URCS, the IOS overlapping-circles item, and the RCI closeness item), two identification measures, and wishful identification ("I wish I could be more like Amy").</p>
"""),
  ],
  ["H1: EPSI should react more to eye contact than the PSI-Scale.",
   "H2: EPSI correlations should match a predicted pattern (r-alerting-CV).",
   "H3: PSI-Scale should correlate more with PSR scales than with EPSI.",
   "N = 383 MTurk adults; 41-s 'Amy' dating video, direct vs. side profile filmed simultaneously.",
   "Exclusions under 41 s and over 5 min protect the manipulation."],
  [("Independent-groups experiment", "Design where participants are randomly split into conditions and the groups are compared.", "concept"),
   ("Manipulation (experimental induction)", "The deliberate change researchers make between conditions; here, eye contact vs. side profile.", "concept"),
   ("Random assignment", "Placing participants into conditions by chance so groups are equivalent except for the manipulation.", "concept"),
   ("Amazon Mechanical Turk (MTurk)", "An online platform where people complete small paid tasks, often used to recruit study participants.", "concept"),
   ("Likert scale", "Rating items answered on an agree–disagree scale (e.g., 1–5).", "concept"),
   ("r-alerting-CV", "Westen & Rosenthal's index: the correlation between predicted and observed correlation patterns, used as evidence of construct validity.", "concept"),
   ("Cohen's benchmarks", "Rules of thumb for correlation size: .10 small, .30 medium, .50 large.", "concept"),
   ("Wishful identification", "Wanting to be like a media character.", "concept")],
  [("mc", "Why were two cameras recording the same performance at once?",
    ["To save time", "So the only difference between conditions was the camera angle", "To test camera quality", "To make the video longer"], 1,
    "Everything else (words, voice, timing) is identical."),
   ("mc", "Why did the authors drop people who stayed on the video page over 5 minutes?",
    ["They were cheating", "Long exposure might build a parasocial relationship and contaminate the manipulation", "The video broke", "They were too old"], 1,
    "The design aims for in-the-moment interaction, not a relationship."),
   ("tf", "H3 predicts the PSI-Scale will correlate more with the EPSI than with parasocial relationship scales.", False,
    "H3 predicts the opposite: more with PSR scales, showing it behaves like a relationship measure."),
   ("mc", "In H2, the EPSI was predicted to correlate LEAST with:",
    ["PSI-Process Scales", "The PSI-Scale", "Identification and relationship closeness", "Itself"], 2,
    "Those require knowing the person, impossible after 41 seconds."),
   ("mc", "According to Cohen, r = .30 is:",
    ["Small", "Medium", "Large", "Perfect"], 1,
    ".10 small, .30 medium, .50 large."),
   ("tf", "Final sample size was 383 after dropping 63 cases.", True,
    "446 recruited minus 63 exclusions."),
  ],
  ("Designing your own test",
   """You want to test whether a podcast host who says listeners' first names (read from a list) creates more parasocial interaction than one who says 'hey everyone.' You have budget for 300 online participants and one 2-minute clip per condition.""",
   [("Design the manipulation so it's as clean as the Amy study. What must stay identical?",
     """Record one host, one script, one take, and vary only the greeting: the name version vs. 'hey everyone'. Voice, content, length, music and audio quality stay identical (ideally the same recording with only the greeting spliced). Randomly assign participants. To mimic name use, show each participant a version with a name you have them enter beforehand, or a common name, so the only difference is personal address."""),
    ("Which measures would you include, and what pattern would support your hypothesis?",
     """Main DV: an EPSI-style during-listening scale adapted for audio ('the host was aware of me...'). Comparison: the PSI-Scale and a liking item. Support = the EPSI-style score rises clearly with name use while liking and PSI-Scale scores move little. Also drop people who skip through or leave the clip running for a very long time, as the authors did.""")]),
  ["Why is a cheap, diverse online sample both a strength and a risk? Write one line on each.",
   "Find one study or survey you've seen this month. What exactly was manipulated, and what was kept the same?"]),

L(6, "Results: What the Numbers Say",
  "The EPSI reacted to eye contact item by item; the PSI-Scale mostly didn't and behaved like a relationship-and-liking measure.",
  [
   ("Check first: were the groups equivalent?", """
<p>Because there was one female performer, the authors checked that gender was evenly spread across conditions with a <b>chi-square test</b>: not significant (χ² = 1.18, p = .28). So gender couldn't explain differences between groups.</p>
"""),
   ("H1: partly supported", """
<p>Correlation between condition (direct vs. side) and each scale:</p>
<ul>
<li><b>EPSI: r = .20</b> (significant)</li>
<li>PSI-Scale long form (15 items): r = .10</li>
<li>PSI-Scale short form (8 items): r = .07</li>
</ul>
<p>The EPSI's .20 was significantly larger than the short form's .07, but <b>not</b> significantly larger than the long form's .10 (tested with <b>Fisher's r-to-Z</b>). Every other scale (PSR, closeness, identification) showed no effect of the manipulation.</p>
"""),
   ("RQ1: the item-level picture is the strongest evidence", """
<p><b>All six EPSI items</b> differed significantly between conditions. For example, "Amy knew I was aware of her": 1.90 (side) vs. 2.51 (direct). Only <b>3 of 15</b> long-form PSI-Scale items reacted, and <b>1 of 8</b> short-form items. So even where the long form looked okay in total, most of its items weren't picking up the experience.</p>
"""),
   ("H2: the nomological pattern fit", """
<p><b>r-alerting-CV = .64</b>: large and significant. The EPSI's correlations ranked roughly as predicted (e.g., PSI-Process .50, as predicted). Observed correlations were generally higher than predicted, but this index cares about the <b>pattern</b>, not the absolute sizes. That supports the EPSI's construct validity as a measure of in-the-moment mutual awareness.</p>
"""),
   ("H3: supported", """
<ul>
<li>PSI-Scale with EPSI: r = .44 (short) and .54 (long).</li>
<li>PSI-Scale with Tukachinsky's PSR dimensions: <b>r = .56 to .75</b>.</li>
<li>Closeness: higher with the PSI-Scale (.44–.56) than with EPSI (.30–.38).</li>
<li>Identification and wishful identification: higher with the PSI-Scale (.55–.63) than with EPSI (.31–.40).</li>
</ul>
<p>The PSI-Scale clusters with relationship, closeness and identification measures. It doesn't measure the same thing as the EPSI.</p>
"""),
   ("What it means", """
<p>The authors' interpretation: the <b>EPSI-Scale is more suitable</b> for measuring parasocial interaction; the <b>PSI-Scale</b> (especially the popular short version), despite its name, may capture <b>short- or long-term liking</b>. Past PSI-Scale findings may need to be <b>reinterpreted</b> as findings about liking media figures. Their practical rule: if you care about the illusory "conversational give-and-take" during viewing, use the EPSI; and always choose a scale for its items, not its name.</p>
"""),
  ],
  ["EPSI r = .20 with condition vs. PSI .10 (long) and .07 (short): H1 partly supported.",
   "All 6 EPSI items reacted; only 3/15 (long) and 1/8 (short) PSI items did.",
   "r-alerting-CV = .64: EPSI correlations matched the predicted pattern.",
   "PSI-Scale correlated .56–.75 with PSR scales, more than with EPSI: H3 supported.",
   "Conclusion: PSI-Scale ≈ liking/relationship; use EPSI for in-the-moment PSI."],
  [("Chi-square test", "A test of whether two categorical variables (e.g., gender and condition) are related.", "concept"),
   ("Statistical significance (p)", "How unlikely a result would be if there were no real effect; p < .05 is the usual threshold.", "concept"),
   ("Fisher's r-to-Z test", "A test that checks whether two correlation coefficients differ significantly.", "concept"),
   ("Effect size", "How big an effect is, independent of sample size (here, correlations like r = .20).", "concept"),
   ("Item-level analysis", "Examining each questionnaire item separately rather than only the total score.", "concept")],
  [("mc", "What was the correlation between condition and EPSI scores?",
    [".07", ".10", ".20", ".64"], 2,
    ".07 = PSI short, .10 = PSI long, .64 = r-alerting-CV."),
   ("tf", "The EPSI reacted significantly more than both PSI-Scale versions, fully supporting H1.", False,
    "It beat the short form but not significantly the long form: partial support."),
   ("mc", "How many of the 15 long-form PSI-Scale items reacted to the manipulation?",
    ["0", "3", "8", "15"], 1,
    "Versus all 6 EPSI items."),
   ("mc", "Why was a chi-square test on gender run first?",
    ["To test H1", "To check the two conditions had similar gender makeup", "To measure attraction", "To compute alpha"], 1,
    "It rules out gender as a confound between groups."),
   ("mc", "The PSI-Scale correlated most strongly with:",
    ["The EPSI", "Tukachinsky's parasocial relationship scales", "Condition", "Nothing"], 1,
    "r = .56–.75, supporting H3."),
   ("tf", "r-alerting-CV mainly evaluates the pattern of correlations rather than their absolute size.", True,
    "That's why higher-than-predicted correlations didn't hurt it."),
  ],
  ("Reinterpreting an old finding",
   """A 2005 study used the short PSI-Scale and found that lonely viewers had higher 'parasocial interaction' with talk-show hosts. A blog post today summarizes it as: 'Lonely people feel talk-show hosts are personally talking to them.'""",
   [("Given this paper's results, how should that finding be reinterpreted?",
     """Because the short PSI-Scale mostly tracks liking and relationship-like involvement (only 1 of 8 items reacted to direct address here, and it correlated .56–.75 with PSR scales), the finding is safer stated as: 'lonely viewers report more liking of, or a stronger one-sided bond with, talk-show hosts.' It doesn't show they feel more in-the-moment mutual awareness. The blog post's claim needs an EPSI-type measure."""),
    ("How confident should we be in that reinterpretation, and why?",
     """Moderately. This is one study, with one performer and small effects, so the authors call their evidence 'preliminary'. But it lines up with earlier findings (PSI-Scale sensitive to liking, moderate PSI–EPSI correlations, separate factors). The cautious move is to treat old PSI-Scale results as being about liking until they're re-tested with EPSI.""")]),
  ["Explain the finding '6 of 6 vs. 3 of 15 items' to a friend in one sentence. Why is it more convincing than the total scores?",
   "Have you ever trusted a headline about 'X causes Y' without checking what was measured? Pick one and check."]),

L(7, "Limitations, and How to Read It Critically",
  "The authors list four limits. A sharp reader adds a few more, without throwing the paper out.",
  [
   ("The authors' own limitations", """
<ol>
<li><b>Self-report</b>: questionnaires have known biases, but they apply equally to all scales. Future work should add thinking-aloud and behavioral measures.</li>
<li><b>Generalizability</b>: MTurk samples look comparable to others, but research on them is still limited. Results did match a Dutch non-student sample (Hartmann & Goldhoorn, 2011).</li>
<li><b>One performer</b>: Amy is female, so men and women might react differently (e.g., wanting to meet her), though random assignment makes that equal across conditions. More importantly, one stimulus risks the <b>language-as-fixed-effect fallacy</b>: treating one example as if it represents all performers. Replicate with many performers.</li>
<li><b>Small effects</b>: front vs. side profile is a mild manipulation. A stronger contrast (looking into the lens vs. back turned) could produce bigger effects.</li>
</ol>
"""),
   ("Extra questions a critical reader might ask", """
<ul>
<li><b>Is the test fair to the PSI-Scale?</b> It was built for long-term involvement with familiar newscasters. Testing it on a stranger after 41 seconds may be outside its intended use. The authors' answer: that's exactly the point, since people use it as a measure of PSI.</li>
<li><b>Who built the winning scale?</b> Tilo Hartmann co-created the EPSI. That's not wrongdoing, and it's common in measurement work, but independent replications matter more.</li>
<li><b>How big is "better"?</b> r = .20 means the manipulation explains about 4% of the variance in EPSI scores. Meaningful for a subtle camera change, but modest.</li>
<li><b>Are closeness scales good stand-ins for PSR?</b> They were used as "loose substitute" measures; that's an assumption, not something the paper proves.</li>
<li><b>The prediction pattern</b>: r-alerting-CV checks ranking, so a measure can "pass" even when most correlations are higher than predicted, as happened here.</li>
<li><b>$0.25 per person</b>: cheap online data raise attention concerns; the timing exclusions partly address that.</li>
</ul>
"""),
   ("Bottom line", """
<p>The paper's conceptual argument (interaction ≠ relationship) is clear and well grounded in the history. Its empirical case for the EPSI is consistent but preliminary. Its biggest contribution is a habit: <b>define the concept, read the items, then choose the measure.</b></p>
"""),
  ],
  ["Authors' limits: self-report, generalizability, single (female) performer, small effects.",
   "Language-as-fixed-effect fallacy: one stimulus can't stand for a whole category.",
   "Critical extras: fairness to the PSI-Scale, author involvement, modest effect size, proxy assumptions.",
   "Verdict: strong conceptual clarification, preliminary empirical support."],
  [("Self-report bias", "Distortions that come from people describing their own experiences (memory, social desirability, interpretation).", "concept"),
   ("Generalizability", "How far findings extend beyond the specific sample, stimulus and setting studied.", "concept"),
   ("Language-as-fixed-effect fallacy", "Treating one stimulus (e.g., one performer) as if it represented a whole class of stimuli.", "concept"),
   ("Replication", "Repeating a study, ideally by other researchers and with new materials, to check whether results hold.", "concept"),
   ("Variance explained (r²)", "The share of differences in one variable accounted for by another; r = .20 → about 4%.", "concept")],
  [("mc", "The 'language-as-fixed-effect fallacy' refers to:",
    ["Using a foreign-language questionnaire", "Treating one stimulus as if it represented a whole category", "Fixing typos in items", "Using too many measures"], 1,
    "One performer (Amy) can't stand for all performers."),
   ("mc", "What stronger manipulation do the authors suggest?",
    ["Longer videos", "Looking into the lens vs. back turned to the camera", "Paying participants more", "Using celebrities"], 1,
    "A bigger contrast should produce bigger effects."),
   ("tf", "Because Amy was female, gender differences could explain the difference between the two conditions.", False,
    "Random assignment made any gender effect equal across conditions; it can't explain between-group differences."),
   ("mc", "An effect of r = .20 means the manipulation explains roughly what share of variance?",
    ["4%", "20%", "40%", "64%"], 0,
    "r² = .04."),
   ("mc", "Which concern relates to who wrote the paper?",
    ["One co-author also co-created the EPSI-Scale, so independent replication matters", "The authors were students", "The journal is unknown", "No authors are named"], 0,
    "Not misconduct, but a reason to value independent replication."),
  ],
  ("Write the reviewer's report",
   """Imagine you're a peer reviewer. The journal asks for (1) the paper's main contribution in two sentences and (2) the one additional study you'd require before anyone treats the EPSI as the field's standard measure.""",
   [("State the main contribution in two sentences.",
     """It separates parasocial interaction (in-the-moment felt mutual awareness during viewing) from parasocial relationship (a lasting one-sided bond) and shows the field's most popular 'PSI' measure behaves more like a liking or relationship measure. In an experiment manipulating eye contact, the EPSI reacted item by item and fit a predicted correlation pattern, while most PSI-Scale items did not."""),
    ("Propose the one follow-up study and justify it.",
     """A multi-performer replication by an independent team: e.g., 12 performers varying in gender, age and familiarity (strangers vs. known creators), with a strong manipulation (lens vs. back turned), plus a behavioral or think-aloud measure. It addresses the single-stimulus fallacy, the small effects, self-report limits and author involvement at once, and tests whether the PSI-Scale gains sensitivity with familiar performers.""")]),
  ["Write the paper's main claim in one sentence, then one sentence on its biggest weakness. Can you hold both at once?",
   "Use the 'define, read the items, then choose' habit on one measurement you rely on this week."]),
]

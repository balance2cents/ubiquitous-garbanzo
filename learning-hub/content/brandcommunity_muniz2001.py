from _dsl import L

GLANCE = {
    "citation": "Muniz, A. M., Jr., & O’Guinn, T. C. (2001). Brand community. Journal of Consumer Research, 27(4), 412–432. https://doi.org/10.1086/319618",
    "question": "Can a real community form around a mass-produced brand, or is commerce exactly what destroyed community?",
    "answer": "Yes, it can. Owners of Saab, Macintosh and Ford Bronco showed the three classic markers of community: 'we-ness' (consciousness of kind), shared rituals and traditions, and moral responsibility to each other. These are commercial, media-shaped and limited-commitment communities, but real ones, and they help co-create what the brand means.",
    "method": "Ethnography: 12 months of interviews and observation with households in a small Midwestern neighborhood, then Saab and Mac clubs, a Saab dealership, and analysis of 50+ fan-made websites (300+ pages).",
    "numbers": [
        ["3", "markers of community: consciousness of kind, rituals & traditions, moral responsibility"],
        ["3", "brands studied in depth: Saab, Macintosh, Ford Bronco"],
        ["100+", "hours of interviews and observation in the neighborhood phase"],
        ["50+", "user-made web sites analyzed (no corporate sites)"],
        ["2001", "published: the founding paper of brand-community research"],
    ],
    "verdict": "A foundational, highly cited paper that coined 'brand community' and still explains fandoms, from Apple to K-pop. As qualitative work it shows what exists and how it works, not how common or strong it is, and its sample (affluent, mostly white, cars and computers, pre-social media) is narrow.",
}

LECTURES = [

L(1, "The Big Picture: Is Community Dead?",
  "Sociologists blamed commerce for killing community. This paper finds community growing around brands themselves.",
  [
   ("The 'community lost' story", """
<p>Since the 19th century, social theorists have told a grand narrative: modern, commercial, urban <b>society</b> replaced warm, traditional <b>community</b>. Ferdinand <b>Tönnies</b> (1887) contrasted <b>Gemeinschaft</b> (community: familial, emotional, customary) with <b>Gesellschaft</b> (society: contractual, individualistic, rational). Branded goods and mass advertising became symbols of that loss: the individual consumer replaced the communal citizen.</p>
<p>Muniz and O'Guinn flip the question: what if community forms <i>around</i> brands?</p>
"""),
   ("The definition", """
<p>A <b>brand community</b> is "a specialized, non-geographically bound community, based on a structured set of social relations among admirers of a brand." Specialized because a branded product sits at its center; not geographic because media connect members across distance.</p>
<p>It rests on Benedict Anderson's idea of the <b>imagined community</b>: any community bigger than a village depends on members imagining many others like them whom they'll never meet. Mass media made brands national, and so made brand communities possible.</p>
"""),
   ("Three markers of any community", """
<ol>
<li><b>Consciousness of kind</b>: the felt connection to other members and the sense of being different from outsiders. A "shared knowing of belonging," more than shared attitudes. The most important marker.</li>
<li><b>Shared rituals and traditions</b>: practices that keep the community's history, culture and identity alive.</li>
<li><b>Moral responsibility</b>: a felt duty toward the community and its members, which produces collective action when the community is threatened.</li>
</ol>
"""),
   ("What brand communities are not", """
<ul>
<li>Not <b>subcultures</b> (like punk) that oppose mainstream culture; brand communities embrace it.</li>
<li>Not quite <b>Harley-Davidson's outlaw subculture</b>, which is marginal and quasi-religious.</li>
<li>Closer to <b>communities of limited liability</b> (Janowitz): voluntary, partial urban neighborhoods.</li>
<li>More stable and committed than Maffesoli's fleeting <b>neo-tribes</b>.</li>
<li>Explicitly <b>commercial</b>, and aware of it.</li>
</ul>
"""),
  ],
  ["The 'community lost' narrative blamed commerce and brands.",
   "Brand community = specialized, non-geographic community of brand admirers.",
   "Built on imagined community (Anderson): you picture unmet fellow members.",
   "Three markers: consciousness of kind, rituals & traditions, moral responsibility.",
   "Unlike subcultures, brand communities embrace the mainstream and know they're commercial."],
  [("Brand community", "A specialized, non-geographically bound community based on social relations among admirers of a brand.", "concept"),
   ("Gemeinschaft vs. Gesellschaft", "Tönnies's contrast between close, traditional community and impersonal, contractual society.", "concept"),
   ("Imagined community", "Anderson's idea that large communities exist because members imagine many like-minded others they'll never meet.", "concept"),
   ("Consciousness of kind", "Members' felt connection to each other and sense of difference from non-members.", "concept"),
   ("Community of limited liability", "A voluntary community with partial, narrowly defined commitment, like an urban neighborhood.", "concept"),
   ("Neo-tribe", "Maffesoli's fluid, temporary social groupings that form and dissolve around shared interests.", "concept"),
   ("Muniz and O'Guinn", "Albert Muniz Jr. and Thomas O'Guinn, who coined 'brand community' in 2001.", "person")],
  [("mc", "Which is the MOST important marker of community, according to the paper?",
    ["Rituals and traditions", "Consciousness of kind", "Moral responsibility", "Shared geography"], 1,
    "The intrinsic connection among members."),
   ("tf", "Brand communities must be geographically close to count as communities.", False,
    "They're explicitly non-geographically bound."),
   ("mc", "How do brand communities differ from subcultures like punk?",
    ["They're smaller", "They embrace rather than oppose mainstream culture", "They have no rituals", "They reject brands"], 1,
    "Subcultures reinterpret symbols in opposition to the majority."),
   ("mc", "An 'imagined community' depends on:",
    ["Face-to-face contact", "Members imagining many unmet others like them", "Government", "Religion only"], 1,
    "Anderson's concept."),
  ],
  ("Is a fandom a community?",
   """A friend says: "K-pop fandoms aren't real communities, they're just marketing. People are buying albums from a company.\"""",
   [("Use the three markers to argue whether a K-pop fandom is a brand community.",
     """Consciousness of kind: fans call each other by a fandom name, feel connected to unmet fans worldwide, and feel different from other fandoms. Rituals and traditions: fan chants, streaming parties, anniversaries, lightsticks, retelling debut stories. Moral responsibility: helping new fans learn the group's history, organizing streaming goals, defending members from attacks, charity drives in the idol's name. All three markers are present, so by this paper's criteria it's a brand community, commercial but real."""),
    ("How would Muniz and O'Guinn answer the 'it's just marketing' objection?",
     """Community has never existed completely outside exchange; people have always bought, worn and displayed things to belong. Being commercial and self-aware about it doesn't make the bonds fake. Members actively shape what the 'brand' (the group) means, sometimes against the company.""")]),
  ["Which brand or fandom do you feel part of? Which of the three markers do you see in it?",
   "Do you agree that commercial communities can be 'real'? What would make one fake?"]),

L(2, "How They Studied It: Ethnography",
  "Not a survey: a year of interviews and observation, starting in one ordinary neighborhood.",
  [
   ("A deliberately conservative start", """
<p>The researchers began where brand community should be <i>least</i> visible: everyday life in one ordinary neighborhood, "<b>Fairlawn</b>" (14 homes, in a Midwestern town called "Bloomingdale"; both are pseudonyms). Four households took part for 2 to 6 months each, interviewed 2 to 4 times a month over <b>12 months</b>: more than 100 hours of interviews and observation.</p>
<p>They found five of nine household members belonged to at least one brand community. Saab, Macintosh and Ford Bronco stood out, with hints of others (Michelin, Zippo, Coca-Cola, Star Trek, The X-Files).</p>
"""),
   ("Branching out", """
<ul>
<li><b>Community sites</b>: Mac user groups (the older MacUsers' Group, and student MacWarriors), the local Saab dealer (Smith Motors), and the Midwest Saab Club, with group and individual interviews.</li>
<li><b>Online</b>: more than 50 user-made websites and 300+ pages about Saab, Mac and Bronco, excluding corporate sites.</li>
</ul>
<p>Analysis was <b>iterative</b>: interpret, collect more, challenge interpretations, refine until "interpretive convergence."</p>
"""),
   ("An unusual detail", """
<p>The second author (O'Guinn) was himself an <b>informant</b>, a member of one of the communities, while the first author was a <b>non-participant observer</b>. The authors present this insider-outsider tension as a strength.</p>
"""),
  ],
  ["Ethnography: long-term interviews and observation in natural settings.",
   "Started in one neighborhood, then clubs, a dealership and fan websites.",
   "Five of nine household members belonged to a brand community.",
   "Iterative interpretation until themes held up.",
   "One author was also an informant."],
  [("Ethnography", "A qualitative method of studying people's culture through extended observation and interviews in their natural settings.", "concept"),
   ("Informant", "A participant who provides insider knowledge in qualitative research.", "concept"),
   ("Non-participant observer", "A researcher who observes a group without being a member.", "concept"),
   ("Computer-mediated communication (CMC)", "Communication through digital networks, such as websites and forums.", "concept"),
   ("Interpretive convergence", "The point in qualitative analysis where interpretations consistently fit the data.", "concept")],
  [("mc", "Why did the researchers start in an ordinary neighborhood?",
    ["It was cheaper", "It was the least likely place to see brand community, a conservative test", "Brands paid for it", "Clubs refused access"], 1,
    "Finding it there makes the case stronger."),
   ("tf", "The online analysis included official corporate brand websites.", False,
    "Only user-made and club pages."),
   ("mc", "Which brands formed the core of the study?",
    ["Harley, Jeep, Coca-Cola", "Saab, Macintosh, Ford Bronco", "Nike, Apple, Starbucks", "Volvo, IBM, Suzuki"], 1,
    "Volvo, IBM/Microsoft and Suzuki appear as opponents."),
   ("tf", "One of the authors was a member of a community being studied.", True,
    "O'Guinn served as an informant."),
  ],
  ("Plan a fandom ethnography",
   """You want to study a K-pop fandom the way this paper studied Saab owners.""",
   [("Describe your fieldwork plan in four steps.",
     """1) Start with a few ordinary fans in your own circle and interview them repeatedly over months about daily fan life. 2) Follow them outward to fan clubs, cupsleeve events, concerts and dance covers, observing and interviewing. 3) Analyze fan-made spaces (Discord servers, fan accounts, translation pages), not the agency's official channels. 4) Interpret iteratively, testing early themes against new data until they hold."""),
    ("What's one risk of being a fan yourself while doing this, and one benefit?",
     """Risk: you may idealize the community or miss what outsiders would notice. Benefit: access and insider understanding of rituals and slang. The paper handled this by pairing an insider with a non-member observer.""")]),
  ["Why might a survey miss things an ethnography catches (and vice versa)?",
   "Where would you start observing a brand community you know?"]),

L(3, "Consciousness of Kind: 'Saabers' and 'Mac People'",
  "The link matters more than the thing: members feel bonded to each other through the brand.",
  [
   ("We-ness and the triangle", """
<p>Members feel connected to the brand, but <b>more strongly to each other</b>: they "sort of know each other" without having met. The key structure is a <b>triangle</b> (consumer–brand–consumer), not a dyad. Cova: "the link is more important than the thing." Members talk about "Saab spirit," "Saabers," "the cult of Macintosh," and pages "for the rest of us."</p>
<p>It reaches across geography: the Saab club proudly passed around a letter from a 16-year-old Italian fan who couldn't even drive yet. Website guestbooks listed hundreds of visitors worldwide.</p>
"""),
   ("Legitimacy", """
<p>Communities separate <b>true members</b> from those using the brand "for the wrong reasons." Saab veterans scorned 1980s "yuppies" ("SNAABs") who bought for trendiness; a 17-year-old with a restored 1973 Bronco looked down on "preppy guys" driving new ones because "they are in right now."</p>
<p>This creates tension with marketers: a small loyal core may want to keep newcomers out, while the company wants growth.</p>
<p>The Mac community showed no legitimacy tests, possibly because Macs weren't trendy then, the brand was threatened and couldn't afford to lose anyone, the community valued being democratic, or it was simply too cohesive to need them.</p>
"""),
   ("Oppositional brand loyalty", """
<p>Defining yourself by what you're <i>not</i>:</p>
<ul>
<li><b>Mac vs. Microsoft/PC</b>: Bill Gates drawn with devil horns ("Save us from the Gates of Hell"), "Win95 = Mac 1984," and "IBM people wore suits and voted for Reagan; Apple people wore jeans and didn't." An enemy strengthens cohesion.</li>
<li><b>Saab vs. Volvo</b>: both Swedish and safe, but "Volvo makes tractors; Saab makes jet fighters." Safe doesn't have to mean dull.</li>
<li><b>Bronco</b>: milder, aimed at "fake" small Japanese SUVs, while respecting other "legitimate" 4×4s like Jeep.</li>
</ul>
<p>Strong communities even provoke counter-communities, like the anti-Mac "<b>Team MacSuck</b>."</p>
"""),
   ("Self-aware commercialism", """
<p>Members know they're bonding over a mass-produced product and joke about it ("it may sound kind of strange, but…"), sometimes defensively ("some people really like the Cubs, nobody thinks that's strange"). They see brand communities as fairly open and democratic, though not free of social class.</p>
"""),
  ],
  ["Consumer–brand–consumer triangle: the bond between members matters most.",
   "Legitimacy: 'real' members vs. those in it for the wrong reasons.",
   "Oppositional brand loyalty: identity through a rival (Mac vs. PC, Saab vs. Volvo).",
   "Threat increases cohesion; strong communities provoke counter-communities.",
   "Members are self-aware about the commercial nature of their bond."],
  [("Legitimacy (brand community)", "The process of distinguishing true members from those using the brand for the wrong reasons.", "concept"),
   ("Oppositional brand loyalty", "Defining the brand and the community through opposition to a competing brand.", "concept"),
   ("Consumer-brand-consumer triad", "The idea that brand relationships are social, linking consumers to each other through the brand.", "concept"),
   ("Cultural capital", "Knowledge and taste that signal status within a group (Bourdieu), such as knowing brand history.", "concept")],
  [("mc", "'The link is more important than the thing' means:",
    ["The product doesn't matter", "The bonds between members matter more than the product itself", "Links on websites", "Price is key"], 1,
    "Cova's phrase about the social triangle."),
   ("mc", "Saab owners scorning 1980s 'yuppies' illustrates:",
    ["Moral responsibility", "Legitimacy", "Rituals", "Brand equity"], 1,
    "Members buying for the wrong reasons."),
   ("tf", "The Mac community applied strict legitimacy tests to newcomers.", False,
    "No legitimacy tests were found among Mac users."),
   ("mc", "'Volvo makes tractors; Saab makes jet fighters' is an example of:",
    ["Oppositional brand loyalty", "Brand stories about safety", "Assisting members", "Imagined community"], 0,
    "Defining Saab against Volvo."),
   ("tf", "Strong brand communities can provoke counter-communities, like Team MacSuck.", True,
    "A community of Mac haters."),
  ],
  ("Fandom wars",
   """Two rival fandoms constantly fight online, and a newer fan is told she's 'not a real fan' because she only knows the latest songs.""",
   [("Which consciousness-of-kind processes do you see?",
     """Oppositional brand loyalty: the fandom defines itself partly against the rival fandom, and the conflict strengthens internal cohesion. Legitimacy: older fans gatekeep newer ones based on knowing the history ('real' vs. trend-following fans), just like Saab veterans and the 'yuppies'."""),
    ("What does the paper suggest about the business risk of gatekeeping?",
     """A loyal core may define success differently from the company: they want the community to stay pure, while the agency needs growth. Hostility to newcomers can scare off exactly the new fans the brand depends on, unless, like the Mac community under threat, the fandom realizes it can't afford to lose people.""")]),
  ["What rival defines your favorite brand or fandom? Would the community be weaker without it?",
   "Have you ever been treated as a 'not real' fan, or done it to someone else?"]),

L(4, "Rituals, Traditions and Moral Responsibility",
  "Flashing headlights at other Saabs, retelling the 'saved my life' story, and stopping only for broken-down Saabs.",
  [
   ("Rituals and traditions", """
<ul>
<li><b>Greeting rituals</b>: Saab drivers flash headlights, honk or wave at other Saabs. Members admit it's a bit strange but "you just do" it. Each greeting reaffirms consciousness of kind.</li>
<li><b>Celebrating brand history</b>: Saab's aircraft origins ("they were building PLANES"), the Mac's January 24, 1984 launch, the Bronco as an early SUV. Knowing the history is <b>cultural capital</b> that marks true members.</li>
<li><b>Sharing brand stories</b>, told again and again, with listeners reacting as if new: the <b>odyssey</b> (cross-country trips, sleeping in the car), the <b>"saved my life"</b> crash story, the <b>"magic cavern"</b> (fitting a whole carpet into a small sedan), "Bronco Days," and "Mac immunity" during PC virus outbreaks.</li>
<li><b>Commercial texts as shared symbols</b>: old logos (the Mac "bomb" icon for bad news), ad slogans ("For the rest of us") that become insider language.</li>
</ul>
"""),
   ("Contested ownership of the brand", """
<p>Members feel the brand belongs to <b>them</b> as much as to the company. Saab fans worried about GM's takeover ("pre-GM Saab"); Mac fans blamed CEO John Sculley for making Apple "too corporate." Their loyalty is discriminating and critical: one Mac user argued blind loyalty had made Apple complacent. Members expect companies to be "good and faithful stewards" of <i>their</i> brand. Meaning is <b>co-created</b> by consumers and marketers.</p>
"""),
   ("Moral responsibility", """
<p>Limited but real:</p>
<ul>
<li><b>Integrating and retaining members</b>: a switcher to PC was called a "Mac turncoat"; leaving Saab "betrayed the brotherhood"; websites rehearse reasons to stay.</li>
<li><b>Assisting in use of the brand</b>: recovering a fellow Mac user's broken hard drive; Saab drivers stopping only for broken-down <i>Saabs</i>; sharing dealers, parts and tips, often more trusted than marketer information.</li>
</ul>
<p>Help beyond the brand (babysitting, yard work) was rare. These are <b>communities of limited liability</b>.</p>
"""),
  ],
  ["Rituals: greetings, celebrating brand history, retelling brand stories.",
   "Brand history knowledge = cultural capital.",
   "Members feel they co-own the brand and criticize the company.",
   "Moral responsibility: keeping members loyal and helping with the brand.",
   "Commitment is real but limited to the brand domain."],
  [("Ritual", "A repeated, scripted practice that reproduces a group's shared meaning and identity.", "concept"),
   ("Brand story", "A narrative about experiences with the brand, retold within the community to share values.", "concept"),
   ("Co-creation of brand meaning", "Consumers and marketers jointly shaping what a brand stands for.", "concept"),
   ("Contested brand ownership", "Consumers' feeling that the brand belongs to them as much as to the company.", "concept"),
   ("Moral responsibility (community)", "A felt duty toward the community and its members, e.g., retaining and helping them.", "concept")],
  [("mc", "Saab drivers flashing headlights at each other is an example of:",
    ["Legitimacy", "A greeting ritual", "Oppositional loyalty", "Assisting in use"], 1,
    "It reaffirms consciousness of kind."),
   ("mc", "Which is a 'magic cavern' story?",
    ["Surviving a crash", "Fitting surprisingly large cargo into a small Saab", "Driving cross-country", "Avoiding viruses"], 1,
    "The carpet in the sedan."),
   ("tf", "Brand community members were uncritical of the companies behind their brands.", False,
    "They criticized GM's ownership of Saab and Apple under Sculley."),
   ("mc", "Stopping to help only broken-down Saabs illustrates:",
    ["Moral responsibility within limits", "Brand history", "Advertising", "Legitimacy tests"], 0,
    "A limited, specialized duty to fellow members."),
   ("tf", "Members commonly helped each other with non-brand tasks like babysitting.", False,
    "That was rare; responsibility is limited."),
  ],
  ("Your fandom's rituals",
   """Think of a fandom or brand community you know well.""",
   [("Identify one greeting ritual, one piece of 'sacred' history, one recurring story, and one act of moral responsibility.",
     """Example (K-pop): greeting ritual = using the fandom's greeting phrase or lightstick waves at concerts; sacred history = debut date and early struggles; recurring story = the comeback that 'saved' the group or a member's touching speech; moral responsibility = welcoming new fans with guides, organizing streaming, defending members, charity in the idol's name."""),
    ("Where does the company try to own these rituals, and where do fans resist?",
     """Agencies sell official lightsticks, run official fan clubs and anniversaries (like Saab's corporate community pages). Fans resist when decisions seem to betray 'their' group: protesting member treatment, criticizing concept changes or contracts, insisting they know the group better than the company, as Saab owners did with GM.""")]),
  ["Which brand story do you retell? Why do you think you keep telling it?",
   "Have you ever felt a company didn't deserve the brand you love?"]),

L(5, "Implications, and Reading It Critically",
  "Brand communities build equity and loyalty, but they can also turn on the brand. And the evidence base is narrow.",
  [
   ("For marketers", """
<ul>
<li>Brands are <b>social objects</b>, co-created by consumers: think consumer–brand–consumer, not consumer–brand.</li>
<li>Communities raise all four parts of <b>brand equity</b> (Aaker): perceived quality, loyalty, awareness and associations.</li>
<li>They do relationship-marketing work for free: sharing information, preserving history, helping users, pressuring members to stay.</li>
<li>Risks: a strong community can collectively reject product changes and spread that rejection (Saab fans and new models); rumors spread fast online; competitors can watch; a fiercely proud community can also signal a <b>marginal, low-share</b> brand.</li>
</ul>
"""),
   ("Are brand communities good?", """
<p>The authors' answer: mostly yes. Communities give consumers <b>agency</b> (a collective voice), <b>information</b>, and social and emotional benefits; one stepfather used the Bronco community to bond with his stepson. They reject the critics' view that commercial community is fake: "When and where has community membership existed completely outside exchange?" They concede communities also exert social control.</p>
"""),
   ("Limits to keep in mind", """
<ul>
<li><b>Qualitative</b>: shows existence and mechanisms, not prevalence or strength. No numbers on how many consumers form such communities.</li>
<li><b>Narrow sample</b>: affluent, mostly white Midwestern households; cars and computers (gendered, public products).</li>
<li><b>Threatened, low-share brands</b> (Saab, Mac at the time) may show community most vividly; the authors argue (without data) it also exists, more subtly, around giants like Coca-Cola.</li>
<li><b>Insider author</b>: a strength for access, a risk for objectivity.</li>
<li><b>2001</b>: pre-social media. Today's brand communities run on Instagram, Discord and Weverse, often heavily managed by companies.</li>
<li>The authors are openly optimistic; critics would stress free fan labor that profits shareholders (they acknowledge this briefly).</li>
</ul>
"""),
   ("Bridge to your Media shelf", """
<p>K-pop fandoms are textbook brand communities, and the other papers explain the individual layer: parasocial relationships with idols (meta-analysis), idols' self-presentation and ads (K-pop paper), comeback loyalty (livestream paper), and how fans keep supporting idols after scandals (moral decoupling).</p>
"""),
  ],
  ["Brands are social objects; communities boost all four parts of brand equity.",
   "Communities can also reject changes, spread rumors and signal marginality.",
   "Authors see brand communities as real and mostly good, with some social control.",
   "Qualitative, narrow, pre-social-media evidence: strong on 'how', weak on 'how much'.",
   "K-pop fandoms are modern brand communities."],
  [("Brand equity (Aaker)", "The value a brand adds, built from perceived quality, loyalty, awareness and associations.", "concept"),
   ("Relationship marketing", "Marketing focused on long-term customer relationships rather than single transactions.", "concept"),
   ("Lead users", "Highly engaged users whose needs run ahead of the market, useful for innovation.", "concept"),
   ("Free fan labor", "Unpaid work by fans (promotion, support, content) that creates value for companies.", "concept")],
  [("mc", "Which risk of strong brand communities do the authors mention?",
    ["They never buy", "They can collectively reject product changes and spread the rejection", "They're too small to matter", "They hate history"], 1,
    "E.g., Saab owners and new models."),
   ("tf", "The study shows how common brand communities are in the population.", False,
    "It's qualitative: existence and mechanisms, not prevalence."),
   ("mc", "Brand communities affect which components of brand equity?",
    ["Only awareness", "All four: quality, loyalty, awareness, associations", "Only price", "None"], 1,
    "Aaker's four components."),
   ("tf", "The authors argue community has always involved some form of exchange.", True,
    "Their reply to critics who call commercial community fake."),
  ],
  ("Advise an agency",
   """A K-pop agency wants to 'build community' around its new group and asks how to apply this paper.""",
   [("Give three concrete recommendations grounded in the paper.",
     """1) Feed shared history and stories: release behind-the-scenes origin material and milestones fans can retell (rituals & traditions). 2) Support fan-made spaces and translators rather than replacing them with only official channels, since members trust peer information and feel they co-own the brand. 3) Give the fandom ways to welcome and help newcomers (guides, mentoring roles), turning moral responsibility into retention."""),
    ("What warning would you give?",
     """A strong fandom can turn on the agency if decisions betray 'their' group (member treatment, concept changes, contracts) and will organize fast online. Treat them as stakeholders, not just customers. And don't romanticize unpaid fan labor; fans increasingly notice when they're being exploited.""")]),
  ["Is a fandom's unpaid work (streaming, promoting) community, exploitation, or both?",
   "Pick a brand with a big community today. How has social media changed the three markers?"]),
]

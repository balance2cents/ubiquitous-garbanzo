#!/usr/bin/env python3
"""Build course JSON files for the Commonplace hub.

Usage: python3 build.py   (writes courses/<id>.json)
Each course is a Python module set in content/ using the L() DSL.
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "content"))

COURSES = [
    {
        "id": "strategic-thinking",
        "title": "Strategic Thinking Skills",
        "category": "business",
        "subtopic": "Professional · Thinking Skills",
        "professor": "Stanley K. Ridgley",
        "institution": "Drexel University",
        "courseNo": "5913",
        "year": 2012,
        "color": "#B5722A",
        "blurb": "How the best strategic minds in history, from Sun Tzu to Steve Jobs, think, and how to turn their tools (SWOT, blue ocean, game theory, scenarios) into habits.",
        "modules": ["st_01_06", "st_07_12", "st_13_18", "st_19_24"],
    },
    {
        "id": "psi-dibble-2016",
        "kind": "paper",
        "title": "Parasocial Interaction and Parasocial Relationship",
        "category": "media",
        "subtopic": "Parasocial research",
        "professor": "Dibble, Hartmann & Rosaen",
        "institution": "Human Communication Research",
        "courseNo": "HCR 42(1)",
        "year": 2016,
        "doi": "https://doi.org/10.1111/hcre.12063",
        "color": "#8A4C7D",
        "blurb": "Why feeling that a YouTuber is talking to you (parasocial interaction) is not the same as feeling you know them (parasocial relationship), and why the field's most popular scale may measure the wrong one.",
        "modules": ["psi_dibble2016"],
        "glance_module": "psi_dibble2016",
    },
    {
        "id": "psr-meta-2020", "kind": "paper", "title": 'Antecedents and Effects of Parasocial Relationships', "category": "media", "subtopic": 'Parasocial research · Meta-analysis',
        "professor": 'Tukachinsky, Walter & Saucier', "institution": 'Journal of Communication', "courseNo": "2020", "year": 2020,
        "doi": "https://doi.org/10.1093/joc/jqaa034", "color": "#B4325A", "blurb": "Forty years and 120 studies on who forms 'fake friendships' with media figures, what drives them, and how they persuade. Spoiler: it's not about loneliness.",
        "modules": ["psrmeta_tukachinsky2020"], "glance_module": "psrmeta_tukachinsky2020",
    },
    {
        "id": "kpop-ads-2024", "kind": "paper", "title": 'K-pop Idols, Self-Presentation and Paid Ads', "category": "media", "subtopic": 'Fans & idols',
        "professor": 'Peinado & Shim', "institution": 'Computers in Human Behavior', "courseNo": "2024", "year": 2024,
        "doi": "https://doi.org/10.1016/j.chb.2024.108414", "color": "#B4325A", "blurb": 'How idols mix work posts, everyday-life posts and sponsored content on Instagram, and why paid ads cost them fan closeness and likes.',
        "modules": ["kpop_peinado2024"], "glance_module": "kpop_peinado2024",
    },
    {
        "id": "comeback-2022", "kind": "paper", "title": 'Comeback K-pop Performers and Live Streams', "category": "media", "subtopic": 'Fans & idols',
        "professor": 'Ma, Song, Zhou, Chong & Xiong', "institution": 'Frontiers in Psychology', "courseNo": "2022", "year": 2022,
        "doi": "https://doi.org/10.3389/fpsyg.2022.865698", "color": "#B4325A", "blurb": 'What makes fans attached, loyal and willing to pay when former idols return on their own through live streams. Being good now beats nostalgia.',
        "modules": ["comeback_ma2022"], "glance_module": "comeback_ma2022",
    },
    {
        "id": "moral-decoupling-2013", "kind": "paper", "title": 'Moral Decoupling: Admire and Admonish', "category": "media", "subtopic": 'Celebrity scandals',
        "professor": 'Bhattacharjee, Berman & Reed', "institution": 'Journal of Consumer Research', "courseNo": "2013", "year": 2013,
        "doi": "https://doi.org/10.1086/667786", "color": "#B4325A", "blurb": "How fans keep supporting stars after scandals without excusing them: 'terrible person, great performer'.",
        "modules": ["moraldecoupling_bhattacharjee2013"], "glance_module": "moraldecoupling_bhattacharjee2013",
    },
    {
        "id": "brand-community-2001", "kind": "paper", "title": 'Brand Community', "category": "media", "subtopic": 'Brands & fandom',
        "professor": 'Muniz & O’Guinn', "institution": 'Journal of Consumer Research', "courseNo": "2001", "year": 2001,
        "doi": "https://doi.org/10.1086/319618", "color": "#B4325A", "blurb": 'The founding paper on communities built around brands (Saab, Mac, Bronco): the template for every modern fandom.',
        "modules": ["brandcommunity_muniz2001"], "glance_module": "brandcommunity_muniz2001",
    },
]

def main():
    os.makedirs(os.path.join(HERE, "courses"), exist_ok=True)
    for c in COURSES:
        lectures = []
        for m in c["modules"]:
            lectures += __import__(m).LECTURES
        lectures.sort(key=lambda l: l["n"])
        assert [l["n"] for l in lectures] == list(range(1, len(lectures) + 1)), "lecture numbering gap"
        for l in lectures:
            for q in l["quiz"]:
                assert 0 <= q["answer"] < len(q["options"]), q["id"]
        out = {k: v for k, v in c.items() if k not in ("modules", "glance_module")}
        if c.get("glance_module"):
            out["glance"] = __import__(c["glance_module"]).GLANCE
        out["lectures"] = lectures
        path = os.path.join(HERE, "courses", c["id"] + ".json")
        with open(path, "w", encoding="utf-8") as f:
            json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
        nq = sum(len(l["quiz"]) for l in lectures)
        nt = sum(len(l["terms"]) for l in lectures)
        print(f"{c['id']}: {len(lectures)} lectures, {nq} quiz Qs, {nt} terms, {os.path.getsize(path)//1024} KB")

if __name__ == "__main__":
    main()

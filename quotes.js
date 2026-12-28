// HegelGPT quote corpus.
//
// Each entry has:
//   id    - stable identifier, also used as the key in vectors.js
//   work  - the work name displayed with the quote
//   text  - the English passage shown to the visitor
//   match - hidden retrieval context (situations/themes) used only by the
//           local embedding model and the keyword fallback; never rendered.
//
// After editing this file, regenerate vectors.js with:
//   npm install && npm run build:vectors
// (See README.md and tools/build-embeddings.mjs.)

export const QUOTES = [
  {
    "id": "phen-01",
    "work": "The Phenomenology of Spirit",
    "text": "The truth is the whole. The whole, however, is merely the essential nature reaching its completeness through the process of its own development.",
    "match": "Wanting the full picture instead of a quick answer; truth or healing that only makes sense as a whole over time; personal growth, long projects, patience with a process; philosophy, knowledge, life direction; my life feels like it has no story or direction, feeling lost, life doesn't make sense, wanting a meaningful narrative."
  },
  {
    "id": "phen-02",
    "work": "The Phenomenology of Spirit",
    "text": "But the life of mind is not one that shuns death, and keeps clear of destruction; it endures its death and in death maintains its being. It only wins to its truth when it finds itself in utter desolation.",
    "match": "Grief, depression, rock bottom, loss, surviving trauma, resilience, facing a hard truth, growth through suffering, endurance, dark times, staying alive through despair."
  },
  {
    "id": "phen-03",
    "work": "The Phenomenology of Spirit",
    "text": "What we are “familiar with” is not intelligently known, just for the reason that it is “familiar.”",
    "match": "Taking things for granted, assumptions, everyday familiarity, not really understanding something you know well, close relationships, routines, studying, critical thinking, overlooking the obvious."
  },
  {
    "id": "phen-04",
    "work": "The Phenomenology of Spirit",
    "text": "In this way truth is the bacchanalian revel, where not a soul is sober; and because every member no sooner gets detached than it eo ipso collapses straightway, the revel is just as much a state of transparent unbroken calm.",
    "match": "Chaotic life, partying, energy, contradiction, everything in flux, intensity and calm, paradox, complexity of reality, excitement and hangover, vibrant social world, wild creativity."
  },
  {
    "id": "phen-05",
    "work": "The Phenomenology of Spirit",
    "text": "The force of mind is only as great as its expression; its depth only as deep as its power to expand and lose itself when spending and giving out its substance.",
    "match": "Self-expression, creativity, writing, art, speaking up in a meeting, opening up emotionally, being vulnerable, hiding your feelings, potential, wanting to be understood, showing your work, risking being seen; fear of public speaking, stage fright, fear of being judged while speaking."
  },
  {
    "id": "phen-06",
    "work": "The Phenomenology of Spirit",
    "text": "Self-consciousness exists in itself and for itself, in that, and by the fact that it exists for another self-consciousness; that is to say, it is only by being acknowledged or “recognised.”",
    "match": "Wanting recognition, validation, respect, or fame; feeling ignored or invisible, including in your friend group; your boss takes credit for your work or ideas; a coworker or friend gets the promotion or success you wanted; a best friend gets engaged or married before you and you feel left behind; jealousy and envy; comparing yourself to others on social media, scrolling Instagram, wanting likes and validation, FOMO, feeling behind your peers; celebrity worship, fandom, idols, why we admire famous people; not being acknowledged for who you are; needing to matter; being overlooked; stage fright and fear of being judged; feeling like you don't deserve success."
  },
  {
    "id": "phen-07",
    "work": "The Phenomenology of Spirit",
    "text": "Self-consciousness attains its satisfaction only in another self-consciousness.",
    "match": "Love, friendship, loneliness, fear of being alone forever, fear of never finding love, abandonment, wanting a partner, mutual connection, being seen by another person, romance, belonging, relationships, feeling left out by friends, needing someone who understands you."
  },
  {
    "id": "phen-08",
    "work": "The Phenomenology of Spirit",
    "text": "The truth of the independent consciousness is accordingly the consciousness of the bondsman.",
    "match": "Power dynamics, boss and employee, a boss who takes credit for your work, a coworker getting the promotion you wanted, office politics, envy and competition, control, domination, dependence, toxic relationship, who is really in charge, privilege, servitude, masters and servants, inequality, being under someone's thumb."
  },
  {
    "id": "phen-09",
    "work": "The Phenomenology of Spirit",
    "text": "Through work and labour, however, this consciousness of the bondsman comes to itself.",
    "match": "Work, job, labor, building something, craft, independence through work, finding yourself through effort, discipline, purpose at work, chores, career, earning your own place; losing your job, being fired or laid off, unemployment, a career crisis, wondering what to do with your life; starting a business or building something of your own."
  },
  {
    "id": "phen-10",
    "work": "The Phenomenology of Spirit",
    "text": "Thus precisely in labour where there seemed to be merely some outsider's mind and ideas involved, the bondsman becomes aware, through this re-discovery of himself by himself, of having and being a “mind of his own.”",
    "match": "Work giving you identity and self-respect, feeling like a cog in a machine, being used at work, not getting credit for your work, feeling invisible on the job, pride in craft, discovering your own mind through making things, realizing your own ideas."
  },
  {
    "id": "phen-11",
    "work": "The Phenomenology of Spirit",
    "text": "Stoicism, on the other hand, is the freedom which ever comes directly out of that sphere, and returns back into the pure universality of thought.",
    "match": "Staying calm under pressure, inner freedom, controlling your reactions, difficult circumstances, oppression, emotional detachment, self-control, worrying about things you cannot control, Stoicism; caring too much about what other people think, people-pleasing, needing approval, fear of judgment, staying calm when criticized."
  },
  {
    "id": "phen-12",
    "work": "The Phenomenology of Spirit",
    "text": "Hence the Unhappy Consciousness, the Alienated Soul which is the consciousness of self as a divided nature, a doubled and merely contradictory being.",
    "match": "Inner conflict, feeling torn, anxiety, depression, self-hatred, divided self, contradictory feelings, impostor syndrome, not knowing what you want, alienation from yourself, being at war with yourself; self-sabotage in relationships, pushing people away, fear of intimacy, inner conflict about love."
  },
  {
    "id": "phen-13",
    "work": "The Phenomenology of Spirit",
    "text": "Reason is the conscious certainty of being all reality.",
    "match": "Confidence, self-belief, trusting your mind, idealism, ambition, knowing you belong in the world, optimism, believing you can handle reality, self-assurance, feeling capable."
  },
  {
    "id": "phen-14",
    "work": "The Phenomenology of Spirit",
    "text": "Nothing has a spirit self-established and indwelling within it; rather each is outside itself in what is alien to it.",
    "match": "Alienation, feeling out of place, burnout, including nurse, therapist, or counselor burnout, caregiver burnout, compassion fatigue, secondary trauma from listening to other people's problems; modern work life, society feels fake, wearing a mask and performing a role that isn't you, being a stranger to yourself and the world, cultural pressure, disconnection, meaninglessness, not belonging, hopelessness about the world; losing yourself after becoming a mother, new motherhood identity crisis, feeling like just a mom, mom burnout."
  },
  {
    "id": "phen-15",
    "work": "The Phenomenology of Spirit",
    "text": "The sole and only work and deed accomplished by universal freedom is therefore death—a death that achieves nothing, embraces nothing within its grasp; for what is negated is the unachieved, unfulfilled punctual entity of the absolutely free self.",
    "match": "Furious about the government and wanting to protest or revolt; revolution; political upheaval; mob rule; extremism; chaos after change; destructive anger; overthrowing a system; sudden freedom without structure; political terror; violent revolution."
  },
  {
    "id": "phen-16",
    "work": "The Phenomenology of Spirit",
    "text": "In this transparent purity of its moments it becomes a sorrow-laden “beautiful soul,” as it is called; its light dims and dies within it, and it vanishes as a shapeless vapour dissolving into thin air.",
    "match": "A perfectionist who withdraws from people because real life feels messy; idealistic and overly pure; refusing to act or engage with the world; burnout, depression, feeling empty, sorrow, romanticizing sadness, sensitivity, lonely purity, the beautiful soul fading away."
  },
  {
    "id": "phen-17",
    "work": "The Phenomenology of Spirit",
    "text": "The wounds of the spirit heal and leave no scars behind.",
    "match": "Forgiveness, heartbreak, betrayal, healing after a mistake, letting go, moving on after a fight, guilt, holding a grudge, scars, reconciliation, recovery, making peace with the past; a girlfriend or boyfriend leaving you for someone else, being dumped, cheated on, left for another person, an ex who moved on; missing the person you used to be; an estranged brother, sibling, or family member you no longer speak to; wanting to heal a family falling-out; recovering after a huge fight with your partner, making up, repairing a relationship after conflict, wondering can we come back from this fight."
  },
  {
    "id": "phen-18",
    "work": "The Phenomenology of Spirit",
    "text": "Spirit is its own community.",
    "match": "Community, belonging, church, group, team, collective, fellowship, shared identity, social life, finding your people, religion, togetherness, solidarity, congregation, feeling left out of your friend group, wanting to be included."
  },
  {
    "id": "phen-19",
    "work": "The Phenomenology of Spirit",
    "text": "Time is just the notion definitely existent, and presented to consciousness in the form of empty pure intuition.",
    "match": "Time, change, history, aging, waiting, patience, the passage of time, progress, living in the moment, things taking time, how long everything takes, mortality and time; turning 30 or 40, a milestone birthday, time passing too quickly, feeling behind in life; fear of death, time running out, end of life."
  },
  {
    "id": "phen-20",
    "work": "The Phenomenology of Spirit",
    "text": "And self-consciousness is thus only assured of itself through sublating this other, which is presented to self-consciousness as an independent life; self-consciousness is Desire.",
    "match": "Craving, appetite, desire, wanting something badly, longing, hunger for more, restlessness, phone addiction, never satisfied, consumerism; comparing yourself to others on social media, scrolling and craving likes, wanting what others have, jealousy when a friend gets engaged or succeeds before you; celebrity worship, fandom, idols, fixation on famous people; money, greed, materialism, thinking money is the root of all evil."
  },
  {
    "id": "phen-21",
    "work": "The Phenomenology of Spirit",
    "text": "The bud disappears when the blossom breaks through, and we might say that the former is refuted by the latter; in the same way when the fruit comes, the blossom may be explained to be a false form of the plant’s existence, for the fruit appears as its true nature in place of the blossom.",
    "match": "Changing seasons of life, growing up, outgrowing old beliefs, phases of a career or relationship; past versions of yourself that led to who you are now; personal growth, ripening, maturity, transformation, letting go of who you were, new beginnings."
  },
  {
    "id": "phen-22",
    "work": "The Phenomenology of Spirit",
    "text": "But it is here as in the case of the birth of a child; after a long period of nutrition in silence, the continuity of the gradual growth in size, of quantitative change, is suddenly cut short by the first breath drawn—there is a break in the process, a qualitative change—and the child is born.",
    "match": "Big life transitions, sudden breakthroughs after long preparation, childbirth, becoming a parent; revolutions and historical turning points; years of quiet effort suddenly crossing a tipping point; impatience, waiting, transformation, a new chapter, qualitative change."
  },
  {
    "id": "phen-23",
    "work": "The Phenomenology of Spirit",
    "text": "The life of God and divine intelligence, then, can, if we like, be spoken of as love disporting with itself; but this idea falls into edification, and even sinks into insipidity, if it lacks the seriousness, the suffering, the patience, and the labour of the negative.",
    "match": "Love and faith that ignore suffering and hard work; cheap positivity, spiritual bypassing, 'just think positive'; the patience and pain required for real love, relationships, creative work, recovery; seriousness, endurance, grief, long-term commitment, maturity."
  },
  {
    "id": "phen-24",
    "work": "The Phenomenology of Spirit",
    "text": "It is this mighty power, not by being a positive which turns away from the negative, as when we say of anything it is nothing or it is false, and, being then done with it, pass off to something else; on the contrary, mind is this power only by looking the negative in the face, and dwelling with it. This dwelling beside it is the magic power that converts the negative into being.",
    "match": "Facing anxiety, grief, depression, illness or a hard truth instead of looking away; sitting with painful feelings, staying present with problems, not rushing to distract yourself; courage, honesty, tarrying with discomfort, working through instead of bypassing, resilience."
  },
  {
    "id": "phen-25",
    "work": "The Phenomenology of Spirit",
    "text": "For the nature of humanity is to impel men to agree with one another, and its very existence lies simply in the explicit realisation of a community of conscious life. What is anti-human, the condition of mere animals, consists in keeping within the sphere of feeling pure and simple, and in being able to communicate only by way of feeling-states.",
    "match": "Loneliness, feeling isolated, inability to connect or put feelings into words; wanting to be understood, communication problems in relationships, talking past each other; community, fellowship, human nature, emotional walls, intimacy, belonging, friendship, therapy."
  },
  {
    "id": "phen-26",
    "work": "The Phenomenology of Spirit",
    "text": "Meanwhile, if the fear of falling into error introduces an element of distrust into science, which without any scruples of that sort goes to work and actually does know, it is not easy to understand why, conversely, a distrust should not be placed in this very distrust, and why we should not take care lest the fear of error is not just the initial error.",
    "match": "Fear of making mistakes, perfectionism, analysis paralysis, fear of failure, anxiety about starting; distrust of experts or of your own judgment; being so afraid of being wrong that you never act; risk-taking, courage, learning from errors, overthinking, skepticism."
  },
  {
    "id": "phen-27",
    "work": "The Phenomenology of Spirit",
    "text": "To follow one’s own conviction is certainly more than to hand oneself over to authority; but by the conversion of opinion held on authority into opinion held out of personal conviction, the content of what is held is not necessarily altered, and truth has not thereby taken the place of error.",
    "match": "Thinking for yourself, questioning authority, leaving a religion or ideology, rebelling against your upbringing; realizing your independent opinions still repeat what you were taught; freethinkers, contrarians, authenticity, real change versus rebellion, education, self-examination."
  },
  {
    "id": "phen-28",
    "work": "The Phenomenology of Spirit",
    "text": "This dialectic process which consciousness executes on itself—on its knowledge as well as on its object—in the sense that out of it the new and true object arises, is precisely what is termed Experience.",
    "match": "Learning from life, what experience really means, growing through mistakes and relationships; travel, heartbreak, failure, therapy, getting older; theory versus lived knowledge; testing what you believe, changing your mind, practical wisdom, maturity."
  },
  {
    "id": "phen-29",
    "work": "The Phenomenology of Spirit",
    "text": "Language, however, as we see, is the more truthful; in it we ourselves refute directly and at once our own “meaning”; and since universality is the real truth of sense-certainty, and language merely expresses this truth, it is not possible at all for us even to express in words any sensuous existence which we “mean.”",
    "match": "Saying what you mean, being misunderstood, words failing you, 'I can't put it into words'; honesty in communication, speaking up, writing, translating feelings into language; the gap between private emotion and what can be shared; connection, clarity, self-expression."
  },
  {
    "id": "phen-30",
    "work": "The Phenomenology of Spirit",
    "text": "This bare and simple infinity, or the absolute notion, may be called the ultimate nature of life, the soul of the world, the universal lifeblood, which courses everywhere, and whose flow is neither disturbed nor checked by any obstructing distinction, but is itself every distinction that arises, as well as that into which all distinctions are dissolved; pulsating within itself, but ever motionless, shaken to its depths, but still at rest.",
    "match": "Feeling connected to nature and the universe, spiritual experience, meditation, awe, wonder; the life force running through everything, calm at the center of constant change; oneness, interconnectedness, vitality, stillness, cosmos, nature mysticism, mindfulness, breath, being part of a larger whole."
  },
  {
    "id": "phen-31",
    "work": "The Phenomenology of Spirit",
    "text": "The supersensible world is in this way a quiescent “kingdom of laws,” no doubt beyond the world of perception—for this exhibits the law only through incessant change—but likewise present in it, and its direct immovable copy or image.",
    "match": "Looking for order beneath chaos, patterns in nature and history, laws of nature; finding stability behind constant change; trusting that things make sense even when life feels random; hidden structure, faith in reason, predictability, understanding how things work."
  },
  {
    "id": "phen-32",
    "work": "The Phenomenology of Spirit",
    "text": "Consciousness first finds in self-consciousness—the notion of mind—its turning-point, where it leaves the parti-coloured show of the sensuous immediate, passes from the dark void of the transcendent and remote super-sensuous, and steps into the spiritual daylight of the present.",
    "match": "Awakening to self-awareness, coming into the present moment, leaving fantasy and abstraction behind; starting therapy or journaling, midlife awakening, spiritual turning point; realizing you are here, now; stepping into the daylight of real life, authenticity, mindfulness, self-discovery."
  },
  {
    "id": "phen-33",
    "work": "The Phenomenology of Spirit",
    "text": "For this self-consciousness was not in peril and fear for this element or that, nor for this or that moment of time, it was afraid for its entire being; it felt the fear of death, it was in mortal terror of its sovereign master. It has been in that experience melted to its inmost soul, has trembled throughout its every fibre, the stable foundations of its whole being have quaked within it.",
    "match": "Terrified, panic, fear of death, abuse, a breakdown that shakes your whole world, rock bottom, everything falling apart; trembling, insecurity, powerlessness, surviving terror, losing your sense of self, anxiety attack, dread, crisis."
  },
  {
    "id": "phen-34",
    "work": "The Phenomenology of Spirit",
    "text": "In thinking I am free, because I am not in an other, but remain simply and solely in touch with myself; and the object which for me is my essential reality, is in undivided unity my self-existence; and my procedure in dealing with notions is a process within myself.",
    "match": "Peace of mind through thinking, meditation, study, solitude, philosophy; inner freedom, mental clarity, not being dependent on approval; enjoying your own company, focusing your mind, self-possession, contemplation, journaling, being at home in yourself, stillness."
  },
  {
    "id": "phen-35",
    "work": "The Phenomenology of Spirit",
    "text": "It lets the unessential content in its thought vanish; but in that very act it is the consciousness of something unessential. It announces absolute disappearance but the announcement is, and this consciousness is the evanescence expressly announced. It announces the nullity of seeing, hearing, and so on, yet itself sees and hears. It proclaims the nothingness of essential ethical principles, and makes those very truths the sinews of its own conduct.",
    "match": "Nihilism, cynicism, saying nothing matters while still caring about money and status; hypocrisy, 'I don't care' while seeking approval; deconstruction, contrarians, online trolls, people who mock ideals yet live by them; self-contradiction, words versus deeds, performative detachment."
  },
  {
    "id": "phen-36",
    "work": "The Phenomenology of Spirit",
    "text": "Here, then, there is a struggle against an enemy, victory over whom really means being worsted, where to have attained one result is really to lose it in the opposite. Consciousness of life, of its existence and action, is merely pain and sorrow over this existence and activity; for therein consciousness finds only consciousness of its opposite as its essence—and of its own nothingness.",
    "match": "Self-sabotage, fighting yourself, inner conflict, depression, hopelessness, self-defeat; trying to fix your life in a way that makes things worse; winning an argument and losing the relationship; self-hatred, self-destructive habits, feeling torn, paradoxical desires, guilt, shame."
  },
  {
    "id": "phen-37",
    "work": "The Phenomenology of Spirit",
    "text": "Reason has, therefore, here a universal interest in the world, because it is the certainty of having the present within it, or is certain that the actual present is rational. It seeks its “other,” while knowing that it there possesses nothing else but itself: it seeks merely its own infinitude.",
    "match": "Curiosity, wonder, wanting to understand the world, feeling at home in reality; confidence that life makes sense, interest in science, philosophy, travel, culture; being engaged and present; optimism, trust in your own mind, exploring, finding yourself everywhere, vitality, participation."
  },
  {
    "id": "phen-38",
    "work": "The Phenomenology of Spirit",
    "text": "Language and labour are outer expressions in which the individual no longer retains possession of himself per se, but lets the inner get right outside him, and puts it in the hands of another.",
    "match": "Expressing yourself through work, writing, art, speaking; sharing your creation and letting others judge it; vulnerability of publishing, submitting, asking for feedback; being misjudged, misunderstood, taking a risk, putting yourself out there; reputation, pride, exposure, communication."
  },
  {
    "id": "phen-39",
    "work": "The Phenomenology of Spirit",
    "text": "The labour of the individual for his own wants and necessities is just as much a satisfaction of those of others as of himself, and the satisfaction of his own he attains only by the labour of others.",
    "match": "Work and daily labor, seeing your job as part of something bigger; interdependence, society, division of labor; every worker depends on others, gratitude for people who serve you; feeling invisible at work, meaning in small tasks, mutual support, community, economy, contributing."
  },
  {
    "id": "phen-40",
    "work": "The Phenomenology of Spirit",
    "text": "It plunges into life, and carries to its completion the pure individuality in which it appears. It does not so much make its own happiness as take it directly and enjoy it. The gray shades of science, laws and principles, which alone stand between it and its own reality, vanish like a lifeless mist that cannot support the living certainty of its reality. It takes to itself life much as a ripe fruit is plucked, which comes to meet the hand that takes it.",
    "match": "Youth, falling in love, first freedom, living in the moment, seizing the day; springtime of life, passion, adventure, starting a new life, youthful idealism; impatience with theory and books; pleasure, spontaneity, joie de vivre, carpe diem, romance, vitality, being young and alive."
  },
  {
    "id": "phen-41",
    "work": "The Phenomenology of Spirit",
    "text": "Imaginary idealities and purposes of that sort fall on the ear as idle phrases, which exalt the heart and leave the reason a blank, which edify but build up nothing that endures: declamations whose only definite announcement is that the individual who professes to act for such high ends and indulges in such fine phrases holds himself for a fine creature: a swollen enlargement which gives itself and others a mighty size of a head, but big from inflation with emptiness.",
    "match": "Virtue signaling, performative activism, empty slogans, moral grandstanding; politicians and influencers who talk about big causes to feel superior; inflated ego, self-congratulation, talk without action; hypocrisy, pretentiousness, empty rhetoric, buzzwords, moral superiority, self-righteousness."
  },
  {
    "id": "phen-42",
    "work": "The Phenomenology of Spirit",
    "text": "The individuality of the world’s process may doubtless think it acts merely for itself or selfishly; it is better than it thinks; its action is at the same time one that is universal and with an inherent being of its own. If it acts selfishly, it does not know what it is doing; and if it insists that all men act selfishly, it merely asserts that all men are unaware as to what action is.",
    "match": "Cynicism, believing everyone is selfish and out for themselves; mistrust of people, seeing hidden motives everywhere; everyday people doing good without realizing it; hope for humanity, social cooperation, kindness, community, teamwork, trust in others, moral progress, generosity."
  },
  {
    "id": "phen-43",
    "work": "The Phenomenology of Spirit",
    "text": "A consciousness that lays open a “fact” soon learns that others want to hurry to the spot and make themselves busy there, like flies to new milk; and they in their turn find out in its case that it is not dealing with “fact” qua object, but with its “own” fact.",
    "match": "Office politics, someone stealing credit or meddling in your project, coworkers competing for attention; everyone has their own agenda; jealousy, gossip, collaboration, resentment, ownership, ambition, recognition, workplace drama, feeling used, people pleasing."
  },
  {
    "id": "phen-44",
    "work": "The Phenomenology of Spirit",
    "text": "The loss of a brother is thus irreparable to the sister, and her duty towards him is the highest.",
    "match": "Losing a brother or sister; grief for a sibling; Antigone mourning her brother; a sister's irreplaceable loss and duty to her brother; sibling bereavement; family loyalty to a sibling; mourning a sibling's death."
  },
  {
    "id": "phen-45",
    "work": "The Phenomenology of Spirit",
    "text": "But the ethical consciousness is more complete, its guilt purer, if it knows beforehand the law and the power which it opposes, if it takes them to be sheer violence and wrong, to be a contingency in the ethical life, and wittingly, like Antigone, commits the crime.",
    "match": "Civil disobedience, following conscience over an unjust law, protest, whistleblowing; knowing the rules yet defying them on principle; Antigone, family versus state, loyalty to a brother, moral courage, rebellion, activism, sacrifice, doing what you believe is right even when it costs you."
  },
  {
    "id": "phen-46",
    "work": "The Phenomenology of Spirit",
    "text": "Consciousness of right, therefore, in the course of the very process of making its claim good, finds that it loses its own reality, discovers its complete lack of inherent substantiality, and that to describe an individual as a “person” is to use an expression of contempt.",
    "match": "Feeling treated like a number, bureaucracy, paperwork, customer service, hospital, immigration system; legal rights without real respect; dehumanization, being called 'a person' as an insult, anonymity, corporate jargon, feeling invisible, Kafkaesque systems, dignity, recognition."
  },
  {
    "id": "phen-47",
    "work": "The Phenomenology of Spirit",
    "text": "This individuality moulds itself by culture to what it inherently is, and only by so doing is it then something per se and possessed of concrete existence. The extent of its culture is the measure of its reality and its power. Although the self, qua this particular self, knows itself here to be real, yet its concrete realisation consists solely in cancelling and transcending the natural self.",
    "match": "Education, self-cultivation, learning etiquette and skills, becoming cultured; growing beyond your natural upbringing, discipline, self-improvement, training, maturity; developing talents through practice; culture as a measure of personal development; forming your character, refining yourself, Bildung, self-actualization."
  },
  {
    "id": "phen-48",
    "work": "The Phenomenology of Spirit",
    "text": "The I, that expresses itself, is apprehended as an ego; it is a kind of infection, in virtue of which it establishes at once a unity with those who are aware of it, a spark that kindles a universal consciousness of self.",
    "match": "Speaking up, vulnerability, public speaking, writing, song, conversation; the spark when someone expresses themselves and others recognize themselves in it; being understood, connection, emotional contagion, community, honesty, having a voice, self-expression, impact, persuasion, charisma."
  },
  {
    "id": "phen-49",
    "work": "The Phenomenology of Spirit",
    "text": "If I put my trust in any one, his certitude of himself is for me the certitude of myself; I know my self-existence in him, I know that he acknowledges it, and that it is for him both his purpose and his real nature.",
    "match": "Trust, friendship, love, loyalty, opening up to someone, being believed in; knowing someone is on your side, feeling secure with a partner or friend; faith in people, vulnerability, mutual confidence, relying on others, betrayal, intimacy, commitment, reassurance."
  },
  {
    "id": "phen-50",
    "work": "The Phenomenology of Spirit",
    "text": "When all prejudice and superstition have been banished, the question arises what next? What is the truth enlightenment has diffused in their stead?",
    "match": "Deconstruction, doubt, losing faith, questioning everything you were taught; critique of religion, ideology or tradition; after tearing down superstition and prejudice, what remains? Nihilism, freedom from dogma, skepticism, secularization, meaning crisis, what to believe now, cultural revolution, iconoclasm, empty freedom."
  },
  {
    "id": "phen-51",
    "work": "The Phenomenology of Spirit",
    "text": "Being suspected, therefore, takes the place, or has the significance and effect, of being guilty; and the external reaction against this reality that lies in bare inward intention, consists in the fatuous barren destruction of this particular existent self, in whose case there is nothing else to take away but its mere existence.",
    "match": "Presumption of guilt, cancel culture, witch hunts, public shaming, mob justice, show trials; being accused and treated as guilty before any evidence; gossip, online outrage, character assassination, paranoia, ideological purges, fear of being suspected, unfair judgment, power struggles."
  },
  {
    "id": "phen-52",
    "work": "The Phenomenology of Spirit",
    "text": "Hence the sense and content of that judgment of experience is simply this, that happiness as such should not have fallen to some who got it, i.e. the judgment is an expression of envy, which is assuming the covering cloak of morality.",
    "match": "Envy, jealousy of someone's luck, success or happiness; judging the rich or famous as undeserving, sour grapes, 'they don't deserve it'; moralizing your resentment; schadenfreude, bitterness, comparing lives, social media envy, tall poppy syndrome, resentment dressed up as principle."
  },
  {
    "id": "phen-53",
    "work": "The Phenomenology of Spirit",
    "text": "Conscience is rather the negative single unity, it is the absolute self, which does away with this variety of substantial moral constituents. It is simple action in accordance with duty, action which does not fulfil this or that duty, but knows and does what is concretely right.",
    "match": "Making a decision, knowing what is right and doing it; cutting through conflicting advice and overthinking; conscience, intuition, moral clarity, acting in a confusing situation; decisiveness, courage to act, integrity, following your inner voice, taking responsibility, action over endless analysis, practical wisdom."
  },
  {
    "id": "phen-54",
    "work": "The Phenomenology of Spirit",
    "text": "It lacks force to externalise itself, the power to make itself a thing, and endure existence. It lives in dread of staining the radiance of its inner being by action and existence.",
    "match": "Perfectionism, fear of acting, fear of failure, procrastination, staying in your head; the beautiful soul afraid to stain its purity; never trying so you remain pure; paralysis, overanalysis, self-consciousness, impostor syndrome, fear of judgment, hiding, idealizing, self-criticism, creative block."
  },
  {
    "id": "phen-55",
    "work": "The Phenomenology of Spirit",
    "text": "No hero is a hero to his valet, not, however, because the hero is not a hero, but because the valet is—the valet, with whom the hero has to do, not as a hero, but as a man who eats, drinks, and dresses, who, in short, appears as a particular individual with certain personal wants and idiosyncrasies.",
    "match": "Heroes with feet of clay, familiarity breeding contempt, seeing someone's private flaws behind the public image; gossip about celebrities, leaders, parents or mentors; criticism, envy, cynicism; nobody is great up close; being seen as ordinary, imposter syndrome, public image versus private self, judgment, privacy."
  },
  {
    "id": "phen-56",
    "work": "The Phenomenology of Spirit",
    "text": "The reconciling affirmation, the “yes,” with which both egos desist from their existence in opposition, is the existence of the ego expanded into a duality, an ego which remains therein one and identical with itself, and possesses the certainty of itself in its complete relinquishment and its opposite: it is God appearing in the midst of those who know themselves in the form of pure knowledge.",
    "match": "Forgiveness, reconciliation, ending a long conflict, making peace; apologizing and accepting an apology, saying yes to the other, mutual recognition; letting go of blame, healing a relationship, marriage repair, family repair, grace, second chances, equality, reunion, ending a cold war, love."
  },
  {
    "id": "phen-57",
    "work": "The Phenomenology of Spirit",
    "text": "There is no doubt one spirit in both, but its consciousness does not embrace both together; and religion appears as a part of existence, of acting, and of striving, whose other part is the life lived within its own actual world.",
    "match": "Sunday faith versus weekday life, compartmentalized religion; spiritual life in church but not at work; feeling divided between beliefs and daily life; church hypocrisy, secular living, work-life balance, private faith, public life, compartmentalization, religion and society, disconnection from your beliefs."
  },
  {
    "id": "phen-58",
    "work": "The Phenomenology of Spirit",
    "text": "People may, moreover, judge the work, or bring him offerings and gifts, or endue it with their consciousness in whatever way they like—if they with their knowledge set themselves over it, he knows how much more his act is than what they understand and say; if they put themselves beneath it, and recognise in it their own dominating essential reality, he knows himself as the master of this.",
    "match": "Creating art, writing, music, craft, and facing critics; not needing approval or fame, knowing how much more your work means than what people understand; audience, reception, public reaction, confidence, pride in your craft, misunderstanding, artistic commitment, making something lasting, haters, praise."
  },
  {
    "id": "phen-59",
    "work": "The Phenomenology of Spirit",
    "text": "The truth, however, of the opposing powers of content and consciousness is the final result, that both are equally right, and, hence, in their opposition (which comes about through action) are equally wrong. The process of action proves their unity in the mutual overthrow of both powers and the self-conscious characters.",
    "match": "Moral conflict, family versus career or duty, war, politics, breakups where both sides have a point; tragedy, Antigone, no clear villain; being sure you are right while the other side is also right; ethical dilemmas, divided loyalties, both sides losing."
  },
  {
    "id": "phen-60",
    "work": "The Phenomenology of Spirit",
    "text": "The hopes and expectations of preceding ages pressed forward to, and were solely directed towards this revelation, the vision of what Absolute Being is, and the discovery of themselves therein. This joy, the joy of seeing itself in Absolute Being, becomes realised in self-consciousness, and seizes the whole world.",
    "match": "Longing, hope, waiting for a revelation or a sign; spiritual joy, feeling seen and finding yourself in God or a higher reality; Christmas, conversion, retreat, prayer, meditation, answered prayers; ancestral hope, meaning, belonging, sacred experience, being known, fulfillment."
  },
  {
    "id": "phen-61",
    "work": "The Phenomenology of Spirit",
    "text": "Death then ceases to signify what it means directly—the nonexistence of this particular individual—and becomes transformed and transfigured into the universality of spirit, which lives in its own communion, dies there daily, and daily rises again.",
    "match": "Grief, death of a loved one, funeral, mortality, mourning; believing death is transformed into spirit and community; resurrection, heaven, legacy, the communion of saints, hope beyond death, dying daily and rising again, renewal, faith in God, comfort, loss, remembrance, eternal life."
  },
  {
    "id": "phen-62",
    "work": "The Phenomenology of Spirit",
    "text": "Ego has not to take its stand on the form of self-consciousness in opposition to the form of substantiality and objectivity, as if it were afraid of emptying itself and becoming objective. The power of spirit lies rather in remaining one with itself when giving up itself, and, because it is self-contained and self-subsistent, in establishing as mere moments its explicit self-existence as well as its implicit inherent nature.",
    "match": "Fear of losing yourself in love, work, commitments or a group; staying yourself while giving yourself away; self-emptying, sacrifice, trust, remaining grounded when you open up; identity, boundaries, codependency, confidence, generosity, openness, humility, strength, dependence on others."
  },
  {
    "id": "phen-63",
    "work": "The Phenomenology of Spirit",
    "text": "Systematic knowledge is aware not only of itself, but also of the negative of itself, or its limit. Knowing its limit means knowing how to sacrifice itself.",
    "match": "Humility, knowing your limits, accepting boundaries; self-knowledge, recognizing what you cannot do; letting go, sacrifice, maturity, ego, limits of knowledge, philosophy, wisdom, accepting finitude, modesty, knowing when to stop, surrender, service."
  },
  {
    "id": "phen-64",
    "work": "The Phenomenology of Spirit",
    "text": "Here it has to begin all over again at its immediacy, as freshly as before, and thence rise once more to the measure of its stature, as if, for it, all that preceded were lost, and as if it had learned nothing from the experience of the spirits that preceded. But re-collection (Erinnerung) has conserved that experience, and is the inner being, and, in fact, the higher form of the substance.",
    "match": "Starting over after failure or a new generation taking up old struggles; history repeating itself, progress and forgetfulness; going back to the beginning with everything learned and remembered; collective memory, tradition, education, second chances, recovery, fresh start, heritage, gratitude for those who came before."
  },
  {
    "id": "logic-01",
    "work": "Science of Logic",
    "text": "Pure Being and pure Nothing are, then, the same; the truth is, not either Being or Nothing, but that Being—not passes but has passed over into Nothing, and Nothing into Being.",
    "match": "Nothingness, emptiness, starting from zero, two options feel exactly the same and you cannot decide, choices make no difference, existence, death, burnout emptiness, indecision, the beginning of something, nihilism, meditation on nothing, feeling empty."
  },
  {
    "id": "logic-02",
    "work": "Science of Logic",
    "text": "The truth of Being is Essence. Being is that which is immediate.",
    "match": "Looking deeper, appearances versus reality, what lies beneath the surface, understanding the essence of a situation, superficial versus deep, philosophy, true nature, seeing past the obvious."
  },
  {
    "id": "logic-03",
    "work": "Science of Logic",
    "text": "Contradiction is the root of all movement and life, and it is only in so far as it contains a Contradiction that anything moves and has impulse and activity.",
    "match": "Inner conflict, tension, arguments, being pulled two ways, motivation from dissatisfaction, conflict driving change, stress, growth through tension, opposing desires, paradox, unrest."
  },
  {
    "id": "logic-04",
    "work": "Science of Logic",
    "text": "The negativity which has just been considered is the turning-point of the movement of the Notion. It is the simple point of negative self-relation, the innermost source of all activity, of living and spiritual self-movement, the dialectic soul which all truth has in it and through which it alone is truth.",
    "match": "Doubt, critical thinking, saying no, difficult emotions, failure, loss, the power of negative thinking, growth through crisis, questioning beliefs, creativity through destruction, dialectic."
  },
  {
    "id": "logic-05",
    "work": "Science of Logic",
    "text": "Thus the Notion is the truth of Substance; and, since Necessity is the specific mode of relation of Substance, Freedom shows itself to be the truth of Necessity and the specific relation of the Notion.",
    "match": "Determinism versus free will, accepting what you cannot control, making peace with constraints, discipline, fate, freedom within limits, systems, addiction, necessity and freedom; feeling trapped by your circumstances, stuck in a situation you cannot change, limited options, constrained by money, family, or society."
  },
  {
    "id": "logic-06",
    "work": "Science of Logic",
    "text": "The Idea is the adequate Notion: objective truth, or the truth as such. If anything has truth it has it through its Idea; or something has truth only in so far as it is Idea.",
    "match": "Truth, meaning, authenticity, living up to your values, integrity, ideals versus reality, doing something properly, art, quality, philosophy, what makes something genuinely real."
  },
  {
    "id": "logic-07",
    "work": "Science of Logic",
    "text": "When we give ourselves up to a sensation, a purpose, an interest, and then feel ourselves to be limited and unfree, the place into which we can withdraw therefrom and get back into freedom is the place where we are certain of ourselves, the region of pure abstraction, the region of Thought.",
    "match": "Feeling overwhelmed by emotions, work, or other people's demands; wanting to step back and find inner distance; burnout, losing yourself in a role or relationship; meditation, reflection, journaling, perspective, self-possession, inner freedom, clear thinking, boundaries."
  },
  {
    "id": "logic-08",
    "work": "Science of Logic",
    "text": "It is, however (let us say it once for all), quite vain to try to retain the forms of an earlier stage of development when the inner structure of spirit has become transformed; these earlier forms are like withered leaves which are pushed off by the new buds already being generated at the roots.",
    "match": "Letting go of an old self, old beliefs, or a past stage of life; outgrowing a relationship, job, or ideology; resisting change; midlife transitions, graduation, moving on; renewal, shedding what no longer fits, personal growth, new seasons, dead traditions, fear of becoming someone new."
  },
  {
    "id": "logic-09",
    "work": "Science of Logic",
    "text": "Since what results, the negation, is a definite negation, it has a content. It is a new concept, but a higher, richer concept than that which preceded; for it has been enriched by the negation or opposite of that preceding concept, and thus contains it, but contains also more than it, and is the unity of it and its opposite.",
    "match": "Learning from failure, mistakes, and setbacks; a breakup, rejection, or job loss that later makes you wiser; growth through hardship; integrating your old self and new self; recovery, maturity, dialectical thinking, what doesn't kill you makes you stronger, making sense of past errors."
  },
  {
    "id": "logic-10",
    "work": "Science of Logic",
    "text": "To transcend (aufheben) has this double meaning, that it signifies to keep or to preserve and also to make to cease, to finish. To preserve includes this negative element, that something is removed from its immediacy and therefore from a Determinate Being exposed to external influences, in order that it may be preserved. — Thus, what is transcended is also preserved; it has only lost its immediacy and is not on that account annihilated.",
    "match": "Grief and letting go; moving on while still cherishing what was; ending a relationship, quitting a job, leaving home, closing a chapter; how the past stays part of you; forgiveness, memory, healing, bittersweet endings, keeping what matters while releasing the rest."
  },
  {
    "id": "logic-11",
    "work": "Science of Logic",
    "text": "The finite does not only change, like Something in general, but it perishes; and its perishing is not merely contingent, so that it could be without perishing. It is rather the very being of finite things, that they contain the seeds of perishing as their own Being-in-Self, and the hour of their birth is the hour of their death.",
    "match": "Death and mortality, grief for a parent or friend, fear of dying, aging, impermanence; everything ends, nothing lasts forever; the beauty and urgency of temporary things; midlife, funerals, loss; accepting that endings are built into life from the start."
  },
  {
    "id": "logic-12",
    "work": "Science of Logic",
    "text": "“Thou canst because thou oughtest” — this expression, by which much is intended, is implied in the very concept of Ought. For Ought is the accomplished transgression of the barrier; in it, limit is transcended, and thus Ought’s Being-in-Self is identical self-relation and is hence the abstraction of “Can.” — But the converse is equally correct: “Thou canst not just because thou oughtest.”",
    "match": "Guilt, shame, and feeling you should be doing more; self-help pressure, impossible standards, burnout from 'shoulds'; 'you can do anything' optimism versus real limits; unrealistic resolutions, moral exhaustion, accepting what you cannot do, realism about capacity, duty versus ability."
  },
  {
    "id": "logic-13",
    "work": "Science of Logic",
    "text": "In itself, this bad infinity is the same as perpetual Ought, it is negation of the finite, but cannot truly rid itself of finitude. The latter reappears within it as its Other, since the infinite exists only in relation to its Other, the finite. The progress to infinity is therefore only a recurring monotony, one and the same wearisome alternation of this finite and infinite.",
    "match": "Always chasing the next thing and never feeling satisfied; hedonic treadmill, endless scrolling, shopping, serial dating, 'I'll be happy when'; addiction loops, perpetual dissatisfaction, repeated New Year's resolutions; a bigger house, more followers, restlessness, wanting more."
  },
  {
    "id": "logic-14",
    "work": "Science of Logic",
    "text": "The image of the “progress to infinity” is the straight line, the infinite still remaining at its two limits and there only where the line is not; now the line is Determinate Being, which passes on to this its contradictory, that is, into the indeterminate. But as true infinity, turned back upon itself, it has for image the circle, the line which has reached itself, closed and wholly present and having neither beginning nor end.",
    "match": "Life coming full circle; returning to your roots, homecoming, cycles of growth, the hero's journey, seasons and recurring patterns; time as a straight line versus a circle; wholeness, completion, closure, mindfulness, reaping what you sow, coming back changed."
  },
  {
    "id": "logic-15",
    "work": "Science of Logic",
    "text": "Independence having reached its quintessence in the One which is for itself, is abstract and formal, destroying itself; it is the highest and most stubborn error, which takes itself for highest truth; — appearing, more concretely, as abstract freedom, pure ego, and, further, as Evil. It is freedom which goes so far astray as to place its essence in this abstraction, flattering itself that, being thus by itself, it possesses itself in its purity.",
    "match": "Hyper-individualism, selfishness, ego, refusing to need anyone; 'I am my own person', doing whatever you want and calling it freedom; isolation, rebellion, pride, stubborn independence; toxic self-sufficiency, atomization, loneliness, greed, arrogance, mistaking self-absorption for liberty."
  },
  {
    "id": "logic-16",
    "work": "Science of Logic",
    "text": "When more fully developed and reflected, Measure becomes Necessity; Fate and Nemesis were generally limited to the determinateness of Measure, which meant that what is presumptuous, or grows too high and great, is reduced to the other extreme by being brought down to annihilation, and that thus the mean of Measure, mediocrity, is restored.",
    "match": "Hubris, arrogance, overreach; pride before a fall, karma, nemesis, Icarus, 'what goes up must come down'; greed, excess, workaholism, power, fame, partying too hard; burnout after pushing too far; moderation, balance, knowing your limits, too much of a good thing."
  },
  {
    "id": "logic-17",
    "work": "Science of Logic",
    "text": "A more or less suffices to transgress the limit of levity, where something quite different, namely, crime, appears; and thus right passes over into wrong, and virtue into vice.",
    "match": "Slippery slope, small compromises, 'just this once', cheating, lying, infidelity, corruption; how minor boundary-crossing becomes serious wrongdoing; frog in boiling water; rationalizing one bad decision at a time; double life, moral drift, good behavior turning into vice."
  },
  {
    "id": "logic-18",
    "work": "Science of Logic",
    "text": "States — other things equal — derive a different qualitative character from magnitudinal difference. Laws and constitution become something different when the extent of the State and the number of citizens increases. The State has a certain measure of its magnitude, and if forced beyond this it collapses helplessly under that very same constitution which was its blessing and its strength for as long as its extent alone was different.",
    "match": "An organization, company, or country outgrowing its structure; what worked when small breaks at scale; leadership, constitutional crises, rapid growth, bureaucracy, overexpansion, old arrangements collapsing; politics, institutions, population change, adapting rules to size, success creating failure."
  },
  {
    "id": "logic-19",
    "work": "Science of Logic",
    "text": "If one opens his mouth and promises to tell what God is, namely, that God is — God, expectation is cheated, for it anticipated a different determination; and if this proposition is absolute truth, such absolute verbiage is held in exceedingly small esteem; nothing will be considered more boring and tedious than a conversation which still chews the same cud, or such speeches which yet are supposed to be truth.",
    "match": "Boring conversations, repetitive speeches, empty slogans, clichés, platitudes; 'it is what it is', 'a rose is a rose', 'God is God'; talking without saying anything; political talking points, small talk, circular arguments, echo chambers, thought-terminating phrases, preaching to the choir."
  },
  {
    "id": "logic-20",
    "work": "Science of Logic",
    "text": "Imagination is struck by the proposition that there are no two things which are alike, — as in that courtly anecdote which tells how Leibniz brought it up among the ladies, and induced them to look among the leaves of trees, to see if they should find two which were alike. — Happy times for metaphysics, when it was the occupation of courtiers, and no greater effort was needed in testing its propositions than that of comparing leaves of trees!",
    "match": "Individuality and uniqueness; 'no two snowflakes are alike', every leaf on a tree is different, every person one of a kind; comparing yourself to others; finding wonder in tiny differences; philosophy as courtly fashion; metaphysics as a parlor game; seeing the particular."
  },
  {
    "id": "logic-21",
    "work": "Science of Logic",
    "text": "Something therefore has life only in so far as it contains Contradiction, and is that force which can both comprehend and endure Contradiction. But if an existent something cannot in its positive determination also encroach on its negative, cannot hold fast the one in the other and contain Contradiction within itself, then it is not living unity, or Ground, but perishes in Contradiction.",
    "match": "Resilience and emotional endurance; holding conflicting feelings at once; grief that mixes love and relief, ambition and fear; ambiguity tolerance, complexity, maturity; staying functional inside a contradiction; cognitive dissonance, stress, burnout, big feelings, surviving impossible situations, holding two truths."
  },
  {
    "id": "logic-22",
    "work": "Science of Logic",
    "text": "Father is the Other of son, and son of father, and each exists only as this Other of the other; and also the one determination exists only in relation to the other: their Being is one persistence.",
    "match": "Family roles and identity; fatherhood, motherhood, parenthood, being someone's child; defining yourself through relationships; husband and wife, boss and employee, teacher and student; interdependent identities; what are you without your role?; relational self, mutual recognition, love as dependence."
  },
  {
    "id": "logic-23",
    "work": "Science of Logic",
    "text": "And so, too, virtue, for example, does not exist without struggle; it is indeed the highest and perfect struggle, and consequently is not merely the Positive, but is absolute negativity; and it is virtue not only as compared with vice, but is resistance and struggle in itself. Or again, vice is not deficiency of virtue (for innocence, too, is this deficiency), and it differs from virtue not only for external reflection, but is opposed to virtue in itself, — it is evil.",
    "match": "Being good is hard work; temptation, discipline, character, integrity under pressure; doing right when nobody is watching; addiction recovery, self-control, moral effort; innocence versus virtue; evil as more than lack of good; inner struggle, conscience, resisting temptation."
  },
  {
    "id": "logic-24",
    "work": "Science of Logic",
    "text": "If the question why somebody goes to town is answered by the ground that there is an attractive force in the town which draws him there, this style of answer, sanctioned in the sciences, is counted absurd.",
    "match": "Tautological explanations, pseudo-explanations, just-so stories; 'why did he go there? because it attracted him'; restating a fact as its cause; horoscopes, vague forces, 'it's just human nature', 'the universe wanted it', bad science, circular reasoning, explaining nothing."
  },
  {
    "id": "logic-25",
    "work": "Science of Logic",
    "text": "Punishment for example has manifold determinations — it is retributive, a deterrent example, a threat used by the law as a deterrent, and also it brings the criminal to himself and to a better frame of mind. Each of these different determinations has been considered the Ground of punishment, because each is an essential determination, and consequently the others in distinction from it are determined as merely contingent in contrast with it.",
    "match": "Why do we punish criminals? Retribution, deterrence, public safety, rehabilitation, restoring the criminal to himself; prison reform, restorative justice, purpose of punishment, law and order, harsh sentencing, forgiveness versus consequences, what prisons are for, justice."
  },
  {
    "id": "logic-26",
    "work": "Science of Logic",
    "text": "That, therefore, which Something is, it is wholly in its externality; its externality is its totality — it is equally its intro-reflected unity. Its Appearance is not only Reflection into other, but into self, and consequently its externality is the manifestation of that which it is in itself. Thus its content and its form are utterly identical, and therefore in and for itself it is just the fact of its self-manifestation.",
    "match": "What something is, is wholly in its outward existence; your outward life manifests what you are in yourself; authenticity, self-expression, honesty; 'you are what you do'; art and work revealing the inner person; integrity, transparency, no secret self behind appearance."
  },
  {
    "id": "logic-27",
    "work": "Science of Logic",
    "text": "The North Pole of the Appearing World is in and for itself the South Pole, and conversely; positive electricity in itself is negative, and so forth. What in Apparent Determinate Being is evil, misfortune, and so on, is in and for itself good or happiness.",
    "match": "Perspective and inversion; a blessing in disguise, failure becoming good fortune, success becoming a trap; seeing both sides; the world upside down; irony and paradox; every extreme flipping into its opposite; reframing, reversal of fortune, yin and yang, what looks evil turning out good."
  },
  {
    "id": "logic-28",
    "work": "Science of Logic",
    "text": "The cause of a deed is the inner disposition of an active subject, and this remains the same content and value in the shape of the external existence which it acquires through performance.",
    "match": "Actions reveal character; the deed shows the doer; integrity between intention and behavior; 'by their fruits you shall know them'; art, craft, and work expressing the artist's inner vision; the cause of a deed is the person; accountability, authorship, creativity, performance, taking ownership."
  },
  {
    "id": "logic-29",
    "work": "Science of Logic",
    "text": "Consequently Law is not beyond Appearance, but is immediately present in it: the realm of Laws is the quiescent counterfeit of the existing or appearing world. Or rather both are one totality, and the existing world is itself the realm of Laws, which, as the simple identical, is at the same time identical with itself in positedness or in the self-dissolving independence of Existence.",
    "match": "Science, laws of nature, theories and models; the quiet order we extract from a chaotic, changing world; maps versus territory, formulas versus lived reality; patterns behind appearances; physics, economics, statistics; how law abides in phenomenon; theory and practice, hidden order, the rule behind the mess."
  },
  {
    "id": "logic-30",
    "work": "Science of Logic",
    "text": "The universal consequently is free power. It is itself and it encroaches upon its Other, but not by force: in its Other it is quiescent and at home. It has been called free power, but it might also have been called free love or unbounded bliss, for it is an attitude of itself to what is distinct as though it were itself; in this it has returned to itself.",
    "match": "Love as letting the other be; unconditional love, acceptance, belonging, being at home with differences; friendship, family, parenting, hospitality; non-controlling power, gentle strength, tolerance, bliss, peace with people unlike you; harmony without force; 'love is wanting the other to be'."
  },
  {
    "id": "logic-31",
    "work": "Science of Logic",
    "text": "True refutation must engage the force of the opponent and must place itself within the compass of his strength; the task is not advanced if he is attacked outside himself and the case is carried in his absence.",
    "match": "Arguing fairly, understanding your opponent's strongest case; steelmanning, debate, disagreement with family or online; avoiding straw men, cancel culture, echo chambers, confirmation bias; real criticism that engages the other side; humility, intellectual honesty, listening, winning arguments honestly."
  },
  {
    "id": "logic-32",
    "work": "Science of Logic",
    "text": "A stone does not suffer from this awkward property; if it is the object of thought or judgment it does not stand in its own way; — it is exempted from the trouble of being its own instrument in this operation; something else is outside it which must undertake this burden.",
    "match": "Self-knowledge, introspection, therapy, journaling; the weird loop of thinking about your own thinking; why it is hard to be objective about yourself; consciousness studying itself; the mind as its own instrument; self-analysis, mindful awareness, metacognition, 'the eye cannot see itself'."
  },
  {
    "id": "logic-33",
    "work": "Science of Logic",
    "text": "Life, Spirit, God, and also the pure Notion cannot therefore be apprehended by abstraction, because it keeps off from its products Individuality, the principle of singularity and personality, and thus reaches nothing but universalities lacking both life and spirit, colour and content.",
    "match": "Abstractions and categories versus real people; ideology, stereotypes, 'types', labels, generalizations that miss the person; statistics and averages; understanding love, God, or spirit requires particularity; cold theory, textbook answers, academic jargon, 'you can't reduce a person to a category'."
  },
  {
    "id": "logic-34",
    "work": "Science of Logic",
    "text": "A skill in making Judgments of Inherence, such as “the rose is red,” “the snow is white,” and so forth, will hardly be accounted as evidence of great power of judgment.",
    "match": "Stating the obvious and calling it judgment; trivia knowledge, memorizing facts, describing what everyone can see; 'the rose is red, the snow is white' is not insight; information versus wisdom, data versus evaluation; confusing fact recall with real judgment; standardized tests; critical thinking."
  },
  {
    "id": "logic-35",
    "work": "Science of Logic",
    "text": "The plough is more honourable than are immediately those enjoyments which are procured by it, and are Ends. The instrument is preserved, while the immediate enjoyments pass away and are forgotten. In his tools man possesses power over external nature, even although, according to his Ends, he frequently is subjected to it.",
    "match": "Work, tools, craft, and delayed gratification; the plough is more honourable than the pleasure it yields; building something that lasts versus consuming; saving, investing, education, exercise, discipline; makers and builders, instruments outlasting enjoyments, technology, tools giving humans power over nature."
  },
  {
    "id": "logic-36",
    "work": "Science of Logic",
    "text": "But it may be regarded as the cunning of Reason when the End puts itself into mediate relation with the object and inserts another object between itself and it.",
    "match": "Indirect strategy and patience; working smarter, not harder; letting things take their course, delegating, trusting others, non-interference; cunning, leverage, side-stepping obstacles, providence, reason working through others' aims; allowing a process to unfold; leadership, parenting, gentle influence."
  },
  {
    "id": "logic-37",
    "work": "Science of Logic",
    "text": "In the Idea the Notion reaches freedom, and because of this the Idea contains even the harshest opposition; its repose consists in the security and certainty with which it eternally creates and eternally overcomes it, coinciding in it with itself.",
    "match": "Inner peace and poise amid conflict; creativity that creates and overcomes obstacles; resilience, confidence, equanimity; holding the harshest tension without being shattered; calm certainty, security in yourself; facing opposition and still being at home with yourself; strength under pressure, maturity."
  },
  {
    "id": "logic-38",
    "work": "Science of Logic",
    "text": "Pain therefore is the privilege of living natures; they are the existing Notion and therefore they are an actuality of infinite force by which they in themselves are their own negativity, and by which their negativity is for them and they preserve themselves in their otherness. — It is said that contradiction cannot even be thought: but in the pain of the Living Entity it is even an actual existence.",
    "match": "Emotional pain, heartbreak, grief, depression, being highly sensitive; feeling too much; pain as proof you are alive and open; numbness versus feeling; suffering as something only living, loving beings can do; resilience, courage to feel, depth through pain, the opposite of pain is numbness."
  },
  {
    "id": "logic-39",
    "work": "Science of Logic",
    "text": "To hold fast the positive in its negative, and the content of the presupposition in the result, is the most important part of rational cognition; also only the simplest reflection is needed to furnish conviction of the absolute truth and necessity of this requirement, while with regard to the examples of proofs, the whole of Logic consists of these.",
    "match": "Dialectical thinking; learning from criticism, failure, and loss; not throwing the baby out with the bathwater; holding onto what is true in an opposing view; breakups, political disagreements, religious doubt; integrating the good from what you reject; progress through conflict, deep listening, synthesis."
  },
  {
    "id": "logic-40",
    "work": "Science of Logic",
    "text": "That impatience whose only wish is to go beyond the determinate (whether in the form of beginning, object, finite, or in any other form) and to be immediately in the absolute, has nothing before it as object of its cognition but the empty negative, the abstract infinite.",
    "match": "Impatience, wanting instant results, shortcuts, get-rich-quick, crash diets; wanting enlightenment or success without the process; skipping steps, hating where you are, fantasy of instant transformation; perfectionism, instant gratification, 'I want it now', spiritual bypassing, refusing slow work."
  },
  {
    "id": "logic-41",
    "work": "Science of Logic",
    "text": "Each new stage of exteriorization (that is, of further determination) is also an interiorization, and greater extension is also higher intensity. The richest consequently is also the most concrete and subjective term, and that which carries itself back into the simplest depth is also the most powerful and comprehensive.",
    "match": "Personal growth, depth versus breadth; expanding your life also deepening it; maturity, mastery, simplicity beyond complexity; great power as concentration and self-possession; leadership, self-development, learning widely and going deep, integrating experience, 'the more I learn, the simpler it gets'."
  },
  {
    "id": "enc-logic-01",
    "work": "The Encyclopaedia Logic",
    "text": "Necessity is blind only so long as it is not understood.",
    "match": "Understanding a problem takes away fear; constantly anxious about the future and unable to sleep; fear of the unknown; worry and sleepless nights; fate; accepting reality; knowledge as freedom; figuring out why something happens; confusion; clarity; insight; demystifying."
  },
  {
    "id": "enc-logic-02",
    "work": "The Encyclopaedia Logic",
    "text": "This truth of necessity, therefore, is Freedom: and the truth of substance is the Notion.",
    "match": "Freedom through understanding limits, making peace with what must be, discipline, growing up, accepting reality, true freedom versus doing whatever you want, inner liberation, maturity; feeling trapped by your circumstances, stuck in a situation you cannot change, limited options, constrained by money, family, or society."
  },
  {
    "id": "enc-logic-03",
    "work": "The Encyclopaedia Logic",
    "text": "Freedom is no blank indeterminateness: essentially concrete, and unvaryingly self-determinate, it is so far at the same time necessary.",
    "match": "Free will, choices, commitment, discipline, freedom requires structure, responsibility, doing what you want versus doing what matters, habits, self-determination, limits that liberate; fear of making the wrong decision, choice anxiety, indecision, second-guessing yourself, terrified of choosing wrong; too many hobbies, cannot commit to one thing, scattered interests, choosing one path, fear of missing out."
  },
  {
    "id": "enc-logic-04",
    "work": "The Encyclopaedia Logic",
    "text": "Dialectic is the very nature and essence of everything predicated by mere understanding,—the law of things and of the finite as a whole.",
    "match": "Debate, contradictions, common sense breaking down, paradoxes, seeing both sides, rigid thinking, philosophy, criticism, change, the limits of logic, complexity."
  },
  {
    "id": "enc-logic-05",
    "work": "The Encyclopaedia Logic",
    "text": "In the Dialectical stage these finite characterisations or formulae supersede themselves, and pass into their opposites.",
    "match": "Change, personal transformation, beliefs evolving, outgrowing old ideas, transition, crisis, contradiction leading to growth, learning, adapting, becoming someone new, missing the person you used to be, nostalgia for your old self, wanting yourself back."
  },
  {
    "id": "enc-logic-06",
    "work": "The Encyclopaedia Logic",
    "text": "But the truth of the finite is rather its ideality.",
    "match": "Fear of death, dying, death anxiety, what happens when we die, terror of death, mortality, impermanence, losing something, things falling apart, nothing lasts forever, grief, aging, spiritual perspective, letting go, the finite and the infinite."
  },
  {
    "id": "enc-logic-07",
    "work": "The Encyclopaedia Logic",
    "text": "The examination of knowledge can only be carried out by an act of knowledge. To examine this so-called instrument is the same thing as to know it. But to seek to know before we know is as absurd as the wise resolution of Scholasticus, not to venture into the water until he had learned to swim.",
    "match": "Overthinking and analysis paralysis; waiting until you are ready; fear of starting, fear of failure, paralysis before a big project; learning by doing, on-the-job training, perfectionism; 'I need to prepare first'; studying philosophy; imposter syndrome; you learn to swim by swimming."
  },
  {
    "id": "enc-logic-08",
    "work": "The Encyclopaedia Logic",
    "text": "Would any one, who wished for fruit, reject cherries, pears, and grapes, on the ground that they were cherries, pears, or grapes, and not fruit? But when philosophy is in question, the excuse of many is that philosophies are so different, and none of them is the philosophy,—that each is only a philosophy. Such a plea is assumed to justify any amount of contempt for philosophy. And yet cherries too are fruit.",
    "match": "Rejecting philosophy, religion, or traditions because none is the whole truth; pluralism, tolerance; 'all religions differ so none can be true'; throwing the baby out with the bathwater; rejecting cherries, pears, and grapes because none is fruit; learning from many teachers; unity in diversity."
  },
  {
    "id": "enc-logic-09",
    "work": "The Encyclopaedia Logic",
    "text": "It marks the diseased state of the age when we see it adopt the despairing creed that our knowledge is only subjective, and that beyond this subjective we cannot go. Whereas, rightly understood, truth is objective, and ought so to regulate the conviction of every one, that the conviction of the individual is stamped as wrong when it does not agree with this rule.",
    "match": "Relativism and 'my truth'; conviction without evidence, sincerity taken as proof; conspiracy theories, fake news, echo chambers, propaganda; 'it's true for me'; opinion culture, social media certainty; objective truth and standards of evidence; being convinced of nonsense; moral relativism; standing up for facts."
  },
  {
    "id": "enc-logic-10",
    "work": "The Encyclopaedia Logic",
    "text": "Think for yourself, is a phrase which people often use as if it had some special significance. The fact is, no man can think for another, any more than he can eat or drink for him: and the expression is a pleonasm.",
    "match": "Thinking for yourself; independent thought, autonomy, education, free inquiry; nobody can eat, drink, or think for you; self-reliance, intellectual freedom; questioning authority, rejecting dogma; the loneliness and responsibility of thinking; 'use your own mind'; not outsourcing your brain."
  },
  {
    "id": "enc-logic-11",
    "work": "The Encyclopaedia Logic",
    "text": "Every man is a whole world of conceptions, that lie buried in the night of the “Ego.” It follows that the “Ego” is the universal in which we leave aside all that is particular, and in which at the same time all the particulars have a latent existence. In other words, it is not a mere universality and nothing more, but the universality which includes in it everything.",
    "match": "Inner life, hidden depths, every person is a whole world; loneliness and feeling unseen; empathy, trying to understand another person; dreams, imagination, memory, the unconscious; you never fully know anyone; being underestimated; 'still waters run deep'; rich interior life, self-worth."
  },
  {
    "id": "enc-logic-12",
    "work": "The Encyclopaedia Logic",
    "text": "The man who will do something great must learn, as Goethe says, to limit himself. The man who, on the contrary, would do everything, really would do nothing, and fails.",
    "match": "Focus, commitment, and choosing one path; too many hobbies, scattered interests, FOMO, distraction; doing everything means doing nothing; Goethe's advice to limit yourself; finishing a project, specialization, career focus; fear of missing out; the discipline of saying no; one definite point."
  },
  {
    "id": "enc-logic-13",
    "work": "The Encyclopaedia Logic",
    "text": "It is the fashion of youth to dash about in abstractions: but the man who has learnt to know life steers clear of the abstract ‘either—or,’ and keeps to the concrete.",
    "match": "Black-and-white thinking, absolutism, 'either-or' mentality; youth and inexperience rushing into abstractions; growing up, life experience, nuance, maturity; political ideologues, purity tests, armchair radicals; the concrete versus the abstract; wisdom, realism, both-and thinking, growing out of slogans."
  },
  {
    "id": "enc-logic-14",
    "work": "The Encyclopaedia Logic",
    "text": "Man, if he wishes to be actual, must be-there-and-then, and to this end he must set a limit to himself. People who are too fastidious towards the finite never reach actuality, but linger lost in abstraction, and their light dies away.",
    "match": "Commitment, limits, and becoming real; fear of being tied down, keeping all options open, refusing to choose; perfectionism and daydreaming that never touches reality; 'too fastidious towards the finite'; taking a form, making a decision, limitation as condition of actuality; light dying in abstraction."
  },
  {
    "id": "enc-logic-15",
    "work": "The Encyclopaedia Logic",
    "text": "To suppose that by stepping out and away into that infinity we release ourselves from the finite, is in truth but to seek the release which comes by flight. But the man who flees is not yet free: in fleeing he is still conditioned by that from which he flees.",
    "match": "Running away from problems, wanderlust, restlessness, endless moving, quitting jobs or relationships, chasing a new city or partner; fleeing as escape; 'wherever you go, there you are'; the past follows you; rebound relationships, escape from yourself; freedom is not flight; conditioned by what you flee."
  },
  {
    "id": "enc-logic-16",
    "work": "The Encyclopaedia Logic",
    "text": "The atom, in fact, is itself a thought; and hence the theory which holds matter to consist of atoms is a metaphysical theory. Newton gave physics an express warning to beware of metaphysics, it is true; but, to his honour be it said, he did not by any means obey his own warning. The only mere physicists are the animals: they alone do not think: while man is a thinking being and a born metaphysician.",
    "match": "Materialism and scientism; 'I'm not philosophical, I'm practical'; physics and atoms; everyone has metaphysical assumptions; the myth of pure empirical thinking; science versus philosophy; 'only animals do not think metaphysics'; reductionism, explaining everything by particles; critiquing bad metaphysics, unexamined frameworks."
  },
  {
    "id": "enc-logic-17",
    "work": "The Encyclopaedia Logic",
    "text": "A quantitative change takes place, apparently without any further significance: but there is something lurking behind, and a seemingly innocent change of quantity acts as a kind of snare, to catch hold of the quality.",
    "match": "Small changes adding up; habits, gradual weight gain, creeping debt, growing distance in a relationship; burnout building quietly; 'the straw that broke the camel's back'; boiling frog, tipping points, compound effects; a little more or less; quantitative change becoming qualitative change; subtle erosion, big consequences."
  },
  {
    "id": "enc-logic-18",
    "work": "The Encyclopaedia Logic",
    "text": "The refutation of a philosophy, therefore, only means that its barriers are crossed, and its special principle reduced to a factor in the completer principle that follows. Thus the history of philosophy, in its true meaning, deals not with a past, but with an eternal and veritable present: and, in its results, resembles not a museum of the aberrations of the human intellect, but a Pantheon of Godlike figures.",
    "match": "History of ideas, tradition, legacy; old philosophies and religions as ancestors, not errors; learning from the past; 'standing on the shoulders of giants'; refuting thinkers by carrying their insights forward; pantheons of thought; honoring predecessors; education; what remains alive from the past."
  },
  {
    "id": "enc-logic-19",
    "work": "The Encyclopaedia Logic",
    "text": "Essence we may certainly regard as past Being, remembering however meanwhile that the past is not utterly denied, but only laid aside and thus at the same time preserved. Thus, to say, Caesar was in Gaul, only denies the immediacy of the event, but not his sojourn in Gaul altogether. That sojourn is just what forms the import of the proposition, in which however it is represented as over and gone.",
    "match": "Memory and the past; 'what's past is not gone'; former selves, childhood, old relationships, grief for what was; the past preserved and transformed, not erased; nostalgia, hindsight, legacy; 'Caesar was in Gaul'; holding what is over and gone; integrating your history."
  },
  {
    "id": "enc-logic-20",
    "work": "The Encyclopaedia Logic",
    "text": "Sophistry lies in the formal circumstance of teaching it by grounds which are as available for attack as for defence. In a time so rich in reflection and so devoted to raisonnement as our own, he must be a poor creature who cannot advance a good ground for everything, even for what is worst and most depraved. Everything in the world that has become corrupt has had good ground for its corruption.",
    "match": "Rationalizing bad behavior; clever excuses, lawyers, pundits, 'there are good reasons on both sides'; smart people defending terrible things; moral relativism, bad-faith arguments, 'everything happens for a reason'; corruption with good grounds; manipulating arguments; spin, sophistry, plausible deniability."
  },
  {
    "id": "enc-logic-21",
    "work": "The Encyclopaedia Logic",
    "text": "As a man is outwardly, that is to say in his actions (not of course in his merely bodily outwardness), so is he inwardly: and if his virtue, morality, &c. are only inwardly his,—that is if they exist only in his intentions and sentiments, and his outward acts are not identical with them, the one half of him is as hollow and empty as the other.",
    "match": "Authenticity and integrity; intentions versus actions; 'I'm a good person inside' excuses; hypocrisy, saying one thing and doing another; 'by their fruits ye shall know them'; actions speak louder than words; accountability, excuses, being two-faced; half a person when inward and outward do not match."
  },
  {
    "id": "enc-logic-22",
    "work": "The Encyclopaedia Logic",
    "text": "In passing judgment on men who have accomplished something great and good, we often make use of the false distinction between inward and outward. All that they have accomplished, we say, is outward merely; inwardly they were acting from some very different motive, such as a desire to gratify their vanity or other unworthy passion. This is the spirit of envy. Incapable of any great action of its own, envy tries hard to depreciate greatness and to bring it down to its own level.",
    "match": "Envy, jealousy, cynicism; tearing down successful people; 'they only did it for the money or fame'; haters, tall poppy syndrome; 'all great people are secretly selfish'; gossip, sneering at heroes; 'no good deed goes unpunished'; realizing your dislike of a successful person is envy."
  },
  {
    "id": "enc-logic-23",
    "work": "The Encyclopaedia Logic",
    "text": "The education and instruction of a child aim at making him actually and for himself what he is at first potentially and therefore for others, viz. for his grown-up friends. The reason, which at first exists in the child only as an inner possibility, is actualised through education: and conversely, the child by these means becomes conscious that the goodness, religion, and science which he had at first looked upon as an outward authority, are his own and inward nature.",
    "match": "Education and parenting; raising children to own their values; turning outer authority into inner conviction; teaching, mentoring, schools; why we educate; growing up, independence, self-education; goodness and religion becoming one's own; parents' rules becoming personal; intrinsic motivation versus obedience."
  },
  {
    "id": "enc-logic-24",
    "work": "The Encyclopaedia Logic",
    "text": "The less education a man has, or, in other words, the less he knows of the specific connexions of the objects to which he directs his observations, the greater is his tendency to launch out into all sorts of empty possibilities. An instance of this habit in the political sphere is seen in the pot-house politician. In practical life too it is no uncommon thing to see ill-will and indolence slink behind the category of possibility, in order to escape definite obligations.",
    "match": "Wishful thinking, 'anything is possible', endless speculation; 'what if', too many options, daydreaming, procrastination; armchair pundits and barstool politicians; conspiracy theories, gambling; 'there's still a chance'; fantasizing instead of acting; the less you know, the more possibilities you see; escaping obligations."
  },
  {
    "id": "enc-logic-25",
    "work": "The Encyclopaedia Logic",
    "text": "For thinking means that, in the other, one meets with one’s self. — It means a liberation, which is not the flight of abstraction, but consists in that which is actual having itself not as something else, but as its own being and creation, in the other actuality with which it is bound up by the force of necessity. As existing in an individual form, this liberation is called I: as developed to its totality, it is free Spirit; as feeling, it is Love.",
    "match": "Love, belonging, and understanding; finding yourself in another person; thinking as meeting yourself in the other; being at home in a relationship, family, or community; liberation through understanding, not escape; free spirit, love as freedom; acceptance of necessity; friendship, intimacy, compassion, bliss."
  },
  {
    "id": "enc-logic-26",
    "work": "The Encyclopaedia Logic",
    "text": "Only in Christendom is man respected as man, in his infinitude and universality. What the slave is without, is the recognition that he is a person: and the principle of personality is universality. The master looks upon his slave not as a person, but as a selfless thing. The slave is not himself reckoned an “I”;—his “I” is his master.",
    "match": "Human dignity and universal rights; racism, xenophobia, nativism, sexism, dehumanization; seeing another person as a person, not a thing; slavery, exploitation; 'us versus them'; the master-slave dynamic; everyone has infinite worth; 'I am someone'; humanism, equality, recognition, respect for the foreigner."
  },
  {
    "id": "enc-logic-27",
    "work": "The Encyclopaedia Logic",
    "text": "Only out of this error does the truth arise. In this fact lies the reconciliation with error and with finitude. Error or other-being, when superseded, is still a necessary dynamic element of truth: for truth can only be where it makes itself its own result.",
    "match": "Mistakes, failure, and learning; being wrong as part of finding truth; trial and error, science, experimentation; perfectionism, fear of error; reconciliation with error and finitude; 'only out of error does truth arise'; growth through mistakes; accepting imperfections; research, debugging, practice; truth as a result."
  },
  {
    "id": "enc-logic-28",
    "work": "The Encyclopaedia Logic",
    "text": "Truth in the deeper sense consists in the identity between objectivity and the notion. It is in this deeper sense of truth that we speak of a true state, or of a true work of art. These objects are true, if they are as they ought to be, i.e. if their reality corresponds to their notion. When thus viewed, to be untrue means much the same as to be bad.",
    "match": "Truth and authenticity; a 'true friend', a 'true artist', a true work of art; being true to your vocation; living up to your potential; integrity; a bad person as an 'untrue' person; failing your calling; quality, excellence, self-actualization; a thing's own standard."
  },
  {
    "id": "enc-logic-29",
    "work": "The Encyclopaedia Logic",
    "text": "The single members of the body are what they are only by and in relation to their unity. A hand e.g. when hewn off from the body is, as Aristotle has observed, a hand in name only, not in fact.",
    "match": "Community, teamwork, family, belonging; no man is an island; you only make sense in relation to the whole; a hand cut off is no longer a hand; cut off from your group; interdependence, solidarity, cooperation; feeling useless outside your role; loneliness, exile."
  },
  {
    "id": "enc-logic-30",
    "work": "The Encyclopaedia Logic",
    "text": "The young imagine that the world is utterly sunk in wickedness, and that the first thing needful is a thorough transformation. The religious mind, on the contrary, views the world as ruled by Divine Providence, and therefore correspondent with what it ought to be. But this harmony between the ‘is’ and the ‘ought to be’ is not torpid and rigidly stationary. Good, the final end of the world, has being, only while it constantly produces itself.",
    "match": "Youthful idealism and disillusionment; thinking the world is broken and needs total transformation; growing up, accepting the world as both good and becoming; activist burnout; faith in providence; serenity, maturity; the world is already good and always being accomplished; 'be the change'; trust the process."
  },
  {
    "id": "enc-logic-31",
    "work": "The Encyclopaedia Logic",
    "text": "The absolute idea may in this respect be compared to the old man who utters the same creed as the child, but for whom it is pregnant with the significance of a lifetime. Even if the child understands the truths of religion, he cannot but imagine them to be something outside of which lies the whole of life and the whole of the world.",
    "match": "Aging, wisdom, life experience; saying the same words as a child but with a lifetime inside them; how faith, clichés, and proverbs change meaning as you grow; parenting, teaching, grandparents; retirement, midlife; knowing about life versus having lived it; 'youth is wasted on the young'."
  },
  {
    "id": "mind-01",
    "work": "The Philosophy of Mind",
    "text": "The knowledge of Mind is the highest and hardest, just because it is the most “concrete” of sciences.",
    "match": "Who am I? Wanting to understand who you really are; self-knowledge; understanding your own mind; psychology; studying the mind; philosophy of mind; introspection; human nature; therapy; consciousness; self-awareness."
  },
  {
    "id": "mind-02",
    "work": "The Philosophy of Mind",
    "text": "Habit is rightly called a second nature; nature, because it is an immediate being of the soul; a second nature, because it is an immediacy created by the soul.",
    "match": "Daily habits, routines, discipline, automatic behavior, character, forming good habits, breaking bad habits, practice, comfort zone, repetition, second nature; procrastination, putting things off, avoiding work, laziness, lack of discipline, distraction, doomscrolling instead of working; learning a new skill, practicing piano or guitar, keeping a daily practice streak, sticking with it; phone addiction, screen time, compulsive checking, wanting to quit smoking or drinking, addiction."
  },
  {
    "id": "mind-03",
    "work": "The Philosophy of Mind",
    "text": "The ethical principle which is conjoined with the natural generation of the children, and which was assumed to have primary importance in first forming the marriage union, is actually realised in the second or spiritual birth of the children,—in educating them to independent personality.",
    "match": "Parenting, raising kids, children growing up, letting go of children, education, teaching, family, independence, babysitting, homework, child development, raising someone to stand on their own."
  },
  {
    "id": "mind-04",
    "work": "The Philosophy of Mind",
    "text": "The Absolute is Mind (Spirit)—this is the supreme definition of the Absolute. To find this definition and to grasp its meaning and burthen was, we may say, the ultimate purpose of all education and all philosophy.",
    "match": "What is the point of education? Thinking about dropping out of school; the purpose of learning and philosophy for adults, not just children; the meaning of life, what is it all for, why are we here, searching for purpose; education, philosophy, religion, self-discovery, understanding reality, spiritual growth, the Absolute, wisdom."
  },
  {
    "id": "mind-05",
    "work": "The Philosophy of Mind",
    "text": "He begins with Childhood—mind wrapt up in itself. His next step is the fully-developed antithesis, the strain and struggle of a universality which is still subjective (as seen in ideals, fancies, hopes, ambitions) against his immediate individuality. And that individuality marks both the world which, as it exists, fails to meet his ideal requirements, and the position of the individual himself, who is still short of independence and not fully equipped for the part he has to play (Youth).",
    "match": "Growing up, youth, coming of age, idealism versus reality, hopes and ambitions meeting the real world, disillusionment, quarter-life crisis, feeling unprepared for adulthood, not ready for the role you must play; teenage struggles, leaving school, starting out in life."
  },
  {
    "id": "mind-06",
    "work": "The Philosophy of Mind",
    "text": "Last of all comes the finishing touch to this unity with objectivity: a unity which, while on its realist side it passes into the inertia of deadening habit, on its idealist side gains freedom from the limited interests and entanglements of the outward present (Old Age).",
    "match": "Old age, aging, growing old, retirement, slowing down, late-life wisdom, letting go of worldly ambitions, losing interest in status and possessions, feeling stuck in routine, freedom from caring what others think, peace in later life, mortality, grandparents."
  },
  {
    "id": "mind-07",
    "work": "The Philosophy of Mind",
    "text": "Everything is in sensation (feeling): if you will, everything that emerges in conscious intelligence and in reason has its source and origin in sensation; for source and origin just means the first immediate manner in which a thing appears. Let it not be enough to have principles and religion only in the head: they must also be in the heart, in the feeling.",
    "match": "Head versus heart, feelings and intuition, gut feeling, emotional intelligence, believing something in your head but not your heart, faith and feeling, passion for your values, lived experience, integrating thought and emotion; cold logic versus heartfelt conviction, sincerity, authenticity, therapy, mindfulness."
  },
  {
    "id": "mind-08",
    "work": "The Philosophy of Mind",
    "text": "The right psychical treatment therefore keeps in view the truth that insanity is not an abstract loss of reason (neither in the point of intelligence nor of will and its responsibility), but only derangement, only a contradiction in a still subsisting reason;—just as physical disease is not an abstract, i.e. mere and total, loss of health (if it were that, it would be death), but a contradiction in it.",
    "match": "Mental illness, breakdown, madness, depression, anxiety, psychosis, losing your mind, feeling crazy, being told you are irrational, hope for recovery, humane treatment of the mentally ill, still having reason inside the distress, illness as imbalance not total loss, healing, psychiatry, therapy."
  },
  {
    "id": "mind-09",
    "work": "The Philosophy of Mind",
    "text": "Self-consciousness is the truth of consciousness: the latter is a consequence of the former, all consciousness of an other object being as a matter of fact also self-consciousness. The object is my idea: I am aware of the object as mine; and thus in it I am aware of me.",
    "match": "Self-awareness, introspection, knowing yourself, seeing yourself in others, projection, we see things through our own lens, everything reminds you of yourself, mindfulness, identity, consciousness, ego, observing your own mind, journaling, self-knowledge, empathy, recognizing yourself in art or a story."
  },
  {
    "id": "mind-10",
    "work": "The Philosophy of Mind",
    "text": "Thus appetite in its satisfaction is always destructive, and in its content selfish: and as the satisfaction has only happened in the individual (and that is transient) the appetite is again generated in the very act of satisfaction.",
    "match": "Craving, addiction, endless desire, never feeling satisfied, hedonic treadmill, retail therapy, binge eating, doomscrolling, shopping, seeking pleasure, wanting more, consumerism, restlessness, instant gratification, how satisfaction breeds new desire, boredom, emptiness after getting what you wanted, self-indulgence."
  },
  {
    "id": "mind-11",
    "work": "The Philosophy of Mind",
    "text": "The fight of recognition is a life and death struggle: either self-consciousness imperils the other’s like, and incurs a like peril for its own—but only peril, for either is no less bent on maintaining his life, as the existence of his freedom.",
    "match": "Power struggles, fighting for respect, being taken seriously, dignity, pride, conflict, rivalry, standing up for yourself, demanding recognition, feuds, escalating arguments, risking a relationship or a job to be seen as an equal, stubbornness, self-respect, honour, courage in confrontation."
  },
  {
    "id": "mind-12",
    "work": "The Philosophy of Mind",
    "text": "This universal re-appearance of self-consciousness—the notion which is aware of itself in its objectivity as a subjectivity identical with itself and for that reason universal—is the form of consciousness which lies at the root of all true mental or spiritual life—in family, fatherland, state, and of all virtues, love, friendship, valour, honour, fame. But this appearance of the underlying essence may be severed from that essential, and be maintained apart in worthless honour, idle fame, &c.",
    "match": "Love, friendship, family, community, belonging, patriotism, solidarity, being recognized by others, mutual respect, the roots of a good life; honour, fame, reputation, vanity, chasing likes and status, clout, chasing applause, empty praise, celebrity culture, social media fame, wanting to be seen."
  },
  {
    "id": "mind-13",
    "work": "The Philosophy of Mind",
    "text": "The sign is some immediate intuition, representing a totally different import from what naturally belongs to it; it is the pyramid into which a foreign soul has been conveyed, and where it is conserved.",
    "match": "Symbols, signs, language, meaning, symbolism in art and religion, metaphor, the map is not the territory, reading symbols in dreams, translation, words pointing beyond themselves, semiotics, interpretation, hidden meaning, what does it symbolize, the power of a symbol, memorials, flags."
  },
  {
    "id": "mind-14",
    "work": "The Philosophy of Mind",
    "text": "Given the name lion, we need neither the actual vision of the animal, nor its image even: the name alone, if we understand it, is the unimaged simple representation. We think in names.",
    "match": "Thinking in words, language and thought, names, memory, words, vocabulary, abstract thinking, understanding a word versus seeing an image, verbal intelligence, inner speech, reading, naming things, how language shapes thought, concepts, the power of names, learning a language, talking to yourself."
  },
  {
    "id": "mind-15",
    "work": "The Philosophy of Mind",
    "text": "True liberty, in the shape of moral life, consists in the will finding its purpose in a universal content, not in subjective or selfish interests. But such a content is only possible in thought and through thought: it is nothing short of absurd to seek to banish thought from the moral, religious, and law-abiding life.",
    "match": "Freedom, true liberty, selfishness versus the common good, morality, ethics, religion, law, anti-intellectualism, thinking for yourself, why thinking matters in moral and religious life, conscience, values, duty, purpose beyond yourself, critique of blind faith, democracy, citizenship, civic duty."
  },
  {
    "id": "mind-16",
    "work": "The Philosophy of Mind",
    "text": "In consequence of this formalism, passion is neither good nor bad; the title only states that a subject has thrown his whole soul,—his interests of intellect, talent, character, enjoyment,—on one aim and object. Nothing great has been and nothing great can be accomplished without passion. It is only a dead, too often, indeed, a hypocritical moralising which inveighs against the form of passion as such.",
    "match": "Passion, ambition, drive, dedication, wholehearted commitment, throwing yourself into your work, having a calling, single-minded focus, caring deeply about one thing, love for what you do, achievement, greatness, motivation, career purpose, obsession, energy, enthusiasm, sneering at people who care too much."
  },
  {
    "id": "mind-17",
    "work": "The Philosophy of Mind",
    "text": "But, revenge, starting from the interest of an immediate particular personality, is at the same time only a new outrage; and so on without end. This progression, like the last, abolishes itself in a third judgment, which is disinterested—punishment.",
    "match": "Revenge, vengeance, getting even, holding a grudge, retaliation, an eye for an eye, cycle of violence, wanting to hurt someone who hurt you, justice versus revenge, punishment, crime, forgiveness, letting go of bitterness, feuds, toxic payback, mob justice, fair trial, impartial justice."
  },
  {
    "id": "mind-18",
    "work": "The Philosophy of Mind",
    "text": "The law of nature—strictly so called—is for that reason the predominance of the strong and the reign of force, and a state of nature a state of violence and wrong, of which nothing truer can be said than that one ought to depart from it. The social state, on the other hand, is the condition in which alone right has its actuality: what is to be restricted and sacrificed is just the wilfulness and violence of the state of nature.",
    "match": "Politics, human nature, why we need government and laws, state of nature, social contract, the strong preying on the weak, rule of law versus rule by force, anarchy, civilization, violence, security, sacrificing some freedom for peace, life in society, the purpose of the state."
  },
  {
    "id": "mind-19",
    "work": "The Philosophy of Mind",
    "text": "Marriage is of course broken up by the natural element contained in it, the death of husband and wife: but even their union of hearts, as it is a mere “substantiality” of feeling, contains the germ of liability to chance and decay.",
    "match": "Marriage, love, relationship, losing a spouse, death of a partner, grief, widowhood, impermanence, nothing lasts forever, fear of losing the one you love, commitment, the fragility of love, divorce, family bonds, mortality, cherishing time together, how feelings change."
  },
  {
    "id": "mind-20",
    "work": "The Philosophy of Mind",
    "text": "The labour which thus becomes more abstract tends on one hand by its uniformity to make labour easier and to increase production,—on another to limit each person to a single kind of technical skill, and thus produce more unconditional dependence on the social system. The skill itself becomes in this way mechanical, and gets the capability of letting the machine take the place of human labour.",
    "match": "Work, labour, division of labour, specialization, factory work, monotony, automation, machines replacing workers, AI taking jobs, productivity, efficiency, being a small cog in a big system, dependence on employers, alienation, deskilling, technology and the future of work, career choice, repetitive tasks."
  },
  {
    "id": "mind-21",
    "work": "The Philosophy of Mind",
    "text": "This movement is the path of liberation for the spiritual substance, the deed by which the absolute final aim of the world is realised in it, and the merely implicit mind achieves consciousness and self-consciousness. It is thus the revelation and actuality of its essential and completed essence, whereby it becomes to the outward eye a universal spirit—a world-mind.",
    "match": "World history, freedom, progress of humanity, historical change, liberation, purpose of history, where is history going, the arc of history, spirit of the age, providence, collective destiny, upheaval and reform, idealism about history, meaning of world events, hope in dark times."
  },
  {
    "id": "mind-22",
    "work": "The Philosophy of Mind",
    "text": "But as liberty only goes as far as there is thought, the action inspired with the fullness of this indwelling power, the artist’s enthusiasm, is like a foreign force under which he is bound and passive; the artistic production has on its part the form of natural immediacy, it belongs to the genius or particular endowment of the artist,—and is at the same time a labour concerned with technical cleverness and mechanical externalities.",
    "match": "Creativity, artists, inspiration, the muse, genius, talent, artistic production, flow state, being possessed by an idea, where creativity comes from, craft, technique, practice in art, writer's block, composing, painting, making art, the balance of inspiration and hard work, natural gift, creative process."
  },
  {
    "id": "mind-23",
    "work": "The Philosophy of Mind",
    "text": "Irony, which can make every objective reality nought and vain, is itself the emptiness and vanity, which from itself, and therefore by chance and its own good pleasure, gives itself direction and content, remains master over it, is not bound by it,—and, with the assertion that it stands on the very summit of religion and philosophy, falls rather back into the vanity of wilfulness.",
    "match": "Cynicism, sarcasm, irony, mockery, sneering at everything, acting superior, detachment, nihilism, relativism, everything is meaningless, nothing is serious, being too cool to care, armchair cynics, mock philosophy, arrogance, intellectual smugness, hidden emptiness, posing as profound."
  },
  {
    "id": "mind-24",
    "work": "The Philosophy of Mind",
    "text": "But religion is the truth for all men: faith rests on the witness of the spirit, which as witnessing is the spirit in man.",
    "match": "Faith, religion, spirituality, believing in God, personal testimony, inner witness, religious experience, is faith reasonable, religion for everyone, universal truth, the spirit within, prayer, seeking God, doubt and belief, heart religion, holiness, the sacred, church, theology."
  },
  {
    "id": "mind-25",
    "work": "The Philosophy of Mind",
    "text": "The eternal Idea, in full fruition of its essence, eternally sets itself to work, engenders and enjoys itself as absolute Mind.",
    "match": "Philosophy, the Absolute, God, meaning of existence, the whole of reality, why is there something rather than nothing, contemplation, wisdom, the life of the mind, self-realization, joy, creativity, cosmic order, metaphysics, the ultimate purpose of everything, eternity, completion, closing of a journey."
  },
  {
    "id": "right-01",
    "work": "Elements of the Philosophy of Right",
    "text": "What is rational is real; and what is real is rational.",
    "match": "Idealism versus realism, is the world reasonable, accepting reality, plans meeting reality, philosophy, politics, institutions, what exists versus what should be, rationality, pragmatism."
  },
  {
    "id": "right-02",
    "work": "Elements of the Philosophy of Right",
    "text": "When philosophy paints its grey in grey, one form of life has become old, and by means of grey it cannot be rejuvenated, but only known. The owl of Minerva takes its flight only when the shades of night are gathering.",
    "match": "Understanding only in hindsight, philosophy after the fact, old age, looking back on life, realizing what an era meant, history, late wisdom, timing, dusk, endings, reflection; regretting that you did not cherish your youth; nostalgia; time passing too quickly; feeling like you understand life only now; turning 30, a milestone birthday, midlife panic, panicking about your life."
  },
  {
    "id": "right-03",
    "work": "Elements of the Philosophy of Right",
    "text": "A man, who is implicitly rational, must create himself by working through and out of himself and by reconstructing himself within himself, before he can become also explicitly rational.",
    "match": "Self-made, personal growth, forming yourself, discipline, working on yourself, education, becoming mature, overcoming yourself, self-improvement, freedom through effort, shaping your own character; procrastination, self-discipline, building good habits, becoming the person you want to be."
  },
  {
    "id": "right-04",
    "work": "Elements of the Philosophy of Right",
    "text": "There is thus actualized as idea what the will is implicitly. Hence, the abstract conception of the idea of the will is in general the free will which wills the free will.",
    "match": "Freedom, free will, autonomy, making your own choices, self-determination, wanting to be free, independence, self-respect, human rights, the value of liberty; choosing your own path when your parents disapprove; wanting to be a painter or artist against family expectations; having a stable job but dreaming of writing or making art full-time, leaving a safe career to follow a creative calling, day job versus dream."
  },
  {
    "id": "right-05",
    "work": "Elements of the Philosophy of Right",
    "text": "That a reality is the realization of the free will, this is what is meant by a right. Right, therefore, is, in general, freedom as idea.",
    "match": "Rights, justice, law, fairness, being treated fairly, legal trouble, freedom, entitlements, human rights, property, citizenship, what you are owed; disagreeing with the law, unjust laws, civil disobedience, following laws you disagree with, conscience versus legality."
  },
  {
    "id": "right-06",
    "work": "Elements of the Philosophy of Right",
    "text": "A person must give to his freedom an external sphere, in order that he may reach the completeness implied in the idea.",
    "match": "Personal space, property, boundaries, owning things, needing room to be yourself, freedom, home, privacy, material conditions, autonomy, having your own place in the world."
  },
  {
    "id": "right-07",
    "work": "Elements of the Philosophy of Right",
    "text": "Only through the education of his body and mind, mainly by his becoming conscious of himself as free, does he take possession of himself, become his own property, and stand in opposition to others.",
    "match": "Self-education, self-mastery, growing up, taking ownership of yourself, self-discipline, self-awareness, learning, freedom, becoming independent, personal development, knowing yourself, understanding who you really are and becoming your own person."
  },
  {
    "id": "right-08",
    "work": "Elements of the Philosophy of Right",
    "text": "This reference of will to will is the true and peculiar ground on which freedom is realized.",
    "match": "Promises, agreements, contracts, relationships, commitment, trust, mutual recognition, social bonds, cooperation, deals, marriage, keeping your word."
  },
  {
    "id": "right-09",
    "work": "Elements of the Philosophy of Right",
    "text": "The injury which the criminal experiences is inherently just because it expresses his own inherent will, is a visible proof of his freedom and is his right.",
    "match": "Crime, punishment, prison, justice, guilt, wrongdoing, consequences, law, revenge, accountability, being punished, fair punishment, taking responsibility for what you did."
  },
  {
    "id": "right-10",
    "work": "Elements of the Philosophy of Right",
    "text": "The ethical system is the idea of freedom. It is the living good, which has in self-consciousness its knowing and willing, and through the action of self-consciousness its actuality.",
    "match": "Community, shared values, morality, tradition, society, family, civic life, belonging, ethics, duty, social norms, living well with others, the good life."
  },
  {
    "id": "right-11",
    "work": "Elements of the Philosophy of Right",
    "text": "Love is in general the consciousness of the unity of myself with another. I am not separate and isolated, but win my self-consciousness only by renouncing my independent existence, and by knowing myself as unity of myself with another and of another with me.",
    "match": "Love, romance, falling in love, partnership, marriage, intimacy, losing yourself in another, connection, caring for someone, relationships, becoming one with another person; opening up emotionally to your partner, being vulnerable, sharing your feelings, communication in a relationship."
  },
  {
    "id": "right-12",
    "work": "Elements of the Philosophy of Right",
    "text": "Marriage thus rests upon love, confidence, and the socializing of the whole individual existence.",
    "match": "Marriage, long-term relationship, commitment, trust, partnership, building a life together, wedding, spouse, stability, family, sharing a whole life with someone; deciding whether to stay in a safe but loveless relationship; choosing commitment out of love and confidence rather than comfort."
  },
  {
    "id": "right-13",
    "work": "Elements of the Philosophy of Right",
    "text": "Man does not possess by instinct what he is to be, but must first of all acquire it. Upon this is based the child's right to be educated.",
    "match": "Children and education; parenting; raising a child; a child's right to schooling and upbringing; teaching kids; child development; homework; helping a child become who they are; a new parent worrying about raising a child right, parenting anxiety, wanting to do right by your kids."
  },
  {
    "id": "right-14",
    "work": "Elements of the Philosophy of Right",
    "text": "The unskilled workman always makes something different from what he intended, because he is not master of his own hands. A workman is skilled, who produces what he intended, whose subjective action readily accords with his purpose.",
    "match": "Work, career, craftsmanship, practice, skill, competence, feeling clumsy, learning a trade, art, mastery, doing a job well, pride in work, hands-on learning, deliberate practice; learning a new skill, practicing an instrument like piano or guitar, feeling like giving up as a beginner, mastery takes time."
  },
  {
    "id": "right-15",
    "work": "Elements of the Philosophy of Right",
    "text": "The result of the abstraction of skill and means is that men's interdependence or mutual relation is completed. It becomes a thorough necessity. Moreover, the abstraction of production causes work to be continually more mechanical, until it is at last possible for man to step out and let the machine take his place.",
    "match": "Boring job, repetitive work, automation, AI taking jobs, factory work, feeling like a cog, specialization, burnout, modern work, efficiency, alienation, division of labor."
  },
  {
    "id": "right-16",
    "work": "Elements of the Philosophy of Right",
    "text": "Through the dependence and co-operation involved in labour, subjective self-seeking is converted into a contribution towards the satisfaction of the wants of all others.",
    "match": "Teamwork, society, everyone depends on each other, helping others through work, mutual benefit, public service, job, economy, cooperation, division of labor, contribution, interdependence."
  },
  {
    "id": "right-17",
    "work": "Elements of the Philosophy of Right",
    "text": "When a large number of people sink below the standard of living regarded as essential for the members of society, and lose that sense of right, rectitude, and honour which is derived from self-support, a pauper class arises, and wealth accumulates disproportionately in the hands of a few.",
    "match": "Poverty, inequality, homelessness, rich and poor, unfair economy, struggling to pay bills, social welfare, class, systemic injustice, losing self-respect, financial hardship, the wealth gap; money, greed, materialism, capitalism, thinking money is the root of all evil."
  },
  {
    "id": "right-18",
    "work": "Elements of the Philosophy of Right",
    "text": "The state is the march of God in the world; its ground or cause is the power of reason realizing itself as will.",
    "match": "Government, politics, nation, citizenship, patriotism, law, the state, civic duty, authority, public institutions, country, political power, the role of the state; obeying the law, disagreeing with the government, civic obligation."
  },
  {
    "id": "right-19",
    "work": "Elements of the Philosophy of Right",
    "text": "Herein is to be found the ethical element in war. War is not to be regarded as an absolute evil.",
    "match": "War, conflict, military, national crisis, conflict as change, geopolitics, defense, danger, emergency, political tension, armed conflict, soldiers, a nation under threat."
  },
  {
    "id": "right-20",
    "work": "Elements of the Philosophy of Right",
    "text": "The history of the world is the world's court of judgment.",
    "match": "History, legacy, reputation, being judged by history, long-term consequences, future generations, historical figures, reassessing the past, justice over time, world events."
  },
  {
    "id": "right-21",
    "work": "Elements of the Philosophy of Right",
    "text": "At the summit of all actions, including world-historical actions, stand individuals. Each of these individuals is a subjectivity who realizes what is substantive.",
    "match": "Great leaders, making history, individual agency, being at the center of events, ambition, politics, famous people, historical actors, courage, taking action, influence, being the one who acts; a new manager learning to lead a team, managing people, leadership."
  },
  {
    "id": "right-22",
    "work": "Elements of the Philosophy of Right",
    "text": "Free thought cannot be satisfied with what is given to it, whether by the external positive authority of the state or human agreement, or by the authority of internal feelings, the heart, and the witness of the spirit, which coincides unquestioningly with the heart. It is the nature of free thought rather to proceed out of its own self, and hence to demand that it should know itself as thoroughly one with truth.",
    "match": "Questioning authority, blind faith, being told what to think, trusting your feelings, independent thinking, doubt, seeking truth, authenticity, freedom of thought, critical thinking, spiritual searching; leaving a religion or ideology you were raised in; wanting to understand rather than just believe."
  },
  {
    "id": "right-23",
    "work": "Elements of the Philosophy of Right",
    "text": "When reflection, feeling, or whatever other form the subjective consciousness may assume, regards the present as vanity, and thinks itself to be beyond it and wiser, it finds itself in emptiness, and, as it has actuality only in the present, it is vanity throughout.",
    "match": "Cynicism, jadedness, feeling superior to everyone, contempt for the present, disillusionment, sneering at the world, thinking you are wiser than your era, emptiness, meaninglessness, bitter irony, burnout, “nothing matters”; looking down on ordinary life, social media sarcasm, doomerism."
  },
  {
    "id": "right-24",
    "work": "Elements of the Philosophy of Right",
    "text": "To apprehend what is is the task of philosophy, because what is is reason. As for the individual, every one is a son of his time; so philosophy also is its time apprehended in thoughts. It is just as foolish to fancy that any philosophy can transcend its present world, as that an individual could leap out of his time or jump over Rhodes.",
    "match": "Generational influence, being shaped by your era, the spirit of the times, zeitgeist, cannot escape your background, cultural conditioning, historical context, why we believe what our age believes; feeling stuck in your time, blaming society, understanding the past on its own terms."
  },
  {
    "id": "right-25",
    "work": "Elements of the Philosophy of Right",
    "text": "To recognize reason as the rose in the cross of the present, and to find delight in it, is a rational insight which implies reconciliation with reality.",
    "match": "Reconciliation with reality, acceptance, making peace with your life, finding meaning in hardship, serenity, gratitude, seeing beauty amid suffering, contentment, coming to terms with the past, maturity, joy in imperfect circumstances; the rose in the cross, here is the rose here dance, overcoming resentment."
  },
  {
    "id": "right-26",
    "work": "Elements of the Philosophy of Right",
    "text": "The will is a special way of thinking; it is thought translating itself into reality; it is the impulse of thought to give itself reality.",
    "match": "Turning ideas into action, follow-through, ambition, making plans real, procrastination, dreaming versus doing, execution, willpower, making things happen, intention and action, creativity, building something; New Year’s resolutions, starting a project, talking about plans but never acting."
  },
  {
    "id": "right-27",
    "work": "Elements of the Philosophy of Right",
    "text": "“Who will be great,” says Goethe, “must be able to limit himself.” By volition alone man enters actuality, however distasteful it may be to him; for indolence will not desert its own self-brooding, in which it clings to a universal possibility. But possibility is not yet actuality.",
    "match": "Indecision, fear of commitment, perfectionism, keeping all options open, hesitation, procrastination, daydreaming, paralysis, analysis paralysis, wanting to be great, choosing a path, limiting yourself, focus, letting go of possibilities, fear of missing out; dropping out, choosing a career or major, making a hard decision."
  },
  {
    "id": "right-28",
    "work": "Elements of the Philosophy of Right",
    "text": "Ordinary man believes that he is free, when he is allowed to act capriciously, but precisely in caprice is it inherent that he is not free. When I will the rational, I do not act as a particular individual but according to the conception of ethical observance in general. In an ethical act I establish not myself but the thing.",
    "match": "Freedom versus doing whatever you want, discipline, self-control, impulsiveness, giving in to every whim, self-indulgence, acting on impulse, commitments, doing the right thing, integrity, character; “I just want to be free”, resisting the urge to quit, choosing responsibility, growing up."
  },
  {
    "id": "right-29",
    "work": "Elements of the Philosophy of Right",
    "text": "Impulses and inclinations are in the first instance the content of will, and only reflection transcends them. But these impulses are self-directing, crowding upon and jostling one another, and all seeking to be satisfied. To set all but one in the background, and put myself into this one, is to limit and distort myself, since I, in so doing, renounce my universality, which is a system of all the impulses.",
    "match": "Conflicting desires, wanting two incompatible things, inner conflict, addiction, obsession, narrow fixation, choosing one option and losing another, self-control, compulsion, craving; workaholism, love triangle, career versus family, divided heart, being pulled in two directions."
  },
  {
    "id": "right-30",
    "work": "Elements of the Philosophy of Right",
    "text": "Personality implies, in general, a capacity to possess rights, and constitutes the conception and abstract basis of abstract right. This right, being abstract, must be formal also. Its mandate is: Be a person and respect others as persons.",
    "match": "Respect, human dignity, boundaries, treating people as people, not using others, human rights, recognizing someone’s worth, self-respect, personal identity, equality, respect for others; being used or objectified, standing up for yourself, demanding basic respect, “be a person and respect others as persons”."
  },
  {
    "id": "right-31",
    "work": "Elements of the Philosophy of Right",
    "text": "When anyone bases a claim upon his mere formal right, he may be wholly selfish, and often such a claim comes from a contracted heart and mind. Uncivilized man, in general, holds fast to his rights, while a more generous disposition is alert to see all sides of the question.",
    "match": "Stubbornness, insisting you are right, legalism, winning arguments, selfishness, demanding your rights, being uncompromising, seeing both sides, generosity of spirit, cutting people slack, refusing to speak to someone over a small matter; being right versus being kind, family disputes, stubborn co-parenting, legalistic bosses."
  },
  {
    "id": "right-32",
    "work": "Elements of the Philosophy of Right",
    "text": "Since our wants are looked upon as primary, the possession of property appears at first to be a means to their satisfaction; but it is really the first embodiment of freedom and an independent end.",
    "match": "Owning things, property, materialism, consumerism, why we want stuff, money and things, the meaning of ownership, having your own space, possessions, security, independence, buying a house, wanting to feel like you own something; does money buy freedom."
  },
  {
    "id": "right-33",
    "work": "Elements of the Philosophy of Right",
    "text": "I exist for others in my body; that I am free for others is the same thing as that I am free in this outward life. If my body is treated roughly by others, I am treated roughly.",
    "match": "Bodily autonomy, consent, personal space, physical boundaries, being touched without permission, harassment, assault, hitting, physical respect, my body my choice, how my body is treated is how I am treated; pushy partners, workplace touching, boundary violations, respecting someone’s body."
  },
  {
    "id": "right-34",
    "work": "Elements of the Philosophy of Right",
    "text": "If I were to dispose of my whole time, made concrete in work, and all my activity, I would be giving up the essence of my productions. My whole activity and reality, in short, my personality, would be the property of another.",
    "match": "Overwork, selling all your time, burnout, work-life balance, being owned by your job, boundaries at work, selling your soul for money, exhaustion, workaholism, quitting a toxic job, career versus life, “my job consumes me”, freelance rates, overtime, being on call 24/7."
  },
  {
    "id": "right-35",
    "work": "Elements of the Philosophy of Right",
    "text": "Mere promise is different from contract. What I promise to do, give or perform, is future and a mere subjective qualification of my will. I am at liberty to change my promise. But stipulation is already the embodiment of my volition.",
    "match": "Keeping promises, flaking, cancelling plans, breaking your word, reliability, commitment, saying yes then backing out, trust, integrity, being dependable, the difference between a vague wish and a real promise; a friend who always cancels, a partner who does not keep their word."
  },
  {
    "id": "right-36",
    "work": "Elements of the Philosophy of Right",
    "text": "But the free will cannot be absolutely compelled (§5), but only in so far as it does not withdraw (§7) out of the external, to which it is held fast, or out of the imaginative reproduction of the external. It can only be compelled when it allows itself to be compelled.",
    "match": "Peer pressure, manipulation, coercion, standing your ground, being forced to do something, boundaries, saying no, resisting pressure, consent, independence of mind, brainwashing, gaslighting, staying true to yourself; “you can’t make me”, pressure from family or friends, hazing, indoctrination."
  },
  {
    "id": "right-37",
    "work": "Elements of the Philosophy of Right",
    "text": "The Eumenides sleep, but crime wakes them. So it is the criminal’s own deed which judges itself.",
    "match": "Guilt, conscience, consequences catching up, karma, getting away with it, inner judge, remorse, a guilty conscience, your own actions coming back to haunt you, self-sabotage, accountability, the criminal’s own deed judges itself; Eumenides, crimes that wake you at night."
  },
  {
    "id": "right-38",
    "work": "Elements of the Philosophy of Right",
    "text": "Hence its justice is a matter of accident, and for others means only private satisfaction. As revenge is only the positive act of a particular will, it is a new injury. Through this contradiction it becomes an infinite process, the insult being inherited without end from generation to generation.",
    "match": "Revenge, grudges, holding a grudge, eye for an eye, retaliation, feuds, cycle of violence, family vendettas, getting even, insults repaid, forgiveness, letting go, anger, conflict escalation, “an eye for an eye makes the whole world blind”."
  },
  {
    "id": "right-39",
    "work": "Elements of the Philosophy of Right",
    "text": "Uncivilized man is controlled by the forces and occurrences of nature. Children have no moral will, but are guided by their parents. Civilized man is determined from within, and wills that he shall be in all he does.",
    "match": "Growing up, maturity, autonomy, self-direction, becoming your own person, independence, making your own decisions, being raised by parents, childishness, adulting, inner authority, knowing what you want; moving out, taking charge of your life, “when I was a child”, self-governance."
  },
  {
    "id": "right-40",
    "work": "Elements of the Philosophy of Right",
    "text": "But the right of the will in acting is to recognize as its own deed only those results which were consciously in its end and were purposed. That responsibility shall extend to the will only so far as the results were known, is the right of knowledge.",
    "match": "Unintended harm, accidents, blame, guilt, “I didn’t know”, forgiving yourself, responsibility, unintended consequences, negligence versus accident, Oedipus, mistake at work, hurting someone without meaning to, limits of blame, fair judgment, innocence."
  },
  {
    "id": "right-41",
    "work": "Elements of the Philosophy of Right",
    "text": "The principle “In acting neglect the consequences,” and the principle “Judge an act by its consequences, and make them the standard of what is right and good,” belong both alike to the abstract understanding. The consequences are the native form of the act, simply manifest its nature, and are nothing but the act itself. The act cannot scorn and disown them.",
    "match": "Judging by results, unintended consequences, hindsight, taking responsibility, owning your outcomes, actions speaking for themselves, good intentions are not enough, learning from mistakes, accountability, legacy, “the road to hell is paved with good intentions”, judging an act by its consequences."
  },
  {
    "id": "right-42",
    "work": "Elements of the Philosophy of Right",
    "text": "The subject is the series of his acts. If these are a series of worthless productions, the subjectivity of the will is also worthless; if the acts are substantial and sound, so likewise is the inner will of the individual.",
    "match": "You are what you do, actions define character, deeds versus words, self-worth, integrity, proving yourself through work, judging someone by their actions, building a good life, habits, identity, “talk is cheap”, consistency between beliefs and behavior, seeing people’s true colors."
  },
  {
    "id": "right-43",
    "work": "Elements of the Philosophy of Right",
    "text": "The sentence, In magnis voluisse sat est, is right, if it means that one should will something great. But he should also carry it out, otherwise his volition is vain. The laurels of mere willing are dry leaves, which have never been green.",
    "match": "Big dreams, ambition, wanting to do something great, good intentions, follow-through, unrealized potential, procrastination, talking about writing a book, starting a business, planning versus doing, “someday”, wasted talent; merely willing, “I could have been”, accountability."
  },
  {
    "id": "right-44",
    "work": "Elements of the Philosophy of Right",
    "text": "An intention to further my well-being or that of others, rightly called a moral intention, cannot justify a wrong act.",
    "match": "Good intentions, “I meant well”, ends versus means, justifying a wrong act, doing harm for someone’s own good, noble cause, harm reduction, “the road to hell is paved with good intentions”, rationalizing, moral compromise, saying sorry but doing it again."
  },
  {
    "id": "right-45",
    "work": "Elements of the Philosophy of Right",
    "text": "Life, or the totality of ends, has a right against abstract right. For instance, by the theft of a loaf of bread a property is doubtless injured. Still, if the act was the means of prolonging life, it would be wrong to consider it as ordinary theft.",
    "match": "Stealing to survive, poverty, desperation, starving, moral dilemmas, mercy in law, necessity, Les Misérables, Jean Valjean, stealing bread, shoplifting food, homeless, survival, rights versus need, “would you steal a loaf of bread to feed your family”."
  },
  {
    "id": "right-46",
    "work": "Elements of the Philosophy of Right",
    "text": "When the visible world has become untrue to freedom, the will no longer finds itself in the established morality, and is forced to seek the harmony, which the actual world has lost, in the inner ideal life.",
    "match": "Feeling out of place in your society, alienation, living at odds with your values, inner exile, idealism, turning inward, solitude, refusing to accept the world as it is, being a misfit, disappointment with society, conscience versus the world, seeking harmony within; leaving a toxic culture."
  },
  {
    "id": "right-47",
    "work": "Elements of the Philosophy of Right",
    "text": "To evil always belongs the abstraction implied in self-certitude, and man alone, just in so far as he can be evil, is good. Good and evil are inseparable, their unity lying in this, that the conception becomes objective to itself and forthwith, as an object, involves distinction. The evil will wills something that is opposed to the universality of will; but the good will is in accordance with its true conception.",
    "match": "Human nature, capacity for good and evil, moral choice, everyone can become a villain, the banality of evil, self-righteousness, good people doing bad things, freedom to choose, responsibility, darkness within, man alone is good insofar as he can be evil, moral complexity."
  },
  {
    "id": "right-48",
    "work": "Elements of the Philosophy of Right",
    "text": "The agent represents as good, conscientious, and pious an act, which is merely an artifice for the betrayal of others. But by means of what is otherwise good and pious, namely, by good reasons generally, an evil man may find a justification of his evil, transforming evil into something good for himself.",
    "match": "Hypocrisy, two-faced people, self-justification, rationalizing bad behavior, bad faith, pretending to be moral, cheating and making excuses, good reasons for evil, wolves in sheep’s clothing, moral grandstanding, scandals, “holier than thou”, virtue signaling, “I was only following orders”."
  },
  {
    "id": "right-49",
    "work": "Elements of the Philosophy of Right",
    "text": "But when the good heart, good intentions, and subjective conviction are said to decide the value of action, there is no longer any hypocrisy, or, for that matter, evil at all. Since whatever an individual does he can convert into good by the reflective intervention of good intentions and motives; and by virtue of his conviction his act is good. There is no longer any absolute vice or crime.",
    "match": "Sincerity is not enough, good intentions excusing anything, “as long as you believe it”, moral relativism, conviction, everybody thinks they are the good guy, villains who believe they are heroes, justification, conscience, “my heart says it’s right”, ends justifying means, rationalization."
  },
  {
    "id": "right-50",
    "work": "Elements of the Philosophy of Right",
    "text": "The members of this union would disport themselves in the luxury of self-knowledge and selfutterance, and would cherish themselves to their heart’s content. In those persons, who have been called beautiful souls, we find even a more sublime subjectivity, making void all that is objective and shining by the light of its own unreality.",
    "match": "Beautiful soul, self-absorption, navel-gazing, aesthetic purity, spiritual narcissism, people who only talk about their feelings, online echo chambers of mutual validation, self-love, scrupulousness, avoiding action to stay pure, dreamer, “too pure for this world”, feeling superior and empty."
  },
  {
    "id": "right-51",
    "work": "Elements of the Philosophy of Right",
    "text": "When men say we will to be free, they have in mind simply that abstract liberty, of which every definite organization in the state is regarded as a limitation. But duty is not a limitation of freedom, but only of the abstraction of freedom, that is to say, of servitude. In duty we reach the real essence, and gain positive freedom.",
    "match": "Commitment, discipline, responsibility, feeling trapped by obligations, marriage, parenthood, job, duty, structure, self-discipline, growing up, freedom through commitment, enjoying constraints, “duty makes me free”, showing up, keeping a routine, sobriety, religious practice."
  },
  {
    "id": "right-52",
    "work": "Elements of the Philosophy of Right",
    "text": "But from the standpoint of morals a man often looks upon integrity both for himself and others as secondary and unessential. The longing to be unique and peculiar is not satisfied with what is absolute and universal, but only with some situation that is exceptional.",
    "match": "Wanting to be special, main character syndrome, craving extraordinary situations, being bored by ordinary life, integrity, everyday virtue, feeling too good for a normal job, longing for uniqueness, restlessness, “I’m meant for more”, rejecting the ordinary, exceptionalism, boredom."
  },
  {
    "id": "right-53",
    "work": "Elements of the Philosophy of Right",
    "text": "Pedagogy is the art of making men ethical. It looks upon man as natural, and points out the way in which he is to be born again. His first nature must be converted into a second spiritual nature, in such a manner that the spiritual becomes in him a habit.",
    "match": "Habit formation, building good habits, breaking bad habits, self-improvement, education, parenting, character, second nature, discipline, practice, becoming who you are, rehabilitation, personal change, turning values into routine; New Year’s resolutions, daily routine, becoming mature."
  },
  {
    "id": "right-54",
    "work": "Elements of the Philosophy of Right",
    "text": "The objective point of departure, however, is the free consent of the two to become one person. They give up their natural and private personality to enter a unity, which may be regarded as a limitation, but, since in it they attain to a substantive self-consciousness, is really their liberation.",
    "match": "Marriage, commitment, becoming one with someone, losing your freedom in a relationship, giving up independence, finding yourself in love, engagement, wedding, partnership, compromise, shared life, “it’s a limitation but it’s a liberation”, fear of commitment."
  },
  {
    "id": "right-55",
    "work": "Elements of the Philosophy of Right",
    "text": "Marriage shall not be liable to dissolution through passion, since passion is subject to it. But, after all, it is only in itself indissoluble, for, as Christ says, divorce is permitted, but only because of hardness of heart.",
    "match": "Marriage struggles, divorce, falling out of love, staying together for better or worse, passion fading, hard-heartedness, forgiveness in marriage, working through fights, breaking vows, leaving a partner, reconciliation, marriage counseling; “we’ve grown apart”, “till death do us part”."
  },
  {
    "id": "right-56",
    "work": "Elements of the Philosophy of Right",
    "text": "In the child the mother loves her husband, and the father his wife. In the child both parents have their love before their eyes. Whereas in means the marriage tie exists only in an external object, in children it is present in a spiritual being, in whom the parents are loved, and whom they love.",
    "match": "Having a child, parenthood, seeing your partner in your child, new baby, family love, love made visible, becoming parents, raising children, “our love has a face now”, the bond of a family, pride in children, holding your child."
  },
  {
    "id": "right-57",
    "work": "Elements of the Philosophy of Right",
    "text": "Children are potentially free, and life is the direct embodiment of this potential freedom. Hence they are not things, and cannot be said to belong to any one, their parents or others.",
    "match": "Children’s rights, respecting kids, parental authority, treating children as people, not possessions, child autonomy, body autonomy for kids, listening to children, not owning your children, child dignity, parenting with respect, foster care, “children are not property”."
  },
  {
    "id": "right-58",
    "work": "Elements of the Philosophy of Right",
    "text": "Just as no one may be forced to marry, so there must be no positive legal bond to hold together persons, between whom have arisen hostile thoughts and acts. A third authority must, however, intervene to hold intact the right of marriage and the right of the ethical fabric against the inroads of mere opinion, and the accidents of fleeting resolves. It must also distinguish between the effervescence of feeling and total alienation, and have proof of alienation before permitting divorce.",
    "match": "Divorce, ending a marriage, legal separation, irreconcilable differences, when to end a relationship, total alienation versus a passing quarrel, abusive marriage, staying for the kids, legal freedom to leave a dead marriage, no-fault divorce, dissolution of marriage."
  },
  {
    "id": "right-59",
    "work": "Elements of the Philosophy of Right",
    "text": "The ethical or social dismemberment of the family occurs when the children have grown to be free personalities. They are recognized as legal persons, when they have attained their majority. They are then capable both of possessing free property of their own and of founding their own families, sons as heads of the family, and daughters as wives.",
    "match": "Children growing up, leaving home, empty nest, adult children, becoming independent, parents letting go, turning 18, moving out, graduation, children’s milestones, family changing, “my baby is all grown up”, cutting the apron strings, marriage of a child, pride and loss."
  },
  {
    "id": "right-60",
    "work": "Elements of the Philosophy of Right",
    "text": "We call those men educated or cultured, who can perform all that others do without exhibiting any oddities of behaviour. Uneducated men thrust their eccentricities upon your notice, and do not act according to the universal qualities of the object. It easily happens that the uneducated man wounds the feelings of others, since he lets himself go, and does not trouble himself about their sensibilities.",
    "match": "Manners, consideration, being considerate, social skills, etiquette, hurting someone without meaning to, “that’s just how I am”, eccentricity, being cultured, education, self-awareness, empathy, rudeness, consideration for others, tact, knowing how to behave, growing up."
  },
  {
    "id": "right-61",
    "work": "Elements of the Philosophy of Right",
    "text": "Culture or education is, as we may thus conclude, in its ultimate sense a liberation, and that of a high kind. Its task is to make possible the infinitely subjective substantiality of the ethical life. In the process we pass upwards from the direct and natural existence to what is spiritual and has the form of the universal.",
    "match": "Education, self-cultivation, growth, liberation through learning, the hard work of becoming educated, studying, personal development, overcoming narrowness, discipline of the mind, Bildung, culture, maturity, becoming your best self, liberal arts, lifelong learning, “education is freedom”."
  },
  {
    "id": "right-62",
    "work": "Elements of the Philosophy of Right",
    "text": "What the English call “comfortable” is something endless and inexhaustible. Every condition of comfort reveals in turn its discomfort, and these discoveries go on for ever. Hence the new want is not so much a want of those who have it directly, but is created by those who hope to make profit from it.",
    "match": "Comfort, coziness, always wanting more, hedonic treadmill, consumerism, buying new things, upgrades, restlessness, never satisfied, luxury, advertising, “the new phone will make me happy”, upgrading your lifestyle, minimalism, endless wants, comfort becoming discomfort."
  },
  {
    "id": "right-63",
    "work": "Elements of the Philosophy of Right",
    "text": "Both the desire for equality, including the imitation of others, and also the desire of each person to be unique, become real sources of the multiplication and extension of wants.",
    "match": "Keeping up with the Joneses, comparison, jealousy, envy, FOMO, social media comparison, trends, imitation, wanting to fit in, wanting to stand out, fashion, status, buying things for appearances, following the crowd, chasing uniqueness, rivalry, consumer culture."
  },
  {
    "id": "right-64",
    "work": "Elements of the Philosophy of Right",
    "text": "Youth is specially apt to struggle against the proposal that it should decide upon a particular vocation, on the ground that any decision is a limitation of its universal scope and a mere external necessity. This aloofness is a product of the abstract thinking, which clings to the universal and unreal.",
    "match": "Quarter-life crisis, choosing a career, picking a major, fear of commitment, keeping options open, wanderlust, indecision, feeling any choice limits you, twenties, youth, perfectionism, “I want to keep my options open”, fear of missing out, choosing a path, dropping out, career anxiety."
  },
  {
    "id": "right-65",
    "work": "Elements of the Philosophy of Right",
    "text": "Man must be accounted a universal being, not because he is a Jew, Catholic, Protestant, German, or Italian, but because he is a man. This thinking or reflective consciousness, is of infinite importance.",
    "match": "Common humanity, equality, racism, nationalism, tribal identity, prejudice, religion, nationality, being human first, universal rights, cosmopolitanism, immigration, tolerance, “we are all human”, identity politics, belonging to a group, humanity."
  },
  {
    "id": "right-66",
    "work": "Elements of the Philosophy of Right",
    "text": "The sun and the planets have laws, but they do not know them. Barbarians are ruled by impulses, customs, feelings, but have no consciousness of them. When right is established as law and known, all random intuitions and opinions, revenge, compassion, and self-interest, fall away. Only then does right attain its true character and receive its due honour.",
    "match": "Rule of law, fairness, impartial justice, laws versus personal feelings, revenge, bias, self-interest, civilization, predictable rules, public justice, mob rule, corruption, judges, police, order, “no one is above the law”, transparency, legal system, arbitrary power."
  },
  {
    "id": "right-67",
    "work": "Elements of the Philosophy of Right",
    "text": "The subjective element of poverty, or generally the distress, to which the individual is by nature exposed, requires subjective assistance, both in view of the special circumstances, and out of sympathy and love. Here, amidst all general arrangements, morality finds ample room to work. But since the assistance is in its own nature and in its effects casual, the effort of society shall be to discover a general remedy for penury and to do without random help.",
    "match": "Charity, helping the poor, volunteering, random acts of kindness, sympathy, donations, soup kitchens, welfare, solving homelessness, systemic change, mutual aid, compassion, good intentions versus lasting solutions, “teach a man to fish”, GoFundMe, holiday giving."
  },
  {
    "id": "right-68",
    "work": "Elements of the Philosophy of Right",
    "text": "There arises the seeming paradox that the civic community when excessively wealthy is not rich enough. It has not sufficient hold of its own wealth to stem excess of poverty and the creation of paupers.",
    "match": "Wealth inequality, rich country with poverty, homelessness, paradox of plenty, why poverty persists, economics, welfare, billionaires, distribution of wealth, hunger amid abundance, systemic poverty, taxes, charity, “the poor will always be with you”, modern capitalism."
  },
  {
    "id": "right-69",
    "work": "Elements of the Philosophy of Right",
    "text": "As the family was the first, so the corporation, grounded upon the civic community, constitutes the second ethical root or basis of the state.",
    "match": "Work community, professional community, union, guild, belonging at work, second family, chosen family, colleagues, solidarity, professional identity, association, trade, craft, honor, mutual recognition, community beyond blood, “my coworkers are my family”."
  },
  {
    "id": "right-70",
    "work": "Elements of the Philosophy of Right",
    "text": "The different interests of producers and consumers may come into conflict, and, although the right relation between the two may on the whole arise of its own accord, yet the adjustment of the two calls for a regulation standing above both sides and put into operation consciously.",
    "match": "Consumer protection, regulation, market fairness, government oversight, price gouging, food safety, monopolies, public interest, “the market can’t fix everything”, supervision, regulatory agencies, producers versus consumers, strikes, price controls, inflation, rent control, oversight of business."
  },
  {
    "id": "right-71",
    "work": "Elements of the Philosophy of Right",
    "text": "By patriotic feeling is frequently understood merely a readiness to submit to exceptional sacrifices or do exceptional acts. But in reality it is the sentiment which arises in ordinary circumstances and ways of life, and is wont to regard the commonweal as its substantive basis and end.",
    "match": "Everyday patriotism, quiet citizenship, doing your part, community service, volunteering, paying taxes, voting, neighborliness, ordinary responsibility, patriotism beyond flag-waving, public spirit, common good, “ask not what your country can do for you”, civic duty, small acts of service."
  },
  {
    "id": "right-72",
    "work": "Elements of the Philosophy of Right",
    "text": "Uneducated men delight in surface-reasonings and fault-findings. Fault-finding is an easy matter but hard is it to know the good and its inner necessity. Education always begins with fault-finding, but when full and complete sees in everything the positive.",
    "match": "Criticism, cynicism, fault-finding, complaining, negativity, judging others, nitpicking, fault-finding is easy, education, maturity, seeing the good, appreciating what works, constructive criticism, contrarianism, “everybody’s a critic”, online complaining, learning to see the positive."
  },
  {
    "id": "right-73",
    "work": "Elements of the Philosophy of Right",
    "text": "If any one goes safe through the streets at night, it does not occur to him that it could be otherwise. The habit of feeling secure has become a second nature, and we do not reflect that it is first brought about by the agency of special institutions. Often it is imagined that force holds the state together, but the binding cord is nothing else than the deep-seated feeling of order, which is possessed by all.",
    "match": "Safety, walking home at night without fear, taking public safety for granted, police, institutions, trust in the state, civilization, order, quiet streets, security, law-abiding neighbors, 'you don't notice it until it's gone', public services, life in a well-policed society."
  },
  {
    "id": "right-74",
    "work": "Elements of the Philosophy of Right",
    "text": "In opposition to that kind of truth which wraps itself up in the subjectivity of feeling and imagination, the real truth consists in the tremendous transition of the inner into the outer, of the visions of reason into reality.",
    "match": "Turning ideals into reality, making dreams real, putting beliefs into action, idealism, vision, incarnation, the inner becoming outer, changing the world, politics, making a difference, building institutions, history, “starry-eyed dreamer becomes builder”, truth becoming reality."
  },
  {
    "id": "right-75",
    "work": "Elements of the Philosophy of Right",
    "text": "A constitution is not a mere manufacture, but the work of centuries. It is the idea and the consciousness of what is reasonable, in so far as it is developed in a people. Hence no constitution is merely created.",
    "match": "Institutions, tradition, slow change, constitutional reform, politics, national character, why imported systems fail, patience, building something lasting, custom, culture, gradual reform, “a constitution is not a machine”, revolution versus evolution, social change."
  },
  {
    "id": "right-76",
    "work": "Elements of the Philosophy of Right",
    "text": "Out of the sovereignty of the monarch flows the right of pardoning criminals. Only to sovereignty belongs that realization of the power of the spirit, which consists in regarding what has happened as not having happened, and cancels crime by forgiving and forgetting.",
    "match": "Forgiveness, pardoning, mercy, letting go, moving past a mistake, second chances, forgiving and forgetting, cancellation of debt, clemency, parole, redemption, grace, grudge, reconciliation, “forgive and forget”, mercy versus justice, start fresh."
  },
  {
    "id": "right-77",
    "work": "Elements of the Philosophy of Right",
    "text": "Representation is based upon confidence; but confidence is different from simply casting a vote. To be guided by the majority of votes is antagonistic to the principle that I must meet my duty as a particular person. We have confidence in a person when we believe in his insight and his willingness to treat my affair as his own according to the best light of his knowledge and conscience.",
    "match": "Voting and representation; electing a representative; confidence in a delegate; what it means to be represented; choosing a leader; parliamentary representation; trustworthiness and responsibility of representatives; character and insight in politics; not merely counting votes."
  },
  {
    "id": "right-78",
    "work": "Elements of the Philosophy of Right",
    "text": "Public opinion deserves, therefore, to be esteemed and despised; to be despised in its concrete consciousness and expression, to be esteemed in its essential basis. At best, its inner nature makes merely an appearance in its concrete expression, and that, too, in a more or less troubled shape.",
    "match": "Public opinion, peer pressure, popularity, critics, social media, approval, reputation, fickle crowds, what others think, being praised and despised at once, public sentiment, mass opinion, polls, cancel culture, “you can’t please everyone”, reading the crowd."
  },
  {
    "id": "right-79",
    "work": "Elements of the Philosophy of Right",
    "text": "True bravery in civilized peoples consists in a readiness to offer up oneself in the service of the state, so that the individual counts only as one amongst many. Not personal fearlessness, but the taking of one’s place in a universal cause, is the valuable feature of it.",
    "match": "Courage, bravery, teamwork, cooperation, solidarity, military, self-sacrifice, fighting for a cause, being one of many, unity, collective action, not personal glory, heroism, sports team, soldiers, firefighters, “we over me”, cowardice, discipline."
  },
  {
    "id": "right-80",
    "work": "Elements of the Philosophy of Right",
    "text": "Just as the movement of the ocean prevents the corruption which would be the result of perpetual calm, so by war people escape the corruption which would be occasioned by a continuous or eternal peace.",
    "match": "Peace, comfort zone, stagnation, complacency, need for challenge, conflict, crisis, struggles that strengthen us, hardship, growth through difficulty, restlessness, “what doesn’t kill you”, the calm before the storm, dynamism, war, avoiding struggle, atrophy."
  },
  {
    "id": "right-81",
    "work": "Elements of the Philosophy of Right",
    "text": "Although in war there prevails force, contingency, and absence of right, states continue to recognize one another as states. In this fact is implied a covenant, by virtue of which each state retains absolute value. Hence, war, even when actively prosecuted, is understood to be temporary, and in international law is recognized as containing the possibility of peace. Ambassadors, also, are to be respected. War is not to be waged against internal institutions, or the peaceable family and private life, or private persons.",
    "match": "War, armed conflict, rules of war, peace, diplomacy, treating enemies humanely, limits of conflict, ceasefire, protecting civilians, international law, prisoners, violence, soldiers, troops, just war, “even in war there are rules”, ending conflict, enemies."
  },
  {
    "id": "right-82",
    "work": "Elements of the Philosophy of Right",
    "text": "Moreover, world-history is not a court of judgment, whose principle is force, nor is it the abstract and irrational necessity of a blind fate. It is self-caused and self-realized reason, and its actualized existence in spirit is knowledge. Hence, its development issuing solely out of the conception of its freedom is a necessary development of the elements of reason.",
    "match": "Fate, destiny, meaning of history, is history going somewhere, progress, faith in humanity, randomness, blind chance, “everything happens for a reason”, world events, philosophy of history, purpose, reason, optimism, hope for the future."
  },
  {
    "id": "right-83",
    "work": "Elements of the Philosophy of Right",
    "text": "The history of spirit is its overt deeds, for only what it does it is, and its deed is to make itself as a spirit the object of its consciousness, to explain and lay hold upon itself by reference to itself.",
    "match": "Identity, you are what you do, self-knowledge, reflection, legacy, deeds not words, knowing yourself, personal growth, reinvention, history, self-expression, action, making your mark, self-discovery, “by their deeds you shall know them”."
  },
  {
    "id": "right-84",
    "work": "Elements of the Philosophy of Right",
    "text": "States, peoples, and individuals are established upon their own particular definite principle, which has systematized reality in their constitutions and in the entire compass of their surroundings. Of this systematized reality they are aware, and in its interests are absorbed. Yet are they the unconscious tools and organs of the world-spirit, through whose inner activity the lower forms pass away.",
    "match": "Being part of something bigger, unintended consequences, historical change, feeling small, instruments of history, purpose, fate, collective movements, social change, “we make history but not as we intend”, generational change, politics, invisible hands, pawn or player."
  },
  {
    "id": "right-85",
    "work": "Elements of the Philosophy of Right",
    "text": "But this extreme is the absolute turning-point, and in it spirit finds the infinite and yet positive nature of its own inner being.",
    "match": "Hitting rock bottom, despair, loss, grief, breakdown, turning point, dark night of the soul, finding inner strength, recovery, reinvention, rebirth, crisis, everything falling apart, “the night is darkest before the dawn”, transformation through suffering."
  },
  {
    "id": "history-01",
    "work": "Lectures on the Philosophy of History",
    "text": "The History of the world is none other than the progress of the consciousness of Freedom; a progress whose development according to the necessity of its nature, it is our business to investigate.",
    "match": "Progress, history, human rights, social change, optimism, the long arc of justice, freedom expanding, political progress, setbacks in social movements, hope for the future, losing faith in humanity, believing things can get better, climate change and hope for the planet; wanting to change the world but feeling powerless, wanting to make a difference, activism."
  },
  {
    "id": "history-02",
    "work": "Lectures on the Philosophy of History",
    "text": "We may affirm absolutely that nothing great in the World has been accomplished without passion.",
    "match": "Passion for a big goal; ambition; starting a business or venture; career drive; enthusiasm; love for what you do; dedication; purpose; throwing yourself into a project, art, or cause; wanting to change the world, making a difference, activism, doing something that matters; what makes great achievements possible."
  },
  {
    "id": "history-03",
    "work": "Lectures on the Philosophy of History",
    "text": "This may be called the cunning of reason—that it sets the passions to work for itself, while that which develops its existence through such impulsion pays the penalty, and suffers loss.",
    "match": "Unintended consequences, plans going wrong, things working out indirectly, politics, markets, fate, hidden forces, sacrifice for a bigger outcome, irony of history, not getting what you wanted."
  },
  {
    "id": "history-04",
    "work": "Lectures on the Philosophy of History",
    "text": "But what experience and history teach is this—that peoples and governments never have learned anything from history, or acted on principles deduced from it.",
    "match": "Learning from history, repeating mistakes, ignoring advice, warnings, parents' advice, politics repeating itself, stubbornness, studying history, doomscrolling and losing faith in humanity, cynicism about human improvement, people never learn."
  },
  {
    "id": "history-05",
    "work": "Lectures on the Philosophy of History",
    "text": "The History of the World is the discipline of the uncontrolled natural will, bringing it into obedience to a Universal principle and conferring subjective freedom. The East knew and to the present day knows only that One is Free; the Greek and Roman world, that some are free; the German World knows that All are free.",
    "match": "Growing up, self-discipline, civilization, freedom, the history of freedom, laws, restraint, maturity, social progress, political systems, obedience, taming your impulses."
  },
  {
    "id": "history-06",
    "work": "Lectures on the Philosophy of History",
    "text": "The History of the World is not the theatre of happiness. Periods of happiness are blank pages in it, for they are periods of harmony—periods when the antithesis is in abeyance.",
    "match": "Happiness, hard times, looking for happiness, periods of peace, history, meaning of life, suffering, progress, contentment, boredom, calm times, what happiness is really for; why bad things happen to good people; the problem of evil; feeling empty after achieving your goals; 'is that all there is?'; climate change and hopelessness about the future."
  },
  {
    "id": "history-07",
    "work": "Lectures on the Philosophy of History",
    "text": "The State is the Divine Idea as it exists on Earth.",
    "match": "Politics, country, nation, government, patriotism, the state, community, civic duty, laws, public life, society, institutions, political belonging."
  },
  {
    "id": "history-08",
    "work": "Lectures on the Philosophy of History",
    "text": "Historical men—World-Historical Individuals—are those in whose aims such a general principle lies.",
    "match": "Historical figures, leaders, history makers, ambition, being ahead of your time, politics, influence, legacy, visionaries, change makers, people who shape an era; becoming a new manager and learning to lead a team; understanding why people follow authoritarian leaders, demagogues, strongmen, populism, and the cult of personality."
  },
  {
    "id": "history-09",
    "work": "Lectures on the Philosophy of History",
    "text": "World-historical men—the Heroes of an epoch—must, therefore, be recognized as its clear-sighted ones; their deeds, their words are the best of that time. Great men have formed purposes to satisfy themselves, not others.",
    "match": "Great leaders, heroes, wanting to be famous and remembered, changing the world, politics, revolutionaries, visionaries, being misunderstood, ambition, legacy, history, following your own purpose, wanting everyone to know your name; celebrity worship, fandom, idolizing famous people, hero worship, why people admire celebrities."
  },
  {
    "id": "history-10",
    "work": "Lectures on the Philosophy of History",
    "text": "America is therefore the land of the future, where, in the ages that lie before us, the burden of the World's History shall reveal itself.",
    "match": "New beginnings, the future, moving to a new country, America, optimism, starting over after being fired or losing your job, the unknown future, adventure, immigration, a fresh start, what comes next."
  },
  {
    "id": "history-11",
    "work": "Lectures on the Philosophy of History",
    "text": "The only Thought which Philosophy brings with it to the contemplation of History, is the simple conception of Reason; that Reason is the Sovereign of the World; that the history of the world, therefore, presents us with a rational process.",
    "match": "Philosophy of history, the meaning of history, faith in reason, a rational universe, order versus chaos, world events, optimism, purpose, political theory, making sense of the news."
  },
  {
    "id": "history-12",
    "work": "Lectures on the Philosophy of History",
    "text": "According to this abstract definition it may be said of Universal History, that it is the exhibition of Spirit in the process of working out the knowledge of that which it is potentially.",
    "match": "History, self-development, collective learning, humanity growing, progress, education of humanity, the historical process, shared human journey, realizing human potential."
  },
  {
    "id": "history-13",
    "work": "Lectures on the Philosophy of History",
    "text": "“No man is a hero to his valet-de-chambre” is a well-known proverb; I have added—and Goethe repeated it ten years later—“but not because the former is no hero, but because the latter is a valet.”",
    "match": "Fame and hero worship, meeting your idols, celebrity disappointment, familiarity breeding contempt, being taken for granted by family or coworkers; people who knew you before you succeeded; no one being a prophet in their own land; pedestals and fallen idols."
  },
  {
    "id": "history-14",
    "work": "Lectures on the Philosophy of History",
    "text": "The Free Man, we may observe, is not envious, but gladly recognizes what is great and exalted, and rejoices that it exists.",
    "match": "Envy, jealousy, comparing yourself to others, seeing a friend or rival succeed, admiring great people instead of resenting them, insecurity, generosity of spirit, schadenfreude, bitterness, social media comparison, wanting others to fail."
  },
  {
    "id": "history-15",
    "work": "Lectures on the Philosophy of History",
    "text": "Age generally makes men more tolerant; youth is always discontented. The tolerance of age is the result of the ripeness of a judgment which, not merely as the result of indifference, is satisfied even with what is inferior; but, more deeply taught by the grave experience of life, has been led to perceive the substantial, solid worth of the object in question.",
    "match": "Aging, growing older, maturing, mellowing, patience, tolerance, letting go of youthful impatience and idealism, becoming less judgmental, seeing the good in imperfect things, life experience, turning 30 or 40, accepting flaws in people and institutions."
  },
  {
    "id": "history-16",
    "work": "Lectures on the Philosophy of History",
    "text": "It is easier to discover a deficiency in individuals, in states, and in Providence, than to see their real import and value. For in this merely negative faultfinding a proud position is taken—one which overlooks the object, without having entered into it—without having comprehended its positive aspect.",
    "match": "Criticism, cynicism, fault-finding, complaining, judging from the sidelines, being negative, nitpicking, contempt for politics or religion, arrogance of the critic, appreciating what you have, seeing the good, trying to understand before judging, armchair experts."
  },
  {
    "id": "history-17",
    "work": "Lectures on the Philosophy of History",
    "text": "The religion, the morality of a limited sphere of life—that of a shepherd or a peasant, e.g.—in its intensive concentration and limitation to a few perfectly simple relations of life—has infinite worth; the same worth as the religion and morality of extensive knowledge, and of an existence rich in the compass of its relations and actions.",
    "match": "Simple life, humble origins, ordinary people, farmers and workers, feeling unimportant or uneducated, quiet faith, small community, the dignity of a modest life, judging people by status or education, elitism, countryside, simple living, the worth of a parent who stayed home."
  },
  {
    "id": "history-18",
    "work": "Lectures on the Philosophy of History",
    "text": "In a relation of natural love, the one individual has the consciousness of himself in the consciousness of the other; he lives out of self; and in this mutual self-renunciation each regains the life that had been virtually transferred to the other; gains, in fact, that other's existence and his own, as involved with that other.",
    "match": "Love, marriage, partnership, family bonds, becoming a parent, caring for a spouse, losing yourself in another, mutual devotion, intimacy, belonging, feeling complete with someone, self-giving, codependency, putting someone else first."
  },
  {
    "id": "history-19",
    "work": "Lectures on the Philosophy of History",
    "text": "What traveller among the ruins of Carthage, of Palmyra, Persepolis, or Rome, has not been stimulated to reflections on the transiency of kingdoms and men, and to sadness at the thought of a vigorous and rich life now departed—a sadness which does not expend itself on personal losses and the uncertainty of one's own undertakings, but is a disinterested sorrow at the decay of a splendid and highly cultured national life!",
    "match": "Visiting ruins, ancient sites, museums, old family homes; impermanence, loss of a civilization, history, nostalgia, grief for a world that has passed; feeling small before time; midlife reflections on legacy; beautiful abandoned places; sadness for what once was; autumn, endings, cultural decline."
  },
  {
    "id": "history-20",
    "work": "Lectures on the Philosophy of History",
    "text": "Thus Spirit is at war with itself; it has to overcome itself as its most formidable obstacle. That development which in the sphere of Nature is a peaceful growth is, in that of spirit, a severe, a mighty conflict with itself.",
    "match": "Inner conflict, self-sabotage, fighting your own bad habits, personal growth, self-overcoming, addiction recovery, discipline, resisting your own impulses, therapy, becoming a better person, growing pains, the hard work of changing yourself, feeling divided against yourself."
  },
  {
    "id": "history-21",
    "work": "Lectures on the Philosophy of History",
    "text": "Since equality prevails in China, but without any freedom, despotism is necessarily the mode of government.",
    "match": "Equality versus freedom, political systems, China, authoritarianism, everyone being equally powerless, envy of the rich, leveling down, freedom of speech, conformity, security versus liberty, democracy, socialism, people who want everyone equal but not free."
  },
  {
    "id": "history-22",
    "work": "Lectures on the Philosophy of History",
    "text": "No People has a so strictly continuous series of Writers of History as the Chinese. Other Asiatic peoples also have ancient traditions, but no History.",
    "match": "Historians, record keeping, diaries, archives, family histories, national memory, why some cultures keep annals and others only legends, writing down history, China, bureaucracy, documentation, storytelling versus history, heritage, historical records, the value of records."
  },
  {
    "id": "history-23",
    "work": "Lectures on the Philosophy of History",
    "text": "The Hindoos will not tread upon ants, but they are perfectly indifferent when poor wanderers pine away with hunger.",
    "match": "Selective compassion, moral hypocrisy, caring more about animals or causes than suffering neighbors, performative kindness, virtue signaling, misplaced priorities, animal rights versus poverty, empathy gaps, feeling superior about small virtues, thoughts and prayers, performative activism, ignoring homeless people."
  },
  {
    "id": "history-24",
    "work": "Lectures on the Philosophy of History",
    "text": "Those peoples therefore are alone capable of History, and of prose generally, who have arrived at that period of development (and can make that their starting point) at which individuals comprehend their own existence as independent, i.e. possess self-consciousness.",
    "match": "Growing up, becoming independent, self-awareness, maturity, knowing who you are, adulting, leaving home, breaking free from your parents or community, finding your own voice, self-consciousness, the price of freedom, therapy, personal autonomy, feeling like a real person."
  },
  {
    "id": "history-25",
    "work": "Lectures on the Philosophy of History",
    "text": "As Light illuminates everything—imparting to each object a peculiar vitality—so the Persian Empire extends over a multitude of nations, and leaves to each one its particular character.",
    "match": "Tolerance, diversity, multiculturalism, letting people keep their identity within a larger group, religious freedom, empire, inclusiveness, respecting differences, parents accepting a child's choices, a good leader who doesn't erase individuality, federation, becoming yourself, celebrating diversity, sunlight."
  },
  {
    "id": "history-26",
    "work": "Lectures on the Philosophy of History",
    "text": "In Industry Man is an object to himself, and treats Nature as something subject to him, on which he impresses the seal of his activity. Intelligence is the valor needed here, and ingenuity is better than mere natural courage.",
    "match": "Work, craft, industry, making things, engineering, entrepreneurship, shaping raw materials, creativity, solving problems by intelligence, technological progress, pride in workmanship, practical smarts over brute force, inventions, starting a workshop, building and making."
  },
  {
    "id": "history-27",
    "work": "Lectures on the Philosophy of History",
    "text": "As man could not appreciate Good, if Evil were not; and as he can be really good only when he has become acquainted with the contrary, so the Light does not exist without Darkness.",
    "match": "Good and evil, morality, light and dark, knowing good only through having seen bad, suffering teaching you gratitude, recovering from hard times, addiction recovery, empathy, opposites, experience of evil making you value goodness, moral education, naive innocence versus real virtue."
  },
  {
    "id": "history-28",
    "work": "Lectures on the Philosophy of History",
    "text": "Light makes no distinctions: the Sun shines on the righteous and the unrighteous, on high and low, and confers on all the same benefit and prosperity.",
    "match": "Unconditional love, God's grace, the sun shining on good and bad alike, equality, impartiality, generosity, forgiveness, fairness, nature's indifference, good and bad luck, universal health and opportunity, being patient with flawed people, impartial leadership, critics and fans."
  },
  {
    "id": "history-29",
    "work": "Lectures on the Philosophy of History",
    "text": "The Sphinx may be regarded as a symbol of the Egyptian Spirit. The human head looking out from the brute body, exhibits Spirit as it begins to emerge from the merely Natural—to tear itself loose therefrom and already to look more freely around it; without, however, entirely freeing itself from the fetters Nature had imposed.",
    "match": "Awakening, self-awareness, waking up to yourself, riddle of human existence, emerging from instinct and habit, becoming more than your upbringing, half awakening, growth, reason versus animal nature, Egypt, Sphinx, self-consciousness, inner freedom not yet complete, emerging from depression or fog."
  },
  {
    "id": "history-30",
    "work": "Lectures on the Philosophy of History",
    "text": "To his friends, who blamed him on this account, and told him that he ought to give the whole day to business, he made answer: “If the bow is constantly on the stretch, it becomes useless or breaks.”",
    "match": "Burnout, overwork, work-life balance, needing rest, relaxation, sabbath, vacation, endless hustle, self-care, why you need hobbies, leaders who delegate, exhaustion, never switching off, productivity guilt, resting without guilt."
  },
  {
    "id": "history-31",
    "work": "Lectures on the Philosophy of History",
    "text": "At banquets they had representations of the dead (as Herodotus relates), with the admonition: “Eat and drink—such a one wilt thou become, when thou art dead.” Death was thus to them rather a call to enjoy Life.",
    "match": "Memento mori at the feast; ancient Egyptian banquets with images of the dead; eat, drink, and enjoy life while you can; carpe diem; reminders of death at celebrations; living in the present; not wasting the moment; mortality as a spur to enjoy life; death at the banquet."
  },
  {
    "id": "history-32",
    "work": "Lectures on the Philosophy of History",
    "text": "“Man, know thyself.” In this dictum is not intended a self-recognition that regards the specialities of one's own weaknesses and defects: it is not the individual that is admonished to become acquainted with his idiosyncrasy, but humanity in general is summoned to self-knowledge.",
    "match": "Know thyself, self-knowledge, self-awareness, introspection, therapy, philosophy, what it means to be human, not just navel-gazing about your quirks, understanding human nature, identity, wisdom, the examined life, psychology, Delphi, ancient philosophy, self-understanding beyond flaws."
  },
  {
    "id": "history-33",
    "work": "Lectures on the Philosophy of History",
    "text": "In the first place we must here banish from our minds the prejudice in favor of duration, as if it had any advantage as compared with transience: the imperishable mountains are not superior to the quickly dismantled rose exhaling its life in fragrance.",
    "match": "Impermanence, brevity of life, enjoying the moment, cherry blossoms, autumn, mortality, quality over quantity, living fully before dying, a short but beautiful life, losing a loved one young, ending of a relationship, letting go, why transient things matter, youth, beauty fading, nature."
  },
  {
    "id": "history-34",
    "work": "Lectures on the Philosophy of History",
    "text": "Among the Greeks we feel ourselves immediately at home, for we are in the region of Spirit; and though the origin of the nation, as also its philological peculiarities, may be traced farther—even to India—the proper Emergence, the true Palingenesis of Spirit must be looked for in Greece first.",
    "match": "Ancient Greece, studying the classics, feeling at home in a culture, humanism, philosophy, art, Athens, Homer, why Greek myths and drama still speak to us, rebirth of the spirit, Western identity, visiting Greece, learning ancient history, a second birth, intellectual awakening."
  },
  {
    "id": "history-35",
    "work": "Lectures on the Philosophy of History",
    "text": "The Greek Spirit is the plastic artist, forming the stone into a work of art. In this formative process the stone does not remain mere stone—the form being only superinduced from without; but it is made an expression of the Spiritual, even contrary to its nature, and thus transformed.",
    "match": "Art, sculpture, creativity, making something from raw material, self-expression, writing, painting, pottery, carpentry, shaping your life, freedom through creation, art as more than decoration, craft, putting your soul into your work, transforming something ordinary, Greek sculpture."
  },
  {
    "id": "history-36",
    "work": "Lectures on the Philosophy of History",
    "text": "It is a superficial and absurd idea that such a beautiful and truly free life can be produced by a process so incomplex as the development of a race keeping within the limits of blood-relationship and friendship. Even the plant, which supplies the nearest analogy to such a calm, homogeneous unfolding, lives and grows only by means of the antithetic activities of light, air, and water.",
    "match": "Growth through adversity, challenge needed to grow, a comfortable life makes you weak, friction with others, diverse influences, plants needing light and rain, struggle in relationships, tension in teams, creativity through conflict, why hardship shapes character, resilience, conflict with parents, diversity as strength."
  },
  {
    "id": "history-37",
    "work": "Lectures on the Philosophy of History",
    "text": "According to Aristotle's dictum, that Philosophy proceeds from Wonder, the Greek view of Nature also proceeds from wonder of this kind. Not that in their experience, Spirit meets something extraordinary, which it compares with the common order of things; for the intelligent view of a regular course of Nature, and the reference of phenomena to that standard, do not yet present themselves; but the Greek Spirit was excited to wonder at the Natural in Nature.",
    "match": "Wonder, awe, curiosity, philosophy, childlike questions, starry sky, nature, why there is something rather than nothing, mystery, science, religion, mindfulness, seeing the extraordinary in ordinary nature, artists, poets, rediscovering wonder, asking why, the examined world."
  },
  {
    "id": "history-38",
    "work": "Lectures on the Philosophy of History",
    "text": "In contrast with this kind of seriousness, however, Sport presents the higher seriousness; for in it Nature is wrought into Spirit, and although in these contests the subject has not advanced to the highest grade of serious thought, yet in this exercise of his physical powers, man shows his Freedom, viz. that he has transformed his body to an organ of Spirit.",
    "match": "Sports, exercise, athletics, working out, dance, yoga, playing games, the Olympics, physical training, mastery of the body, discipline, why play matters, recreation, body and mind, fitness, being present in your body, martial arts, gymnastics, athletes, the seriousness of play."
  },
  {
    "id": "history-39",
    "work": "Lectures on the Philosophy of History",
    "text": "The eternal repose and clear intelligence that dignifies the head of Apollo, is not a symbol, but the expression in which Spirit manifests itself, and shows itself present. The gods are personalities, concrete individualities: an allegorical being has no qualities, but is itself one quality and no more.",
    "match": "Personality, being complex and multi-sided, one-dimensional people, stereotypes, caricatures, flat characters, art as expression not just symbol, Apollo, Greek sculpture, individuality, what makes a person real, seeing people in full, judging someone by one trait, identity, complexity of human nature, great characters in stories."
  },
  {
    "id": "history-40",
    "work": "Lectures on the Philosophy of History",
    "text": "As soon as any of these great men had performed what was needed, envy intruded—i.e. the recoil of the sentiment of equality against conspicuous talent—and he was either imprisoned or exiled.",
    "match": "Envy of the successful, tall poppy syndrome, being punished for standing out, office politics, jealousy of a coworker or classmate, ingratitude, cancel culture, resentment of excellence, equality turned against talent, leaders exiled after saving the day, mediocrity resenting stars."
  },
  {
    "id": "history-41",
    "work": "Lectures on the Philosophy of History",
    "text": "The moral man is not he who merely wills and does that which is right—not the merely innocent man—but he who has the consciousness of what he is doing.",
    "match": "Morality, conscience, integrity, doing the right thing knowingly, self-awareness, going through the motions, being good by habit versus understanding why, blind obedience, following orders, good intentions, judging right and wrong, ethical life, adult responsibility, owning your choices, I was only following orders."
  },
  {
    "id": "history-42",
    "work": "Lectures on the Philosophy of History",
    "text": "Their grand object was their country in its living and real aspect;—this actual Athens, this Sparta, these Temples, these Altars, this form of social life, this union of fellow-citizens, these manners and customs. To the Greek his country was a necessary of life, without which existence was impossible.",
    "match": "Homeland, patriotism, love of country, hometown, local loyalty, exile, refugees, diaspora, leaving home, community, civic life, belonging to a place, city pride, traditions, public squares, feeling rooted, village life, what we owe our country."
  },
  {
    "id": "history-43",
    "work": "Lectures on the Philosophy of History",
    "text": "Livy says in his prefatory remarks: “In our times we can neither endure our faults nor the means of correcting them.”",
    "match": "Defensiveness, can't take criticism, hating feedback, resisting self-improvement, denial, bad habits, refusing help, thin skin, people who won't admit mistakes, being told the truth, tough love, therapy, criticism at work, self-justification, excuses, ignoring advice, seeing your faults but refusing the cure."
  },
  {
    "id": "history-44",
    "work": "Lectures on the Philosophy of History",
    "text": "Never in History has the superiority of spiritual power over material bulk—and that of no contemptible amount—been made so gloriously manifest.",
    "match": "Underdog, David versus Goliath, mind over matter, spirit over numbers, winning against a bigger opponent, a small team beating a giant, morale, freedom versus tyranny, Marathon, Thermopylae, courage, ideas beating brute force, startups versus big corporations, fighting for a cause."
  },
  {
    "id": "history-45",
    "work": "Lectures on the Philosophy of History",
    "text": "Napoleon, in a conversation which he once had with Goethe on the nature of Tragedy, expressed the opinion that its modern phase differed from the ancient, through our no longer recognizing a Destiny to which men are absolutely subject, and that Policy occupies the place of the ancient Fate.",
    "match": "Fate, destiny, politics controlling life, feeling powerless before government, elections, war, history's invisible hand, tragedy, modern life, circumstances beyond control, Napoleon, Goethe, political destiny, being caught up in world events, why the news feels overwhelming."
  },
  {
    "id": "history-46",
    "work": "Lectures on the Philosophy of History",
    "text": "Through its being the aim of the State, that the social units in their moral life should be sacrificed to it, the world is sunk in melancholy: its heart is broken, and it is all over with the Natural side of Spirit, which has sunk into a feeling of unhappiness. Yet only from this feeling could arise the supersensuous, the free Spirit in Christianity.",
    "match": "Melancholy, heartbreak, collective sadness, burnout, political despair, turning inward, depression as doorway to spirituality, loss of innocence, dark night of the soul, grief, sorrow, feeling broken, emptiness, discontent with the world, faith born from suffering, meaning after loss."
  },
  {
    "id": "history-47",
    "work": "Lectures on the Philosophy of History",
    "text": "For the severity which the Roman experienced from the State he was compensated by a severity, identical in nature, which he was allowed to indulge towards his family—a servant on the one side, a despot on the other.",
    "match": "Abuse cycle, bullied people becoming bullies, harsh bosses who are harsh at home, authoritarian fathers, projecting frustration onto family, servility to superiors and cruelty to subordinates, power dynamics, toxic workplace, domestic tyranny, stress at home, taking orders then giving them, hierarchy."
  },
  {
    "id": "history-48",
    "work": "Lectures on the Philosophy of History",
    "text": "By repetition that which at first appeared merely a matter of chance and contingency becomes a real and ratified existence.",
    "match": "Repetition, habit formation, the second time becoming real, normalizing strange things, first time as accident and second time as precedent, routines, practice, patterns, history repeating itself, normalizing abuse, things becoming real when repeated, tradition, rituals, learning a skill."
  },
  {
    "id": "history-49",
    "work": "Lectures on the Philosophy of History",
    "text": "Rome was the Fate that crushed down the gods and all genial life in its hard service, while it was the power that purified the human heart from all speciality. Its entire condition is therefore analogous to a place of birth, and its pain is like the travail-throes of another and higher Spirit, which manifested itself in connection with the Christian Religion.",
    "match": "Pain as birth, labour pains, painful transition, suffering before new life, dark times before rebirth, grief creating something new, collapse of an era, revolution, breakup, career change, illness, death of an old identity, transformation, hope during pain, childbirth, creative labor, depression before awakening."
  },
  {
    "id": "history-50",
    "work": "Lectures on the Philosophy of History",
    "text": "For the state of innocence, the paradisaical condition, is that of the brute. Paradise is a park, where only brutes, not men, can remain.",
    "match": "Innocence, loss of innocence, growing up, knowledge of good and evil, leaving Eden, original sin, questioning authority, eating from the tree of knowledge, nostalgia for childhood ignorance, growing wiser through sin, guilt, the Fall, why ignorance feels blissful, education, awakening, moral responsibility."
  },
  {
    "id": "history-51",
    "work": "Lectures on the Philosophy of History",
    "text": "It is a matter of perfect indifference where a thing originated; the only question is: “Is it true in and for itself?”",
    "match": "Truth, judging ideas by their source, ad hominem fallacy, genetic fallacy, does it matter who said it, evaluating advice, tribalism, us versus them, objective truth, testing claims, following the argument, open mind, parents' advice, ancient wisdom, source criticism, social media misinformation."
  },
  {
    "id": "history-52",
    "work": "Lectures on the Philosophy of History",
    "text": "Man, finite when regarded for himself, is yet at the same time the Image of God and a fountain of infinity in himself. He is the object of his own existence—has in himself an infinite value, an eternal destiny.",
    "match": "Self-worth, human dignity, feeling small yet infinite, mortality, existential questions, religion, being made in God's image, purpose, meaning of life, self-esteem, depression, feeling insignificant, spiritual worth, everyone matters, forgiveness, identity, potential, destiny, sacredness of life, self-respect."
  },
  {
    "id": "history-53",
    "work": "Lectures on the Philosophy of History",
    "text": "In order that heart, will, intelligence may become true, they must be thoroughly educated; Right must become Custom—Habit; practical activity must be elevated to rational action; the State must have a rational organization, and then at length does the will of individuals become a truly righteous one.",
    "match": "Character, habit, education, good intentions are not enough, virtue ethics, building good habits, laws shaping people, institutions matter, why people act badly in bad systems, workplace culture, parenting, moral formation, routine, willpower, self-discipline, practice, becoming good by doing good, moral education, environment shapes character."
  },
  {
    "id": "history-54",
    "work": "Lectures on the Philosophy of History",
    "text": "In the World, secular business cannot be thus repudiated; it demands accomplishment, and ultimately the discovery is made, that Spirit finds the goal of its struggle and its harmonization, in that very sphere which it made the object of its resistance—it finds that secular pursuits are a spiritual occupation.",
    "match": "Work as vocation, Monday mornings, finding meaning in ordinary work, career, household chores, parenting, returning to the world after a retreat, accepting ordinary life, secular purpose, spiritual practice in daily life, burnout, wanting to escape to a monastery, the sacred in the everyday, family duties."
  },
  {
    "id": "history-55",
    "work": "Lectures on the Philosophy of History",
    "text": "We thus observe, that individuals and peoples regard that which is their misfortune, as their greatest happiness, and conversely, struggle against their happiness as their greatest misery.",
    "match": "Self-sabotage, not knowing what is good for you, resisting what you need, pursuing what harms you, ironic fate, unintended consequences, people fighting their true calling, addiction, bad relationships, running from help, happiness in unexpected places, the obstacle is the way, paradox of desire, resisting change."
  },
  {
    "id": "history-56",
    "work": "Lectures on the Philosophy of History",
    "text": "The workman has to perform for his subsistence. His dignity consists in his depending entirely on his diligence, conduct, and intelligence, for the supply of his wants.",
    "match": "Work ethic, earning your own living, dignity of labor, self-reliance, pride in being independent, apprenticeship, starting from nothing, honest work, craftsman, diligence, job satisfaction, supporting a family, the value of effort, being self-made, the daily grind, not relying on others."
  },
  {
    "id": "history-57",
    "work": "Lectures on the Philosophy of History",
    "text": "Spirit, unable to satisfy its cravings, created for itself by imagination fairer forms and in a calmer and freer manner than the actual world could offer.",
    "match": "Imagination, art, poetry, fiction, escaping into books, daydreaming, fantasy, video games, painting, music, why we create beauty, dissatisfaction with reality, creativity, longing, idealization, romantic dreams, writing, imaginary worlds, fan fiction, making art to cope with life."
  },
  {
    "id": "history-58",
    "work": "Lectures on the Philosophy of History",
    "text": "In the same way serfdom, which made a man's body not his own, but the property of another, dragged humanity through all the barbarism of slavery and unbridled desire, and the latter was destroyed by its own violence. It was not so much from slavery as through slavery that humanity was emancipated.",
    "match": "Freedom won through suffering, hardship teaching humanity, slavery and emancipation, oppression breeding strength, bad experiences shaping you, post-traumatic growth, lessons from painful history, addiction hitting bottom, suffering that leads to growth, historical progress through evil, abusive systems collapsing, personal growth through hard times."
  },
  {
    "id": "history-59",
    "work": "Lectures on the Philosophy of History",
    "text": "This is the essence of the Reformation: Man is in his very nature destined to be free.",
    "match": "Freedom, human nature, destiny, religion, Reformation, Luther, conscience, religious freedom, everyone deserves freedom, universal rights, dignity, liberty, being meant for freedom, breaking free from control, moral worth, being fully human, self-determination, freedom of belief."
  },
  {
    "id": "history-60",
    "work": "Lectures on the Philosophy of History",
    "text": "By Nature man is not what he ought to be; only through a transforming process does he arrive at truth.",
    "match": "Education, personal growth, therapy, hard work on yourself, discipline, learning, struggling toward truth, becoming who you are, human nature, self-improvement, transformation, overcoming bad habits, finding truth through experience, mistakes, growing up, self-cultivation, progress, being a work in progress."
  },
  {
    "id": "history-61",
    "work": "Lectures on the Philosophy of History",
    "text": "The most simple souls, the most innocent natures were accustomed in painful introspection to observe the most secret workings of the heart, with a view to a rigid examination of them.",
    "match": "Overthinking, scrupulosity, religious anxiety, guilt, self-examination, confessing every tiny flaw, moral checking, perfectionism, self-criticism, spiritual torment, feeling like a bad person for normal thoughts, hyperawareness, self-critical journaling, anxiety, puritan introspection, imposter syndrome."
  },
  {
    "id": "history-62",
    "work": "Lectures on the Philosophy of History",
    "text": "Man is not free, when he is not thinking; for except when thus engaged he sustains a relation to the world around him as to another, an alien form of being.",
    "match": "Thinking for yourself, critical thinking, education, freedom of mind, being on autopilot, mindless scrolling, blindly following, questioning, reflection, philosophy, mental independence, paying attention, being present, questioning authority, media literacy, the unexamined life, awareness, reacting automatically."
  },
  {
    "id": "history-63",
    "work": "Lectures on the Philosophy of History",
    "text": "It is a false principle that the fetters which bind Right and Freedom can be broken without the emancipation of conscience—that there can be a Revolution without a Reformation.",
    "match": "Systemic change without personal change, outer freedom without inner freedom, revolutions that fail to liberate, politics without morals, changing laws but not hearts, New Year's resolutions, legal reform, culture change in companies, self-improvement, breaking free from bad systems, addiction, toxic relationships, inner work, real reform."
  },
  {
    "id": "history-64",
    "work": "Lectures on the Philosophy of History",
    "text": "Material superiority in power can achieve no enduring results: Napoleon could not coerce Spain into freedom any more than Philip II could force Holland into slavery.",
    "match": "Coercion, forcing people to be free, imposing values by force, brute force failing, parenting by control, micromanagement, helping someone change, people cannot be forced into change, freedom must be won from within, persuasion, influence, soft power, resistance, autonomy, teaching, coaching, changing habits."
  },
  {
    "id": "history-65",
    "work": "Lectures on the Philosophy of History",
    "text": "Philosophy escapes from the weary strife of passions that agitate the surface of society into the calm region of contemplation; that which interests it is the recognition of the process of development which the Idea has passed through in realizing itself—i.e. the Idea of Freedom, whose reality is the consciousness of Freedom and nothing short of it.",
    "match": "Stepping back from drama, escaping the news cycle, social media detox, calm, contemplation, big picture, perspective, philosophy, finding peace away from politics, meditation, reflection, anxiety about world events, looking at history from above, what really matters, quiet mind, being overwhelmed by conflict, retreat."
  },
  {
    "id": "history-66",
    "work": "Lectures on the Philosophy of History",
    "text": "That the History of the World, with all the changing scenes which its annals present, is this process of development and the realization of Spirit—this is the true Theodicea, the justification of God in History. Only this insight can reconcile Spirit with the History of the World—viz., that what has happened, and is happening every day, is not only not “without God,” but is essentially His Work.",
    "match": "Faith in history, why evil exists, theodicy, making sense of tragedy and world events, divine providence, history has a purpose, hope in dark times, trusting the process, God working through History, consolation, bad things happening to good people, meaning of the news, faith crisis, optimism."
  },
  {
    "id": "aesthetics-01",
    "work": "Lectures on Aesthetics",
    "text": "In all these respects art is and remains for us, on the side of its highest possibilities, a thing of the past.",
    "match": "Art today, is art dead, modern art, nostalgia, classical art, old masterpieces, art after religion, museums, contemporary culture, loss of enchantment, the end of art."
  },
  {
    "id": "aesthetics-02",
    "work": "Lectures on Aesthetics",
    "text": "For the beauty of art is a beauty begotten, a new birth of mind; and to the extent that Spirit and its creations stand higher than Nature and its phenomena, to that extent the beauty of art is more exalted than the beauty of Nature.",
    "match": "Art versus nature, creativity, beauty, human-made things, why art matters, imagination, craftsmanship, design, aesthetics, art appreciation, artistic value, human expression."
  },
  {
    "id": "aesthetics-03",
    "work": "Lectures on Aesthetics",
    "text": "It is in works of art that nations have deposited the richest intuitions and ideas they possess; and not infrequently fine art supplies a key of interpretation to the wisdom and religion of peoples; in the case of many it is the only one.",
    "match": "Culture, national identity, museums, art history, understanding a society through art, heritage, tradition, art appreciation, books and films, civilizational values, what a people believes."
  },
  {
    "id": "aesthetics-04",
    "work": "Lectures on Aesthetics",
    "text": "The form of sensuous perception is appropriate to art in the sense that it is art which presents truth to consciousness in its sensuous semblance; but it is a semblance which, under the mode of its appearance, possesses a higher and profounder meaning and significance.",
    "match": "Why does art move us? The emotional power of art, how art affects feelings, being moved by a painting, film, or poem; art, poetry, painting, metaphor, appearance versus reality, art reveals truth, beauty, imagination, emotional truth, symbolic meaning, aesthetics, why fiction matters."
  },
  {
    "id": "aesthetics-05",
    "work": "Lectures on Aesthetics",
    "text": "Among the Greeks, for example, Art was the highest medium under which the community conceived its gods, and became conscious of truth. For this reason we may justly say that the poets and artists of Greece created the gods of their people.",
    "match": "Mythology, Greek art, religion and art, sculpture, poets, creativity, how cultures imagine gods, stories, collective imagination, cultural creation, ancient Greece."
  },
  {
    "id": "aesthetics-06",
    "work": "Lectures on Aesthetics",
    "text": "The most conspicuous faculty of an artist which arrests our attention when we direct it expressly upon the capacities implied in artistic productivity is the imagination. And we must be careful here not to confuse it with a visionary fancy which is wholly passive. The imagination creates.",
    "match": "Imagination, creativity, writing, drawing, making art, daydreaming, originality, inspiration, passive fantasy versus active creation, writer's block, staring at a blank page, wanting to write a novel, creative work."
  },
  {
    "id": "aesthetics-07",
    "work": "Lectures on Aesthetics",
    "text": "Fine art is not art in the true sense of the term until it is also thus free, and its highest function is only then satisfied when it has established itself in a sphere which it shares with religion, and philosophy, becoming thereby merely one mode and form through which the Divine, the profoundest interests of mankind, and spiritual truths of widest range, are brought home to consciousness and expressed.",
    "match": "Art for art's sake, free creativity, the purpose of art, art versus propaganda, art and philosophy, art and religion, beauty, freedom, what makes art true art."
  },
  {
    "id": "aesthetics-08",
    "work": "Lectures on Aesthetics",
    "text": "In tragedy then that which is eternally substantive is triumphantly vindicated under the mode of reconciliation.",
    "match": "Tragedy, grief, loss, suffering, books or movies that make you cry, fate, justice, reconciliation, catharsis, watching a tragedy, meaningful suffering, art and sorrow."
  },
  {
    "id": "aesthetics-09",
    "work": "Lectures on Aesthetics",
    "text": "Art, possessing as it does truth or Spirit for its object, is unable to reproduce the same by merely copying particular objects of Nature, such as the sun, moon, earth, and stars.",
    "match": "Realism, photography, copying reality, originality, art versus nature, abstraction, imagination, what makes art art, imitation, representation, artistic interpretation."
  },
  {
    "id": "aesthetics-10",
    "work": "Lectures on Aesthetics",
    "text": "After painting and music we get the art of speech, poetry in its general terms, the absolutely genuine art of Spirit and its expression as such.",
    "match": "Poetry, writing, literature, spoken word, language, self-expression, reading, novels, lyrics, essays, speech, communication, art with words; wanting to understand poetry, how to read poetry, why poetry matters, poetry appreciation."
  },
  {
    "id": "aesthetics-11",
    "work": "Lectures on Aesthetics",
    "text": "The individual living thing on the contrary is transitory; it vanishes and is unstable in its external aspect. The work of art persists. At the same time it is not mere continuation, but rather the form and pressure thereon of the mintage of soul-life which constitutes its true pre-eminence as contrasted with Nature's reality.",
    "match": "Art outlasting its maker, legacy, mortality, wanting to leave something behind, timeless masterpieces, preserving a moment, memory, grief, why art lasts, human permanence versus nature."
  },
  {
    "id": "aesthetics-12",
    "work": "Lectures on Aesthetics",
    "text": "A boy throws stones into the stream, and then looks with wonder at the circles which follow in the water, regarding them as a result in which he sees something of his own doing. This human need runs through the most varied phenomena up to that particular form of self-reproduction in the external fact which is presented us in human art.",
    "match": "Childhood wonder, making something and seeing yourself in it, creativity, drawing, building, crafts, playing, parenting, watching a child discover their own power, pride in making."
  },
  {
    "id": "aesthetics-13",
    "work": "Lectures on Aesthetics",
    "text": "Taste on the contrary is merely directed to the outside surfaces, which are the playground of the feelings, and upon which one-sided principles may very well pass, as currency. But for this very reason our so-called good taste is scared by every kind of profounder artistic effect, and is dumb where the ideal significance is in question, and all mere externalities and accessories vanish.",
    "match": "Art criticism, shallow taste, polite opinions, judging paintings or films by surface, fashion, trends, art snobbery, missing depth, entertaining versus meaningful, being moved by great art."
  },
  {
    "id": "aesthetics-14",
    "work": "Lectures on Aesthetics",
    "text": "The interest of art, therefore, is distinguishable from the practical interest of desire in virtue of the fact that it suffers its object to remain in its free independence, whereas desire applies it, even to the point of destruction, to its own uses.",
    "match": "Respecting art, disinterested attention, not using everything, consumerism, letting things be, appreciating beauty, controlling people, greed, wanting to possess, contemplation versus consumption, freedom."
  },
  {
    "id": "aesthetics-15",
    "work": "Lectures on Aesthetics",
    "text": "The creative imagination of an artist is the imagination of a great mind and a big heart; it is the grasp and excogitation of ideas and shapes, and, in fact, nothing less than this grasp of the profoundest and most embracing human interests in the wholly definite presentation of imagery borrowed from objective experience.",
    "match": "Imagination, making art, writing, big-hearted creativity, ideas, vision, originality, drawing, composing, emotional intelligence, artistic talent, translating experience into pictures and stories."
  },
  {
    "id": "aesthetics-16",
    "work": "Lectures on Aesthetics",
    "text": "In the mere business of imitation art cannot maintain its rivalry with Nature, and if it makes the attempt it must look like a worm which undertakes to crawl after an elephant.",
    "match": "Copying, imitation, realism, trying to keep up with someone better, originality, art versus nature, photography, forgery, competition, feeling inadequate next to nature or a rival, mockery."
  },
  {
    "id": "aesthetics-17",
    "work": "Lectures on Aesthetics",
    "text": "The man who to start with is wholly given up to and concentrated in sorrow, is able thus, at any rate, to express that which is merely felt within in a direct way. Yet more alleviating is the utterance of such inner life in words, images, musical sound, and shapes.",
    "match": "Sorrow giving itself outward form; expressing grief through song, poetry, or art; composing or writing when heartbroken; giving shape to sadness; emotional relief through artistic expression; lyric outpourings of grief, love, and longing."
  },
  {
    "id": "aesthetics-18",
    "work": "Lectures on Aesthetics",
    "text": "Intellectual culture, or rather the rapier edge of the modern understanding, creates in man this contrast, which converts him into some amphibious animal. He is compelled to live in two worlds mutually contradictory; and in this divided house consciousness, too, wanders aimlessly; tossed over from one side to the other it is unable to discover permanent satisfaction for itself in either one side or the other.",
    "match": "Modern intellectual culture splitting the person in two; living between two worlds; theory versus practice; thinking versus feeling; public versus private self; work versus passion; over-civilized anxiety; feeling like an amphibious creature, half one thing and half another; the divided modern mind."
  },
  {
    "id": "aesthetics-19",
    "work": "Lectures on Aesthetics",
    "text": "Life is built upon negation and pain. It is only by crushing out such contradictions in the crucible of fuller life and knowledge that it remains in its affirmative substance.",
    "match": "Adversity, suffering, grief, crisis, growth through pain, hard times, contradiction, resilience, personal transformation, learning the hard way, healing, surviving struggle, dialectics."
  },
  {
    "id": "aesthetics-20",
    "work": "Lectures on Aesthetics",
    "text": "The ignorant man is unfree because he faces a world which is foreign to himself, a world which tosses hither and thither aimlessly, to which he is joined as an appendage, unable to unite that foreign world to itself, and to feel itself at home there as in its own demesne.",
    "match": "Education, learning, feeling lost in the world, ignorance, knowledge giving freedom, studying, reading, understanding society, feeling at home, curiosity, anxiety before the unknown, wisdom."
  },
  {
    "id": "aesthetics-21",
    "work": "Lectures on Aesthetics",
    "text": "The man who is the bondman of Destiny may lose his life, but not his freedom. This repose on the essential birthright of Spirit is that which is able to preserve and reveal the blithe atmosphere of repose in grief itself.",
    "match": "Fate, grief, losing everything, dignity, inner freedom, adversity, accepting what you cannot change, courage, loss, mourning, resilience, the one thing no one can take, composure."
  },
  {
    "id": "aesthetics-22",
    "work": "Lectures on Aesthetics",
    "text": "We may, as a summary definition in romantic art, call it “the smile through tears.” The tears have their origin in affliction, the smile in blithesome serenity, and consequently this smile through weeping indicates, as it were, the point of self-repose in the midst of pain and suffering.",
    "match": "Bittersweet feelings, grieving with beauty, sad music, crying at films, joy and sorrow together, melancholy, resilience, art and loss, laughing through tears, grace under pressure, sorrow."
  },
  {
    "id": "aesthetics-23",
    "work": "Lectures on Aesthetics",
    "text": "Pathos sets a string in motion, which vibrates through every human heart. Every one must know the type of worth and reason, which underlies the content of a genuine example of pathos, must recognize it at once when he sees it. And the cause of this is that pathos moves us because it is that which is essentially the vital force of our human existence.",
    "match": "Why art moves us, emotional impact, crying at movies, music and poetry, universal emotion, empathy, shared humanity, tragedy, feeling understood, catharsis, art touching the heart."
  },
  {
    "id": "aesthetics-24",
    "work": "Lectures on Aesthetics",
    "text": "To attempt art or poetry merely with fanciful ideas of our own is always a suspicious way of starting on our journey; for the artist must mould his creations from the abundance of his life and by no means from the overplus of abstract generalities.",
    "match": "Writing, creativity, drawing from lived experience, authenticity, artistic block, shallow imitation, making art from memory and feeling, lived experience, maturity, honesty, being original."
  },
  {
    "id": "aesthetics-25",
    "work": "Lectures on Aesthetics",
    "text": "If we ask further, viz., of what precisely this artistic inspiration consists, we may perhaps best describe it by saying that it is the capacity of being entirely absorbed in a given subject, a capacity not merely wholly to realize it, but incapable of resting until the same is completely minted anew, and rounded off in its artistic form.",
    "match": "Inspiration, flow state, creative absorption, obsession, passion, writing a book, making art, practice, losing track of time, focus, dedication, perfecting a piece, love of craft."
  },
  {
    "id": "aesthetics-26",
    "work": "Lectures on Aesthetics",
    "text": "True originality must be entirely kept distinct from individual caprice and every kind of personal expression that is due to fortuitous causes. A common idea of originality is simply the stringing together of so many curiosities, things which this particular individual and no other could perpetuate or even faintly imagine. That is, however, merely idiosyncracy gone mad.",
    "match": "Originality, eccentricity, trying too hard to be unique, authenticity, conformity, being yourself, art criticism, gimmicks, weirdness versus substance, contrived style, fashion for its own sake."
  },
  {
    "id": "aesthetics-27",
    "work": "Lectures on Aesthetics",
    "text": "Every act of intelligence is an identification of the ego and object, a reconciliation of that which is severed outside from this relation of recognition; what I do not understand remains as something strange and foreign to myself.",
    "match": "Understanding, learning, reading, encountering unfamiliar ideas, empathy, misunderstanding, what we fail to grasp feels foreign, reconciliation, recognition, prejudice, education, perspective."
  },
  {
    "id": "aesthetics-28",
    "work": "Lectures on Aesthetics",
    "text": "For Death is capable of a twofold meaning. Under the first it is the immediate passing away of the natural; under the second Death is the extinction of the exclusively natural and thereby the birth of a higher type, that is, spiritual, from which the merely natural falls away in the sense, that Spirit possesses in itself this phase as an essential phase of its own substance.",
    "match": "Death, mortality, grief, losing a loved one, dying to an old self, rock bottom, transformation, recovery, rebirth, letting go, spiritual growth, terminal illness, life transitions."
  },
  {
    "id": "aesthetics-29",
    "work": "Lectures on Aesthetics",
    "text": "Oedipus discovered the simple answer that it was man himself, and hurled the sphinx from the rocks. The resolution of the symbol consists in the illumination of all that is implied in the significance of one word, Spirit, just as the famous Greek inscription cries out to mankind: “Know thyself.”",
    "match": "Self-knowledge, identity, figuring out who you are, riddles of life, therapy, introspection, personal truth, pride before a fall, uncertainty, asking big questions, knowing yourself."
  },
  {
    "id": "aesthetics-30",
    "work": "Lectures on Aesthetics",
    "text": "The sublime is, in short, generally the attempt to express the infinite, without being able to find an object in the realm of phenomenal existence such as is clearly fitted for its representation.",
    "match": "Awe, the sublime, ocean, mountains, starry sky, ineffable experience, feeling small, art and religion, the infinite, mystery, wonder, confrontation with something beyond words."
  },
  {
    "id": "aesthetics-31",
    "work": "Lectures on Aesthetics",
    "text": "It is therefore only a just criticism of allegory to say that it is frosty and cold, and, having regard to the abstract quality of its significances, even in the point of invention, that it is rather the result of the matter-of-fact understanding than that of the complete vision and emotional depth of genuine imagination.",
    "match": "Heavy-handed art, didactic films, moralizing, propaganda, allegory, art criticism, coldness, over-explaining, message before feeling, bad symbolism, forced metaphors, imagination."
  },
  {
    "id": "aesthetics-32",
    "work": "Lectures on Aesthetics",
    "text": "This is within the sphere of this spiritual loftiness the breath and atmosphere of melancholy, which men of genius have felt in the godlike figures of antique art even where the beauty of the external presentment is consummate.",
    "match": "Sadness behind beauty, melancholy, great art with sorrow underneath, grief, nostalgia, Greek sculpture, mortality, bittersweet beauty, perfection and loss."
  },
  {
    "id": "aesthetics-33",
    "work": "Lectures on Aesthetics",
    "text": "Through the human eye we look into the soul of a man just as through the entire presentment of him his spiritual character is expressed.",
    "match": "Eye contact, reading someone's eyes, portrait painting, recognizing a person, self-expression, photography, faces, humanity, emotional recognition, connection, the look in someone's eyes."
  },
  {
    "id": "aesthetics-34",
    "work": "Lectures on Aesthetics",
    "text": "The overthrow of these gods of beauty is consequently quite inevitably brought about for art through their own nature. The human consciousness is at last quite unable to find repose in them, and is fain compelled to take leave of them.",
    "match": "Letting go of old ideals, loss of faith, growing out of childhood heroes, disenchantment, saying goodbye to an earlier self, secularization, grief for lost beliefs, moving on."
  },
  {
    "id": "aesthetics-35",
    "work": "Lectures on Aesthetics",
    "text": "Man only fears the loss of that which is of great worth to him.",
    "match": "Fear of loss, grief, attachment, love, death of a loved one, losing what matters, vulnerability, caring deeply, fear of dying, possession, breaking up, parenthood."
  },
  {
    "id": "aesthetics-36",
    "work": "Lectures on Aesthetics",
    "text": "The most exalted works of beautiful sculpture are sightless. The inward life does not look forth from them as self-conscious inwardness such as this concentration of Spirit to the point of light made visible in the human eye offers us. This light of the soul falls outside of them, and is the possession of the beholder alone: he is unable to look through these figures as soul direct to soul, and eye to eye.",
    "match": "Ancient statues, sculpture, empty eyes, missing inner life, art versus living presence, self-portraiture, inwardness, wanting to be truly seen, loneliness, painting, eye contact."
  },
  {
    "id": "aesthetics-37",
    "work": "Lectures on Aesthetics",
    "text": "The time of youth, when individuals still live in an undefined atmosphere of external relations which they share, is the one in which they associate closely, and are bound together so nearly in one mode of thought, volition, and activity, that everything that any one of them undertakes becomes at the same time the undertaking of another. When men attain maturity this is no longer the case.",
    "match": "Old friends drifting apart, growing up, youth, college friends, adulthood, nostalgia, moving away, changing friend groups, best friends, loneliness, marriage, distance, memories."
  },
  {
    "id": "aesthetics-38",
    "work": "Lectures on Aesthetics",
    "text": "There is no lover who does not think his beloved, no maiden who does not fancy her lover, as the fairest and most supreme, to the exclusion of all others, although they may appear very ordinary mortals in the eyes of other folk.",
    "match": "Romantic love, infatuation, seeing your partner as perfect, beauty in the eye of the beholder, attraction, bias, love blindness, dating, affection, idealizing someone, ordinary couples."
  },
  {
    "id": "aesthetics-39",
    "work": "Lectures on Aesthetics",
    "text": "Every man finds himself face to face with an enchanted world that is by no means all that he asks for, which he must contend with for the reason that it contends with himself, and in its tenacious stability refuses to give way before his passions, but interposes as an obstacle the will of some one else whoever it may be, his father's, his aunt's, or social conditions generally.",
    "match": "Quarter-life crisis, adulthood, dreams versus reality, bosses, family expectations, social pressure, young ambition, idealistic plans hitting obstacles, trying to change the world, work."
  },
  {
    "id": "aesthetics-40",
    "work": "Lectures on Aesthetics",
    "text": "Simplicity, when we refer to it as the simplicity of the beautiful, its ideal proportions, is rather a result, which only succeeds in overcoming the variety, medley, confusion, excess and incumbrance of its matter, and in concealing and effacing its preparatory studies, after much mediating work, so that at last Beauty, with all its unfettered spontaneity, appears to us as though liberated in one cast.",
    "match": "Mastery, practice, effortless style, simplicity, art, performance, confidence, discipline, hiding the effort, learning a craft, elegance, maturity, great design, speaking with ease."
  },
  {
    "id": "aesthetics-41",
    "work": "Lectures on Aesthetics",
    "text": "What humanity needs here is not the gift of external Nature, but a world created through it and for it alone, for its devotion and the activity of its soul-life.",
    "match": "Gothic cathedral, church, mosque, temple, sacred space, quiet, retreat from the world, architecture, belonging, spiritual atmosphere, art, sanctuary, contemplation, awe."
  },
  {
    "id": "aesthetics-42",
    "work": "Lectures on Aesthetics",
    "text": "If we step into the interior of a cathedral of the Middle Ages we have brought before us not so much the stability and mechanical purpose of supporting piers and a vault that rests upon it. We are rather reminded of the arches of a forest, whose rows of trees incline with their branches to one another and form an enclosure by this means.",
    "match": "Gothic cathedrals, forest arches, sacred architecture, awe, tall columns, nature-inspired design, contemplation, grandeur, feeling small, spiritual atmosphere, churches."
  },
  {
    "id": "aesthetics-43",
    "work": "Lectures on Aesthetics",
    "text": "It is only in an environment created by art that the gods find themselves at home.",
    "match": "Art and religion, sacred space, temples, churches, home, belonging, imagination, architecture, environment, where God feels at home, design, sanctuary, collective creativity."
  },
  {
    "id": "aesthetics-44",
    "work": "Lectures on Aesthetics",
    "text": "A statue or group, and yet more a relief, cannot be made without considering the place in which such a work of art is to be situated. One ought not first to complete a work of sculpture and then consider where it is likely to be put, but it should in the very conception of it be associated with a definite exterior world, and its spatial form and local position.",
    "match": "Site-specific art, architecture, placement, context, planning ahead, public sculpture, design, installation, foresight, where something belongs, commissions, urban spaces."
  },
  {
    "id": "aesthetics-45",
    "work": "Lectures on Aesthetics",
    "text": "The repose and self-subsistency of a spiritual life, which potentially encloses in itself an entire world, is the most suitable aspect for the ideal form of sculpture.",
    "match": "Stillness, calm, composure, self-possession, inner peace, sculpture, repose, quiet strength, being centered, self-contained, meditation, poise, timeless calm, serenity."
  },
  {
    "id": "aesthetics-46",
    "work": "Lectures on Aesthetics",
    "text": "In the presentment of an individuality of this character by sculpture what is truly substantive is throughout the essential foundation, and neither purely subjective self-knowledge and emotion, nor a superficial and mutable singularity must be permitted in any way to be predominant, but what is eternal in the godlike and our humanity should, divested of all the caprice and contingency of the particular self, be set before our eyes in its unimpaired clarity.",
    "match": "Seeing someone clearly, human dignity, enduring qualities, sculpture, concentration, self-knowledge, transient moods, essential character, portraiture, honoring a person, calm strength."
  },
  {
    "id": "aesthetics-47",
    "work": "Lectures on Aesthetics",
    "text": "It is beyond belief what mere colour is able to accomplish in this art. Two human beings are, for example, something totally distinct. Either is in his self-conscious identity no less than his bodily organism an independent and exclusive spiritual and bodily totality, yet the entire result of this difference is in a picture reduced to a distinction of colours.",
    "match": "Painting, portraiture, colour, individuality, faces, how different people are, art reducing life to colour, oil painting, human presence, visual art, likeness, personality."
  },
  {
    "id": "aesthetics-48",
    "work": "Lectures on Aesthetics",
    "text": "In this connection I have already emphasized the fact as a triumph of art over reality, namely, that it is able to fix that which is most evanescent. This power of art in attaching permanence to momentary things applies not only to the sudden flash of life we find concentrated in certain situations, but also to the magical effect of its external presentment in the rapid changes of its colour.",
    "match": "Photography, painting, preserving a moment, fleeting beauty, memory, nostalgia, art freezing time, sunset, temporary things, loss and time, film, holding on."
  },
  {
    "id": "aesthetics-49",
    "work": "Lectures on Aesthetics",
    "text": "If success is fully attained we may affirm that a portrait of this quality is more to the mark, more like the personality thus conceived than the real man himself is.",
    "match": "Portraiture, photography, biography, seeing someone more truly than a snapshot, art and truth, idealization, character, identity, how we want to be seen, reputation, self-image."
  },
  {
    "id": "aesthetics-50",
    "work": "Lectures on Aesthetics",
    "text": "In short the Ideal itself is not wholly absent from this unperturbed easy-way-of-life. It is the Sabbath of Life, which brings all to one level and removes all badness, simply as such. Men who are thus so whole-heartedly of good temper can neither be wholly bad nor mean.",
    "match": "Ordinary life, Sunday rest, simple pleasures, family meals, good humour, seeing the good in people, imperfect people, contentment, everyday joy, community, forgiveness."
  },
  {
    "id": "aesthetics-51",
    "work": "Lectures on Aesthetics",
    "text": "The paramount claim of that, too, is the direct contact with the most intimate ideality of conscious life. It is more than any other the art of the soul, and is immediately addressed to that.",
    "match": "Music, soul, feelings, emotional contact, listening, sad songs, concert, music that understands you, heart, spirit, comfort, worship, catharsis."
  },
  {
    "id": "aesthetics-52",
    "work": "Lectures on Aesthetics",
    "text": "At the very moment that our organ of sense receives the sound it is gone. The impression that should be given is at once transferred to the tablets of memory. The tones merely resound in the depths of the soul, which are thereby seized upon in their ideal substance, and suffused with emotion.",
    "match": "Live music, concert, sound vanishing, memory, song stuck in your head, emotion, music and time, ephemeral beauty, echo, listening, being moved, remembering a melody."
  },
  {
    "id": "aesthetics-53",
    "work": "Lectures on Aesthetics",
    "text": "Tranquillity of soul is never lost in the compositions of these masters. Grief is no doubt often expressed, but the resolution is always there; the luminous sense of proportion never breaks down in extremes: everything finds its due place knit together in the whole; joy is never suffered to degenerate into unseemly uproar and even lamentation carries with it the most benign repose.",
    "match": "Sad music, grief, composure in sorrow, balance, emotional control, classical music, mourning, dignity, joy without chaos, lament, measure, resilience, peace."
  },
  {
    "id": "aesthetics-54",
    "work": "Lectures on Aesthetics",
    "text": "If such execution is to retain any artistic claim the artist is bound to avoid leaving the impression of a musical automaton, which merely repeats its prescribed lesson mechanically, and instead to animate the entire work with the heart and soul of the composer himself.",
    "match": "Performance, acting, music recital, not phoning it in, stage fright, authenticity, interpretation, soulful playing, covering a song, technique versus feeling, artistic presence."
  },
  {
    "id": "aesthetics-55",
    "work": "Lectures on Aesthetics",
    "text": "It is therefore exclusively united to no specific art type; rather we may define it as the universal art, which is capable of reclothing and expressing under every conceivable mode every content that can possibly enter into or proceed from the imagination of man. And it can do this because its material is nothing more or less than the imagination itself, which is the universal root and ground of all the particular arts and their specific types.",
    "match": "Poetry, literature, writing, imagination, reading, stories, language, universal art, novels, human experience, creative writing, all subjects, expressive freedom."
  },
  {
    "id": "aesthetics-56",
    "work": "Lectures on Aesthetics",
    "text": "In opposition to the ordinary view that youth with its warmth and vigour is the fairest season for poetic creation, we may rather, at least from this point of view, maintain just the opposite, that the ripest season belongs to the autumn of old age, provided that it is able to preserve its energies of outlook and emotion.",
    "match": "Aging, creativity in later life, old age, late bloomers, wisdom, autumn years, maturity, artistry, grandparents, experience, seasons of life, second act."
  },
  {
    "id": "aesthetics-57",
    "work": "Lectures on Aesthetics",
    "text": "If, on the contrary, the prose of life has already appropriated within its mode of vision the entire content of conscious life, setting its seal on all and every part of it, the art of poetry is forced to undertake the task of melting all down again and re-coining the same anew. In every direction it finds itself involved in difficulties by the unresponsive nature of prosaic existence.",
    "match": "Adult life, routine, office job, prosaic world, writing, making art from daily life, re-enchantment, burnout, monotony, seeing anew, creative renewal, modern life."
  },
  {
    "id": "aesthetics-58",
    "work": "Lectures on Aesthetics",
    "text": "The belief in the world as we apprehend it with the vision of ordinary common sense is converted into a belief in the imagination, for which the only world that verily exists is that which the poetic consciousness has created.",
    "match": "Imagination, fiction, poetry, creating a world, reading, daydreaming, art versus common sense, imaginative vision, story, inner world, creativity."
  },
  {
    "id": "aesthetics-59",
    "work": "Lectures on Aesthetics",
    "text": "In just this way Homer is at home in all that he sings to us of his world, and where we are conscious of such intimacy in another we are infected with a like feeling, for we are here face to face with truth, with that spirit which lives in its world, and discovers therein its true being; and it does us good to feel this, inasmuch as the poet is himself present therein heart and soul.",
    "match": "Belonging, being at home in your world, great writing, poetry, authenticity, truth in art, Homer, traveling to a place that feels familiar, feeling understood, homecoming, roots."
  },
  {
    "id": "aesthetics-60",
    "work": "Lectures on Aesthetics",
    "text": "From this point of view a great epic style makes the work appear to be itself its own minstrel. It seems to pass before us self-begotten, a work of independent birth.",
    "match": "Effortless art, great writing, style, invisible author, art that feels natural, masterpiece, craft, spontaneity, narrative, epic poetry, confidence, self-born work."
  },
  {
    "id": "aesthetics-61",
    "work": "Lectures on Aesthetics",
    "text": "One of the most common collisions in the novel, and one most suitable to it, is the conflict between the poetry of the heart and the prose of external conditions antagonistic to it, including with such the contingency such imply.",
    "match": "Dreams versus reality, love versus practical life, poetry of the heart, prosaic obligations, job, family pressure, romance, coming of age, modern novel, idealism, compromise."
  },
  {
    "id": "aesthetics-62",
    "work": "Lectures on Aesthetics",
    "text": "The man who sings and can write poetry has a necessary vocation thereto. He composes because he cannot do otherwise.",
    "match": "Vocation, calling, songwriting, poetry, compulsion to create, writer's block, artistic drive, singing, journaling, creativity, inspiration, necessity, making art."
  },
  {
    "id": "aesthetics-63",
    "work": "Lectures on Aesthetics",
    "text": "The most fleeting moods of the moment, the overjoyment of the heart, the swiftly passing gleams or clouds of careless merriment and jest, sorrow, melancholy, and complaint, in a word, all and every phase of emotion are here seized in their momentary movement or isolated occurrence, and rendered permanent in their expression.",
    "match": "Songwriting, poetry, capturing a mood, fleeting feelings, diary, joy, melancholy, passing emotions, lyric poetry, singing, preserving a moment, emotional expression."
  },
  {
    "id": "aesthetics-64",
    "work": "Lectures on Aesthetics",
    "text": "A veritable tragic suffering, on the contrary, is suspended over active characters entirely as the consequence of their own act, which as such not only asserts its claim upon us, but becomes subject to blame through the collision it involves, and in which such individuals identify themselves heart and soul.",
    "match": "Tragedy, taking responsibility, consequences of your choices, guilt, suffering, drama, fate, owning your actions, downfall, moral seriousness, mistakes, accountability."
  },
  {
    "id": "aesthetics-65",
    "work": "Lectures on Aesthetics",
    "text": "True sympathy, on the contrary, is an accordant feeling with the ethical claim at the same time associated with the sufferer—that is, with what is necessarily implied in his condition as affirmative and substantive.",
    "match": "Empathy, true compassion, pity, helping someone, listening, respecting someone in pain, dignity, suffering, counseling, friendship, kindness, solidarity, not looking down on people."
  },
  {
    "id": "aesthetics-66",
    "work": "Lectures on Aesthetics",
    "text": "In comedy we have a vision of the victory of the intrinsically assured stability of the wholly personal soul-life, the laughter of which resolves everything through the medium and into the medium of such life.",
    "match": "Comedy, laughter, resilience, not taking yourself too seriously, good cheer, surviving embarrassment, humor, improvisation, joy, perspective, lightness, self-assurance."
  },
  {
    "id": "aesthetics-67",
    "work": "Lectures on Aesthetics",
    "text": "What on the other hand is inseparable from the comic is an infinite geniality and confidence capable of rising superior to its own contradiction, and experiencing therein no taint of bitterness or sense of misfortune whatever. It is the happy frame of mind, a hale condition of soul, which, fully aware of itself, can suffer the dissolution of its aims and realization.",
    "match": "Sense of humor, laughing at yourself, bouncing back, good spirits, failure, embarrassment, geniality, optimism, not bitter, resilience, comedy."
  },
  {
    "id": "aesthetics-68",
    "work": "Lectures on Aesthetics",
    "text": "For in human Art we are not merely dealing with playthings, however pleasant or useful they may be, but with the liberation of the human Spirit from the substance and forms of finite condition.",
    "match": "Why art matters, freedom, liberation, art not entertainment, creativity, human spirit, beauty, truth, meaning of art, resisting dehumanization, imagination."
  },
  {
    "id": "hist-phil-01",
    "work": "Lectures on the History of Philosophy",
    "text": "The course of history does not show us the Becoming of things foreign to us, but the Becoming of ourselves and of our own knowledge.",
    "match": "Studying history to understand who you really are; learning from the past; understanding yourself; education; tradition; how the past shapes us; the humanities; philosophy's history; self-discovery through history."
  },
  {
    "id": "hist-phil-02",
    "work": "Lectures on the History of Philosophy",
    "text": "This is the function of our own and of every age: to grasp the knowledge which is already existing, to make it our own, and in so doing to develop it still further and to raise it to a higher level.",
    "match": "What is the point of education? Thinking about dropping out or going back to school; learning; teaching; building on past knowledge; doing research; preserving knowledge; progress; studying; reading; tradition versus innovation; understanding your era."
  },
  {
    "id": "hist-phil-03",
    "work": "Lectures on the History of Philosophy",
    "text": "Philosophy is the objective science of truth, it is science of necessity, conceiving knowledge, and neither opinion nor the spinning out of opinions.",
    "match": "Truth, opinions versus facts, debate, misinformation, fake news, not trusting the news or media, skepticism, science, rigor, philosophy, critical thinking, truth versus opinion, expertise, scholarship, wanting real answers."
  },
  {
    "id": "hist-phil-04",
    "work": "Lectures on the History of Philosophy",
    "text": "Thus we see that Philosophy is system in development; the history of Philosophy is the same.",
    "match": "Personal development, progress, learning over time, building a body of work, consistency, self-improvement, the history of ideas, growth, an evolving worldview."
  },
  {
    "id": "hist-phil-05",
    "work": "Lectures on the History of Philosophy",
    "text": "Only in this manner does Mind attain its freedom, for that is free which is not connected with or dependent on another. True self-possession and satisfaction are only to be found in this, and in nothing else but Thought does Mind attain this freedom.",
    "match": "Anxious thoughts keeping you awake; overthinking; inner freedom; controlling your reactions and emotions; mindfulness; Stoicism; freedom through thought; reflection; worry; mental clarity; meditation; being independent of circumstances."
  },
  {
    "id": "hist-phil-06",
    "work": "Lectures on the History of Philosophy",
    "text": "Freedom signifies the life of the spirit in being turned back within itself in the particular content which appears as another; while spirit is not free if it allows this other-being, either unassimilated or dead, to exist in it as something foreign.",
    "match": "Freedom, authenticity, being yourself, assimilation, feeling foreign, living according to others, independence, self-determination, identity, belonging, culture, making the world your own; choosing your own path when your parents want you to study medicine but you want to be a painter; leaving a stable job or hometown to become an artist or writer, following a creative calling; wearing a mask, performing a role that isn't you, pretending to be someone else, feeling fake or inauthentic; immigrant or child of immigrants caught between two cultures, bicultural, third-culture kid, code-switching between worlds, torn between two homes."
  },
  {
    "id": "hist-phil-07",
    "work": "Lectures on the History of Philosophy",
    "text": "The study of the history of Philosophy is an introduction to Philosophy itself.",
    "match": "Studying philosophy and feeling confused or like you understand nothing; reading Hegel and wanting to understand Hegel's philosophy; where to start with philosophy; being a beginner; an introduction; the humanities; self-study; intellectual curiosity."
  },
  {
    "id": "hist-phil-08",
    "work": "Lectures on the History of Philosophy",
    "text": "The development of philosophic science as science, and, further, the progress from the Socratic point of view to the scientific, begins with Plato and is completed by Aristotle. They of all others deserve to be called teachers of the human race.",
    "match": "Teachers, education, gratitude to mentors, Plato, Aristotle, learning from the greats, the classics, university, wisdom, study, philosophy, great thinkers."
  },
  {
    "id": "hist-phil-09",
    "work": "Lectures on the History of Philosophy",
    "text": "The history of Philosophy is a revelation of what has been the aim of spirit throughout its history; it is therefore the world's history in its innermost signification.",
    "match": "History of ideas, the meaning of history, philosophy, spirit, world history, the big picture, intellectual history, the progress of thought, why ideas matter."
  },
  {
    "id": "hist-phil-10",
    "work": "Lectures on the History of Philosophy",
    "text": "The ultimate aim and business of philosophy is to reconcile thought or the Notion with reality.",
    "match": "Why should I care about philosophy? What is philosophy for? Why study philosophy? The value of philosophy; philosophy; theory versus practice; idealism versus realism; making peace with reality; the intellectual life; meaning; reconciling beliefs with the world; truth."
  },
  {
    "id": "hist-phil-11",
    "work": "Lectures on the History of Philosophy",
    "text": "What the history of Philosophy shows us is a succession of noble minds, a gallery of heroes of thought, who, by the power of Reason, have penetrated into the being of things, of nature and of spirit, into the Being of God, and have won for us by their labours the highest treasure, the treasure of reasoned knowledge.",
    "match": "Gratitude to great thinkers and scientists; admiring the intellectual heroes of the past; the value of philosophy and science; feeling inspired by history’s great minds; wanting to understand deep truths about life, nature, and God; honoring those who came before; intellectual tradition and scholarship."
  },
  {
    "id": "hist-phil-12",
    "work": "Lectures on the History of Philosophy",
    "text": "But there is a distinction between conviction when it rests on subjective grounds such as feelings, speculations and perceptions, or, speaking generally, on the particular nature of the subject, and when it rests on thought proceeding from acquaintance with the Notion and the nature of the thing. In the former case conviction is opinion.",
    "match": "Being sure you are right versus actually knowing; strong personal convictions; trusting your gut versus checking the evidence; confirmation bias; confusing opinion with truth; the difference between belief and knowledge; how to tell if you really understand something; certainty, bias, critical thinking."
  },
  {
    "id": "hist-phil-13",
    "work": "Lectures on the History of Philosophy",
    "text": "Everything which is human, however it may appear, is so only because the thought contained in it works and has worked.",
    "match": "What makes us human; the power of thought; human culture, language, tools, art, and institutions as products of mind; appreciating the intelligence built into civilization; the humanities; thinking as the root of everything we make and do; the dignity of the mind."
  },
  {
    "id": "hist-phil-14",
    "work": "Lectures on the History of Philosophy",
    "text": "Art has thus become the instructress of the people. This was the case with Homer and Hesiod for instance, who, according to Herodotus (II. 53), “Made the Greeks their Theogony,” because they elevated and consolidated ideas and traditions in unison with the spirit of the people, wherever and in whatever confusion they might be found, into definite images and ideas.",
    "match": "The power of art and storytelling; how poems, epics, and myths shape a people; art as a teacher; Homer and Hesiod giving a culture its gods; how art preserves and unifies ideas; culture, tradition, national identity; literature and imagination; artists as educators."
  },
  {
    "id": "hist-phil-15",
    "work": "Lectures on the History of Philosophy",
    "text": "Then it is that Mind takes refuge in the clear space of thought to create for itself a kingdom of thought in opposition to the world of actuality, and Philosophy is the reconciliation following upon the destruction of that real world which thought has begun.",
    "match": "Retreating into your head when the real world disappoints; losing faith in the old order or ideals; alienation from society; building an inner world of ideas; philosophy born from crisis and collapse; thinking as a refuge; finding meaning after loss, upheaval, or grief; idealism."
  },
  {
    "id": "hist-phil-16",
    "work": "Lectures on the History of Philosophy",
    "text": "The people laugh at such things, and boast that philosophers cannot tell them about such matters; but they do not understand that philosophers laugh at them, for they do not fall into a ditch just because they lie in one for all time, and because they cannot see what exists above them.",
    "match": "Being mocked for being book-smart but impractical; absent-minded professors; missing what is right in front of you; anti-intellectualism; people who sneer at philosophy or theory; cleverness versus wisdom; ivory-tower criticism; critics stuck in their rut who cannot see higher things."
  },
  {
    "id": "hist-phil-17",
    "work": "Lectures on the History of Philosophy",
    "text": "“A Pythagorean answered to the question of a father who inquired as to the best education he could give his son, that it should be that which would make him the citizen of a well-regulated State.” This answer is great and true; to the great principle of living in the spirit of one’s people, all other circumstances are subordinate.",
    "match": "What is the best education for my child; raising children to be good citizens; parenting; the purpose of schooling; character and community; living in the spirit of your people; education versus politics; how society shapes who we become; family, citizenship, responsibility."
  },
  {
    "id": "hist-phil-18",
    "work": "Lectures on the History of Philosophy",
    "text": "The Greeks stand between both these extremes in the happy medium; this therefore is the medium of beauty, seeing that it is both natural and spiritual, but yet that the spiritual still remains the governing, determining subject.",
    "match": "Balance and moderation; the golden mean; avoiding extremes; the Greek ideal of beauty; harmony between body and mind, nature and spirit; grace and proportion; living a balanced life; classical art and culture; beauty as a way of life; neither cold abstraction nor raw appetite."
  },
  {
    "id": "hist-phil-19",
    "work": "Lectures on the History of Philosophy",
    "text": "Consciousness as consciousness of the universal, is alone consciousness of truth; but consciousness of individuality and action as individual, an originality which becomes a singularity of content or of form, is the untrue and bad. Wickedness and error thus are constituted by isolating thought and thereby bringing about a separation from the universal.",
    "match": "Selfishness and ego; thinking only of yourself; cutting yourself off from others; narrow individualism; confusing your own opinion with the truth; stubbornly insisting on being different; bad faith and error; isolation from the common good; originality versus mere eccentricity; humility, community, corruption."
  },
  {
    "id": "hist-phil-20",
    "work": "Lectures on the History of Philosophy",
    "text": "Because I am discontented with my end in that it is only subjective, my activity consists in removing this defect and making it objective. In objectivity the end has retained itself; for instance, if I have the end in view of building a house and am active for that end, the house results in which my end is realized.",
    "match": "Turning ideas into reality; ambition and follow-through; frustration with only dreaming about your goals; making a plan and acting on it; building something real; creative work, starting a business, writing a book; dissatisfaction that drives you to achieve; seeing a project completed; effort, execution, craftsmanship."
  },
  {
    "id": "hist-phil-21",
    "work": "Lectures on the History of Philosophy",
    "text": "Socrates opposed to the contingent and particular inward, that universal, true inward of thought. And Socrates awakened this real conscience, for he not only said that man is the measure of all things, but man as thinking is the measure of all things.",
    "match": "Relativism versus truth; “that may be true for you”; everyone having their own truth; thinking critically about your gut feelings; conscience; what makes something right; individual opinion versus reason; the value of thinking for yourself; moral truth; humanism; questioning your impulses."
  },
  {
    "id": "hist-phil-22",
    "work": "Lectures on the History of Philosophy",
    "text": "Philosophy must, generally speaking, begin with a puzzle in order to bring about reflection; everything must be doubted, all presuppositions given up, to reach the truth as created through the Notion.",
    "match": "Confusion and doubt before clarity; questioning everything you were taught; beginning to think for yourself; the value of feeling stuck; studying philosophy; critical thinking; doubt as a path to truth; rethinking your beliefs; the courage to admit you don’t know; intellectual humility."
  },
  {
    "id": "hist-phil-23",
    "work": "Lectures on the History of Philosophy",
    "text": "The child, the uncultured man, lives in concrete individual ideas, but to the man who grows and educates himself, because he thereby goes back into himself as thinking, reflection becomes reflection on the universal and the permanent establishment of the same; and a freedom—formerly that of moving in concrete ideas—is now that of so doing in abstractions and in thoughts.",
    "match": "Education and growing up; learning to think in general principles instead of just reacting to situations; self-reflection; maturing; going inward; studying; becoming a more thoughtful person; childhood versus adulthood; the purpose of a liberal education; developing reason; thinking about your own thinking; reflection, growth, maturity."
  },
  {
    "id": "hist-phil-24",
    "work": "Lectures on the History of Philosophy",
    "text": "This irony is thus only a trifling with everything, and it can transform all things into show: to this subjectivity nothing is any longer serious, for any seriousness which it has, immediately becomes dissipated again in jokes, and all noble or divine truth vanishes away or becomes mere triviality.",
    "match": "Sarcasm and cynicism; joking about everything so nothing matters; not being able to take anything seriously; mocking sincere feelings; defensive irony; detachment; nihilism; the cynic who believes in nothing; banter that hollows out truth; irony, sarcasm, mockery, flippancy, insincerity, losing faith in ideals."
  },
  {
    "id": "hist-phil-25",
    "work": "Lectures on the History of Philosophy",
    "text": "There is, in what is humorous, a self-security which, though with all seriousness it strives after some particular thing, while the opposite of what it aims at always comes to pass, never has for that reason any doubts nor any reflection about itself, since it remains perfectly certain of itself and of what concerns it.",
    "match": "Humour and self-confidence; laughing when your plans go wrong; composure under failure; being at peace with yourself; a sense of humour as inner strength; resilience; patience with life’s ironies; staying secure in yourself when things do not go your way; perspective, maturity."
  },
  {
    "id": "hist-phil-26",
    "work": "Lectures on the History of Philosophy",
    "text": "Our responsibility for what we do is a characteristic of modern times; we wish to decide according to grounds of common sense, and consider this as ultimate.",
    "match": "Personal responsibility; owning your choices; making your own decisions instead of hiding behind fate, authority, or superstition; taking charge of your life; feeling like an adult; freedom to choose; accountability; independence from parents or gurus; guilt and agency; growing up and becoming self-directed."
  },
  {
    "id": "hist-phil-27",
    "work": "Lectures on the History of Philosophy",
    "text": "But true freedom does not consist in flying from enjoyment and the occupations which have as their concern other men and other ends in life; but in the fact that consciousness, though involved in all reality, stands above it and is free from it.",
    "match": "What freedom really is; dropping out versus staying engaged; rejecting pleasure and ambition is not freedom; not being controlled by money, status, or desires; inner detachment; living simply without running away; Stoic calm; engagement with the world without being enslaved by it; self-mastery."
  },
  {
    "id": "hist-phil-28",
    "work": "Lectures on the History of Philosophy",
    "text": "But recollection has another sense, which is given by its etymology, namely that of making oneself inward, going inward, and this is the profound meaning of the word in thought.",
    "match": "Introspection and self-knowledge; figuring out what you really think and feel; going inward; learning as remembering what you already know; therapy and reflection; meditation; quiet time alone; looking back on your life; journaling; trusting your inner voice; mindfulness; depth and self-understanding; memory and identity."
  },
  {
    "id": "hist-phil-29",
    "work": "Lectures on the History of Philosophy",
    "text": "Ideas of individual, temporal, transitory things undoubtedly come from without, but not the universal thoughts which, as the true, have their root in the mind and belong to its nature; by this means all authority is destroyed.",
    "match": "Thinking for yourself; not accepting things just because an authority says so; questioning tradition, parents, or experts; innate ideas; trusting your own reason; where our deepest ideas come from; independence of mind; freedom of thought; self-reliance; being skeptical of received wisdom; intellectual freedom."
  },
  {
    "id": "hist-phil-30",
    "work": "Lectures on the History of Philosophy",
    "text": "The essence of the doctrine of Ideas is thus the view that the True is not that which exists for the senses, but that only what has its determination in itself, the implicitly and explicitly Universal, truly exists in the world; the intellectual world is therefore the True, that which is worthy to be known—indeed, the Eternal, the implicitly and explicitly divine.",
    "match": "Looking beyond appearances to deeper reality; idealism; the world of ideals; truth beyond the senses; what is truly real; eternal truths; the spiritual or intelligible world; philosophy as love of wisdom; beauty, goodness, and justice as more than opinions; aspiration toward higher things."
  },
  {
    "id": "hist-phil-31",
    "work": "Lectures on the History of Philosophy",
    "text": "Because the virtues, considered as the union of the desiring or realizing with the rational, have an illogical moment within them, Aristotle places their principle on the side of feeling in a mean, so that virtue is the mean between two extremes; e.g. liberality is the mean between avarice and prodigality; gentleness between passion and passive endurance; bravery between rashness and cowardice; friendship between egotism and self-effacement, &c.",
    "match": "The golden mean; moderation and balance; avoiding extremes; character and virtue; generosity between stinginess and overspending; gentleness between rage and passivity; courage between recklessness and cowardice; friendship between selfishness and losing yourself; practical wisdom; ethics; habits; temperance; emotional balance; the middle path."
  },
  {
    "id": "hist-phil-32",
    "work": "Lectures on the History of Philosophy",
    "text": "Aristotle indeed appreciates so highly the state, that he starts at once (Polit. I. 2) by defining man as “a political animal, having reason. Hence he alone has a knowledge of good and evil, of justice and injustice, and not the beast,” for the beast does not think, and yet in modern times men rest the distinction which exists in these determinations on sensation, which beasts have equally with men.",
    "match": "Human nature and what sets us apart from animals; politics and community; why we need other people; belonging to society; morality and the knowledge of good and evil; justice; the purpose of the state; citizenship; reason and responsibility; living together; ethics and politics."
  },
  {
    "id": "hist-phil-33",
    "work": "Lectures on the History of Philosophy",
    "text": "Aristotle then says of the value of Philosophy, “Men have begun to philosophize through wonder,” for in it the knowledge of something higher is at least anticipated.",
    "match": "Curiosity and wonder; asking why; awe before the universe; wanting to understand life; the beginning of philosophy; staring at the stars; children’s questions; being amazed by ordinary things; mystery and knowledge; why we seek higher understanding; the joy of learning."
  },
  {
    "id": "hist-phil-34",
    "work": "Lectures on the History of Philosophy",
    "text": "It is thus quite right to say that suffering, pain, &c., are no evil, whereby the conformity with myself, my freedom, might be destroyed; I am elevated over such in the union which is maintained with myself, and even if I may feel them, they can still not make me at variance with myself. This inward unity with myself as felt, is happiness, and this is not destroyed by outward evil.",
    "match": "Pain and suffering; Stoicism; staying calm in hard times; not letting circumstances destroy your peace; resilience; chronic pain or illness; emotional self-control; inner strength; being at one with yourself; enduring grief or bad luck; happiness that does not depend on the outside world."
  },
  {
    "id": "hist-phil-35",
    "work": "Lectures on the History of Philosophy",
    "text": "Happiness in general means nothing more than the feeling of harmony with self. That which is pleasing to the senses is pleasing because a harmony with ourselves is therein contained.",
    "match": "What happiness really is; feeling at peace with yourself; inner harmony; self-acceptance; why simple pleasures feel good; contentment; being comfortable in your own skin; balance; well-being; emotional harmony; the roots of enjoyment; what makes us happy; wholeness; calm satisfaction; Stoic happiness."
  },
  {
    "id": "hist-phil-36",
    "work": "Lectures on the History of Philosophy",
    "text": "Similarly it is the case with Epicurus that while he designated pleasure as the criterion of the good, he demanded a highly cultured consciousness, a power of reflection, which weighs pleasure to see if it is not combined with a greater degree of pain, and in this way forms a correct estimate of what it is.",
    "match": "Choosing pleasure wisely; thinking before you indulge; weighing short-term fun against long-term pain; mindful enjoyment; partying, drinking, or scrolling versus genuine well-being; delayed gratification; self-reflection; the examined life; moderation; pleasure and responsibility; intelligence in everyday choices; Epicurean ethics."
  },
  {
    "id": "hist-phil-37",
    "work": "Lectures on the History of Philosophy",
    "text": "But where distrust is possible, there neither friendship, nor unity, nor constancy of attachment can find a place.",
    "match": "Friendship and trust; suspicion poisoning a relationship; jealousy and distrust; sharing with friends; loyalty; openness; why close friendships need trust; keeping people at arm’s length; community life; generosity; letting others in; fear of being taken advantage of; true companionship."
  },
  {
    "id": "hist-phil-38",
    "work": "Lectures on the History of Philosophy",
    "text": "Further, a second point with Epicurus is the contemplation of death, the negative of existence, of self-consciousness in man; he requires us to have a true conception of death, because otherwise it disturbs our tranquillity.",
    "match": "Fear of death; mortality; death anxiety; coming to terms with dying; carpe diem; not wasting life worrying about death; what death means for the living; philosophical consolation; accepting finitude; enjoying life now; impermanence; peace of mind about what comes after; living without fear."
  },
  {
    "id": "hist-phil-39",
    "work": "Lectures on the History of Philosophy",
    "text": "Because the sceptical conscience demonstrates that in all that is immediately accepted there is nothing secure and absolute, the Sceptics have taken in hand all particular determinations of the individual sciences, and have shown that they are not fixed.",
    "match": "Doubt and skepticism; questioning received wisdom; nothing is certain; distrust of dogma; critical thinking; suspension of judgment; seeing through assumptions; philosophical skepticism; uncertainty; open-mindedness; challenging authorities; the limits of knowledge; questioning what everyone takes for granted."
  },
  {
    "id": "hist-phil-40",
    "work": "Lectures on the History of Philosophy",
    "text": "The point of greatest importance and the leading characteristic in Plotinus is his high, pure enthusiasm for the elevation of mind to what is good and true, to the absolute.",
    "match": "Deep enthusiasm for truth and goodness; idealism; spiritual aspiration; longing to rise above the ordinary; love of philosophy; devotion to a higher ideal; what inspires you; noble ambition; contemplation of the eternal; the desire to know the absolute; Plotinus; passionate seeking; intellectual mysticism; self-transcendence."
  },
  {
    "id": "hist-phil-41",
    "work": "Lectures on the History of Philosophy",
    "text": "He then who gives the name of fanaticism to every effort of the soul to rise to the supersensuous, to every belief that man can have in the virtuous, the noble, the divine, the eternal, to every religious conviction,—may count the Neo-Platonists as being fanatics; but fanaticism is in this case an empty name employed only by the dull finite understanding, and by unbelief in all that is high and noble.",
    "match": "Being called a dreamer, fanatic, or naive idealist; believing in something higher; faith in the noble and divine; religious conviction; mocking people who believe in ideals; cynicism versus idealism; being dismissed for having principles; spiritual longing; following a higher calling; defending belief; moral idealism."
  },
  {
    "id": "hist-phil-42",
    "work": "Lectures on the History of Philosophy",
    "text": "In the Arabic philosophy, which shows a free, brilliant and profound power of imagination, Philosophy and the sciences took the same bent that they had taken earlier among the Greeks.",
    "match": "Islamic Golden Age; Arabic philosophy and science; preserving and translating Greek wisdom; cultural exchange and translation movements; imagination and philosophy; how knowledge travels between civilizations; Baghdad; Avicenna and Averroes; the debt of the West to Arab thinkers; intellectual openness."
  },
  {
    "id": "hist-phil-43",
    "work": "Lectures on the History of Philosophy",
    "text": "But it is only through man’s having the power of thinking that he can make this distinction between good and evil; in thought alone is there thus the source of good and evil, but the healing of the evil which is brought about through thought is also there.",
    "match": "Guilt and moral awareness; knowing good and evil; where conscience comes from; the pain of doing wrong; healing through reflection; thinking through your mistakes; repentance; self-examination; understanding the roots of evil; growing morally; moral responsibility; the value of thought for healing; forgiveness; education."
  },
  {
    "id": "hist-phil-44",
    "work": "Lectures on the History of Philosophy",
    "text": "It is a kingdom of pain, but of purgatory, for that which is in the pain is spirit and not animal, and spirit does not die, but goes forth from its grave.",
    "match": "Suffering and grief; pain that feels unbearable; hope in dark times; resilience; growth through suffering; depression; spiritual crisis; feeling torn apart; the pains of growing up; hard seasons that transform you; grief as love; recovery; purgatory; strength born from pain; endurance."
  },
  {
    "id": "hist-phil-45",
    "work": "Lectures on the History of Philosophy",
    "text": "For the thought of proving through a simple chain of reasoning what was believed—that God exists—left him no rest day and night, and tortured him for long.",
    "match": "Obsessive doubt; wrestling with faith; needing to prove something you believe; questions that keep you up at night; insomnia and anxiety from overthinking; intellectual restlessness; doubt and belief; mathematicians and philosophers obsessing over a proof; the torment of uncertainty; searching for answers; academic obsession."
  },
  {
    "id": "hist-phil-46",
    "work": "Lectures on the History of Philosophy",
    "text": "Then poverty was esteemed better than possession, and to live on alms was considered higher than to support oneself honestly by the work of one’s hands; now, however, it becomes known that poverty is not the most moral life, for this last consists in living by one’s work and taking pleasure in the fruits thereof.",
    "match": "The dignity of work; earning your own living; enjoying the fruits of your labor; career and independence; leaving poverty behind; honest work versus handouts; pride in what you build; work as a source of self-respect; money and freedom; supporting yourself; vocation; self-reliance."
  },
  {
    "id": "hist-phil-47",
    "work": "Lectures on the History of Philosophy",
    "text": "The reconciliation of spirit with the world, the glorification of nature and of all actuality, must not be a Beyond, a Futurity, but must be accomplished now and here. It is this moment of the now and here which thereby comes into self-consciousness.",
    "match": "Living in the present; not waiting for someday to start living; making peace with the world now; making things right here and now; dreams of a better future versus present action; the now or never feeling; healing and acceptance; changing what you can today."
  },
  {
    "id": "hist-phil-48",
    "work": "Lectures on the History of Philosophy",
    "text": "It rather signifies that we should renounce all prepossessions—that is, all hypotheses which are accepted as true in their immediacy—and commence from thought, so that from it we should in the first place attain to some fixed and settled basis, and make a true beginning.",
    "match": "A fresh start; questioning your assumptions; unlearning what you were taught; clearing your mind before deciding; doubting everything; thinking for yourself; starting from scratch; suspending your beliefs; not taking opinions for granted; the search for a solid foundation; beginning again; mental reset; open-mindedness."
  },
  {
    "id": "hist-phil-49",
    "work": "Lectures on the History of Philosophy",
    "text": "Therefore the allegations of those who accuse Spinoza of atheism are the direct opposite of the truth; with him there is too much God.",
    "match": "Being accused of atheism; defending someone whose beliefs are misunderstood; seeing God in everything; pantheism; labels and name-calling; being rejected because you do not fit someone’s ideology; people who defend God while clinging to the world; misunderstanding another’s philosophy; Spinoza; religious controversy."
  },
  {
    "id": "hist-phil-50",
    "work": "Lectures on the History of Philosophy",
    "text": "The result of Leibnitz’s Théodicée is an optimism supported on the lame and wearisome thought that God, since a world had to be brought into existence, chose out of infinitely many possible worlds the best possible—the most perfect, so far as it could be perfect, considering the finite element which it was to contain.",
    "match": "Cheap optimism; “everything happens for a reason”; “this is the best of all possible worlds”; toxic positivity; the problem of evil and suffering; why bad things happen; Voltaire mocking optimism; suffering that cannot be explained away; coping with a flawed world."
  },
  {
    "id": "hist-phil-51",
    "work": "Lectures on the History of Philosophy",
    "text": "Mind is undoubtedly determined in itself, for it is the explicitly existent Notion; its development signifies the coming to consciousness. But the determinations which it brings forth from itself cannot be called innate, for this development must be occasioned by an external, and only on that does the activity of mind react, in order that it may for the first time become conscious of its reality.",
    "match": "Nature versus nurture; are we born blank or with potential; why experience matters for growth; becoming who you are through contact with the world; education drawing out what is within; the need for challenges to awaken your mind; self-development; innate talent versus practice."
  },
  {
    "id": "hist-phil-52",
    "work": "Lectures on the History of Philosophy",
    "text": "When we speak of healthy human understanding, however, of natural feelings, we always have before our eyes a cultured mind; and those who make the healthy human reason, the natural knowledge, the immediate feelings and inspirations found in themselves, into a rule and standard, do not know that when religion, morality, and rectitude are discovered to be present in the human breast, this is due to culture and education, which are the first to make such principles into natural feelings.",
    "match": "Where morality comes from; is it human nature or upbringing; education and culture shaping character; trusting your gut as a moral compass; parents and teachers; moral formation; why people mistake learned habits for natural feelings; social conditioning; the importance of the humanities; cultural relativism."
  },
  {
    "id": "hist-phil-53",
    "work": "Lectures on the History of Philosophy",
    "text": "Man is free, this is certainly the substantial nature of man; and not only is this liberty not relinquished in the state, but it is actually in the state that it is first realized. The freedom of nature, the gift of freedom, is not anything real; for the state is the first realization of freedom.",
    "match": "Growing up and accepting limits; true freedom through laws and responsibility; why society is not the enemy of freedom; feeling restricted by rules; independence versus interdependence; the purpose of government; rights and duties; freedom that is real rather than a fantasy; social contract; adulthood."
  },
  {
    "id": "hist-phil-54",
    "work": "Lectures on the History of Philosophy",
    "text": "Freedom is just thought itself; he who casts thought aside and speaks of freedom knows not what he is talking of. The unity of thought with itself is freedom, the free will.",
    "match": "Free speech and freedom of thought; people who attack intellectuals while praising liberty; anti-intellectualism; the link between thinking and freedom; censorship; why critical thinking matters for democracy; independence of mind; freedom of conscience; propaganda; authoritarianism; the value of thinking for yourself; liberty, reason, autonomy."
  },
  {
    "id": "hist-phil-55",
    "work": "Lectures on the History of Philosophy",
    "text": "To treat barbarians as laymen is quite as it should be—barbarians are nothing but laymen; but to treat thinking men as laymen is very hard.",
    "match": "Being patronized or treated like a child; being kept in the dark; experts who expect you to just obey; being denied information; adults being treated as adults; condescension; the right to think and judge for yourself; education versus indoctrination; paternalism."
  },
  {
    "id": "hist-phil-56",
    "work": "Lectures on the History of Philosophy",
    "text": "All morality of action now rests upon the conviction that the act is done with consciousness of the law, for the sake of the law and out of respect for the law and for itself, without any regard to what makes for happiness. As a moral Being man has the moral law in himself, the principle of which is freedom and autonomy of the will; for the will is absolute spontaneity.",
    "match": "Doing the right thing because it is right, not for a reward; integrity; duty and conscience; moral autonomy; being true to your principles; resisting temptation or social pressure; self-respect; character; honesty when nobody is watching; freedom as self-rule; dignity; moral courage."
  },
  {
    "id": "hist-phil-57",
    "work": "Lectures on the History of Philosophy",
    "text": "This kind of universality which we connect with necessity, Hume calls custom. Because we have often seen results to follow we are accustomed to regard the connection as a necessary one; the necessity to him is thus a quite contingent association of ideas, which is custom.",
    "match": "Habit and custom; expecting the same result because it happened before; superstition and lucky charms; pattern-seeking; correlation versus causation; confirmation bias; why we believe routines keep us safe; the power of repetition; gut expectations; skepticism about cause and effect; learning from experience."
  },
  {
    "id": "hist-phil-58",
    "work": "Lectures on the History of Philosophy",
    "text": "Philosophy, however, is in its own nature capable of being universal; for its ground-work is thought, and it is through thought that man is man.",
    "match": "Philosophy is for everyone, not just a special elite; anyone can learn to think; thinking as the essence of being human; trusting your own intelligence; ordinary people asking big questions; education for all; self-taught thinkers; the universality of thought; human potential."
  },
  {
    "id": "hist-phil-59",
    "work": "Lectures on the History of Philosophy",
    "text": "The highest objectivity which the subject attains, the highest identity of subjective and objective, is that which Schelling terms the power of imagination. Art is thus comprehended as what is inmost and highest, that which produces the intellectual and real in one, and philosophizing is conceived as this genius of art.",
    "match": "Art and creativity; the power of imagination; bringing ideas and feelings into concrete form; painting, music, poetry, writing; the mystery of artistic creation; philosophy and art; being moved by beauty; the union of thought and feeling in a work of art; inspiration, genius."
  },
  {
    "id": "hist-phil-60",
    "work": "Lectures on the History of Philosophy",
    "text": "The utter despair in respect of thought, of truth, and absolute objectivity, as also the incapacity to give oneself any settled basis or spontaneity of action, induced the noble soul to abandon itself to feeling and to seek in Religion something fixed and steadfast; this steadfast basis, this inward satisfaction, is to be found in religious sentiments and feelings.",
    "match": "Losing faith in reason and truth; intellectual burnout; despair over endless doubt; seeking certainty in religion or feelings; existential crisis; why people turn to faith or dogma when thinking fails; longing for something fixed; spiritual seeking; the limits of rationality; consolation in belief."
  },
  {
    "id": "hist-phil-61",
    "work": "Lectures on the History of Philosophy",
    "text": "But the deeper the spirit goes within itself, the more vehement is the opposition, the more abundant is the wealth without; the depth is to be measured by the greatness of the craving with which spirit seeks to find itself in what lies outside of itself.",
    "match": "Deep longing and restlessness; searching for yourself in the world; the desire to connect, love, or belong; feeling that there is so much more out there; why creative people are never satisfied; wanderlust; spiritual hunger; the ache of self-discovery; ambition; depth and desire."
  },
  {
    "id": "hist-phil-62",
    "work": "Lectures on the History of Philosophy",
    "text": "It goes ever on and on, because spirit is progress alone. Spirit often seems to have forgotten and lost itself, but inwardly opposed to itself, it is inwardly working ever forward (as when Hamlet says of the ghost of his father, “Well said, old mole! canst work i’ the ground so fast?”), until grown strong in itself it bursts asunder the crust of earth which divided it from the sun, its Notion, so that the earth crumbles away.",
    "match": "Slow, hidden progress; feeling lost or stuck in a dark period; depression; doubting whether you are growing; perseverance; trusting the process; working quietly underground; waiting for a breakthrough; recovery; spring after winter; the unconscious work of the mind; patience; hope; resilience; transformation."
  },
  {
    "id": "hist-phil-63",
    "work": "Lectures on the History of Philosophy",
    "text": "Moreover we must raise ourselves once for all above the pettinesses of individual opinions, thoughts, objections, and difficulties; and also above our own vanity, as if our individual thoughts were of any particular value.",
    "match": "Petty arguments and ego; letting go of the need to be right; humility; seeing the bigger picture; not taking criticism or disagreements personally; feeling small in a good way; zooming out from daily annoyances; recognizing you are part of something larger; perspective; maturity."
  },
  {
    "id": "hist-phil-64",
    "work": "Lectures on the History of Philosophy",
    "text": "It is my desire that this history of Philosophy should contain for you a summons to grasp the spirit of the time, which is present in us by nature, and—each in his own place—consciously to bring it from its natural condition, i.e. from its lifeless seclusion, into the light of day.",
    "match": "Finding your purpose and calling; being part of your era; bringing your potential into the light; making your unique contribution; seizing the spirit of the time; waking up to what your generation needs; turning talent into action; contributing to the world; courage to act."
  },
  {
    "id": "religion-01",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Religion is for our consciousness that region in which all the enigmas of the world are solved, all the contradictions of deeper-reaching thought have their meaning unveiled, and where the voice of the heart's pain is silenced—the region of eternal truth, of eternal rest, of eternal peace.",
    "match": "Grief, anxiety, panic, fear of death, dying, death anxiety, what happens when we die, looking for peace, religion, prayer, meditation, comfort in hard times, existential dread, loss, spiritual solace, suffering, wanting rest, a quiet heart."
  },
  {
    "id": "religion-02",
    "work": "Lectures on the Philosophy of Religion",
    "text": "What I believe, I also know; it is contained in my consciousness. Faith is a form of knowledge, but by knowledge is usually understood a mediated knowledge, a knowledge involving clear apprehension.",
    "match": "Faith versus reason, belief, doubt, religion, spirituality, trusting something without proof, conviction, knowledge, certainty, religious doubt, what it means to believe."
  },
  {
    "id": "religion-03",
    "work": "Lectures on the Philosophy of Religion",
    "text": "God is Spirit, in that He begets His Son, the Other, posits the Other of Himself, yet in Him is still with Himself, and beholds Himself, and is eternal love.",
    "match": "God, faith, religion, love, spiritual life, the Trinity, Christian theology, divine love, prayer, relationship with God, Christian doctrine."
  },
  {
    "id": "religion-04",
    "work": "Lectures on the Philosophy of Religion",
    "text": "When we say God is love, we are expressing a very great and true thought; but it would be unreasonable merely to take this in such a simple way as a simple characterisation of God without analysing the meaning of love. For love implies a distinguishing between two, and yet these two are, as a matter of fact, not distinguished from one another.",
    "match": "Love, God, relationships, difference, intimacy, unity, commitment, understanding love, faith, community, romance, how two people become one."
  },
  {
    "id": "religion-05",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Love, this sense of being outside of myself, is the feeling and consciousness of this identity. My self-consciousness is not in myself, but in another.",
    "match": "Love, romance, infatuation, losing yourself in someone, ecstasy, connection, longing, partnership, desire, devotion, self-transcendence, being consumed by love."
  },
  {
    "id": "religion-06",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Man is inwardly conscious that in the depths of his being he is a contradiction, and thus there arises an infinite feeling of sorrow in reference to himself.",
    "match": "Guilt, shame, anxiety, feeling broken, depression, self-contradiction, unworthiness, feeling like you don't deserve your success or good fortune, impostor syndrome, existential crisis, spiritual crisis, sadness, regret, being at odds with yourself, feeling like a bad person because of your desires; self-sabotage, pushing loved ones away, shame spirals."
  },
  {
    "id": "religion-07",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Sorrow is present only where there is opposition to what ought to be, to an affirmative. What is no longer in itself an affirmative has no contradiction, no sorrow in it either; sorrow is just negativity in the Affirmative, it means that the Affirmative is something self-contradictory, that it is wounded by its own act.",
    "match": "Why do bad things happen to good people? Why is there so much suffering in the world? The problem of evil; undeserved suffering; why good people suffer; grief, heartbreak, mourning, pain of loss, sorrow, sadness, disappointment, regret, being wounded by what you love."
  },
  {
    "id": "religion-08",
    "work": "Lectures on the Philosophy of Religion",
    "text": "God is Spirit; in His abstract character He is characterised as universal Spirit which particularises itself. This represents the absolute truth, and that religion is the true one which possesses this content.",
    "match": "God, religion, Spirit, particularity, individuality, the universal, Christianity, theology, divine nature, spiritual growth, ultimate reality."
  },
  {
    "id": "religion-09",
    "work": "Lectures on the Philosophy of Religion",
    "text": "God is the absolute Power, we must say that; He alone is Power. Everything which pretends to say of itself that it is, that it has reality, is annulled, absorbed, is only a moment of the absolute God, the absolute Power. God alone is; God alone is the One true reality.",
    "match": "Humility, awe, feeling small, mortality, powerlessness, surrender, God, religion, existential fear, letting go, the universe, control, ultimate power."
  },
  {
    "id": "religion-10",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Thus God is the beginning of all things, and the end of all things. As all things proceed from this point, so all return back to it again. He is the centre which gives life and quickening to all things, and which animates and preserves in existence all the various forms of being.",
    "match": "Where do we come from and where are we going; the meaning of life; everything connected; God as the centre of existence; belonging to something larger; mortality; coming home; purpose; trust in a larger order; everything returns to its source."
  },
  {
    "id": "religion-11",
    "work": "Lectures on the Philosophy of Religion",
    "text": "All the various peoples feel that it is in the religious consciousness they possess truth, and they have always regarded religion as constituting their true dignity and the Sabbath of their life.",
    "match": "Human dignity; sacred rest; the Sabbath; setting aside a day for reflection; what gives life worth; why people are religious; quiet time; stepping back from busyness; honoring something higher; spiritual life as a refuge."
  },
  {
    "id": "religion-12",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Thus man has in his actual worldly life a number of working days during which he occupies himself with his own special interests, with worldly aims in general, and with the satisfaction of his needs; and then he has a Sunday, when he lays all this aside, collects his thoughts, and, released from absorption in finite occupations, lives to himself and to the higher nature which is in him, to his true essential being.",
    "match": "Work-life balance; burnout; working all week; needing a day off; Sunday; rest; weekend reset; stepping back from the hustle; collecting your thoughts; quiet reflection; putting work aside; reconnecting with yourself; spiritual rest; leisure."
  },
  {
    "id": "religion-13",
    "work": "Lectures on the Philosophy of Religion",
    "text": "In the Christian religion I am to retain my freedom or rather, in it I am to become free. In it the subject, the salvation of the soul, the redemption of the individual as an individual, and not only the species, is an essential end. This subjectivity, this selfness (not selfishness) is just the principle of rational knowledge itself.",
    "match": "Personal freedom; individuality; selfhood versus selfishness; every single person matters; being yourself; faith and freedom; personal salvation; self-worth; the importance of the individual; religion that liberates; knowing yourself."
  },
  {
    "id": "religion-14",
    "work": "Lectures on the Philosophy of Religion",
    "text": "God is present, omnipresent, and exists as Spirit in all spirits. God is a living God, who is acting and working. Religion is a product of the Divine Spirit; it is not a discovery of man, but a work of divine operation and creation in him.",
    "match": "God everywhere; a living and active God; feeling God's presence; where faith comes from; religion not invented by humans; being moved by the Spirit; divine spark; encountering God; spiritual awakening; God working in people."
  },
  {
    "id": "religion-15",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The human spirit in its inmost nature is not something so divided up that two contradictory elements might subsist together in it. If discord has arisen between intellectual insight and religion, and is not overcome in knowledge, it leads to despair, which comes in the place of reconciliation. This despair is reconciliation carried out in a one-sided manner. The one side is cast away, the other alone held fast; but a man cannot win true peace in this way.",
    "match": "Doubt; crisis of faith; science versus religion; losing your faith; feeling torn between reason and belief; intellectual honesty; can't believe yet can't leave; suppressing doubts; despair; wanting peace of mind; deconstruction; trying to think your way through."
  },
  {
    "id": "religion-16",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Religion is the consciousness of what is in and for itself true, in contrast to sensuous, finite truth, and to sense perceptions. Accordingly, it is a rising above, a reflecting upon, a transition from what is immediate, sensuous, individual (for the immediate is what is first, and therefore is not exaltation), and is thus a going out and on to an Other.",
    "match": "Going beyond surface appearances; seeking deeper truth; transcendence; restlessness with material life; looking for meaning beyond the senses; stepping back from impulses; spiritual awakening; longing for something more; the limits of sense experience; reflection."
  },
  {
    "id": "religion-17",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Feeling is that which man has in common with the lower animals; it is the animal, sensuous form. It follows, therefore, that when what belongs to the category of justice, of morality, of God, is exhibited to us in feeling, this is the worst possible way in which to draw attention to the existence of a content of such a kind. God exists essentially in Thought.",
    "match": "Gut feeling; trusting emotions; feelings versus reason; “I just feel it”; religion based on emotion; moral intuition; animal instincts; why feelings are not enough; thinking about God; critical thinking; emotional reasoning; passion versus understanding."
  },
  {
    "id": "religion-18",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The mind must forget the object; and in hatred to forget is more than to forgive, just as in love to forget is more than to be unfaithful, and to be forgotten is worse than to be only disregarded.",
    "match": "Holding a grudge; forgiveness; moving on; getting over an ex; out of sight out of mind; letting go of anger; being forgotten; feeling ignored; healing over time; distraction; cooling of love; absence; memory and resentment."
  },
  {
    "id": "religion-19",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The ideas and knowledge of an educated man do not exclude feeling and emotion. On the contrary, feeling nourishes itself, and gives itself permanence by means of ideas, and by means of ideas renews and kindles itself afresh.",
    "match": "Heart and head; emotions and intellect; being educated but still emotional; mature feelings; what keeps love alive; passion sustained by understanding; thoughts shape feelings; emotion and reason together; growing emotionally; renewing affection; reflecting on what you feel."
  },
  {
    "id": "religion-20",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Since the infinite number of individual things, as they are present in immediate, definite existence, cannot, even by means of the most detailed or ample representation, be rendered as a whole, the picture is necessarily always something limited; and in religious perception, which is able only to present its content as a picture, the Idea splits up into a multitude of forms, in which it limits itself and renders itself finite.",
    "match": "Images of God; pictures of the infinite; why art and images fall short; literal religion; imagination; idols; representing God; limits of pictures; many gods; visual representation; words and images are finite; the mystery beyond every picture."
  },
  {
    "id": "religion-21",
    "work": "Lectures on the Philosophy of Religion",
    "text": "“Immediate knowledge” exists where we have not the consciousness of mediation; all the same, it is mediated. We have feelings, and this is something immediate; we have perception, and that appears under the form of immediacy.",
    "match": "Intuition; gut feeling; where did that idea come from; nothing comes from nowhere; hidden influences; assumptions; unconscious bias; upbringing; reasons behind beliefs; unexamined convictions; critical thinking; trusting first impressions; the story behind a feeling."
  },
  {
    "id": "religion-22",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Spirit bears witness to Spirit; this witness is the peculiar inner nature of Spirit. In this the weighty idea is involved that religion is not brought into man from the outside, but lies hidden in himself, in his reason, in his freedom, in fact.",
    "match": "Born with faith; inner light; God within; authenticity; finding your own path; religion taught from outside versus lived from within; trusting your inner voice; spiritual seeking; conscience; inner sense of truth; innate spirituality."
  },
  {
    "id": "religion-23",
    "work": "Lectures on the Philosophy of Religion",
    "text": "If it be said that religion is based upon this feeling of dependence, then the lower animals too must have religion. For man this limitation only exists in so far as he goes above and beyond it; the feeling, the consciousness of limit, implies that he is above and beyond it. This feeling is a comparison of his nature (Natur) with his existence (Dasein) in this moment; his actual existence does not adequately correspond to his nature.",
    "match": "Feeling of dependence; existential need; humans versus animals; self-awareness; knowing your limits; wanting more than you have; ideal versus reality; dissatisfaction; restlessness; “I could be more than this”; the gap between potential and life; transcendence; awareness of limitation."
  },
  {
    "id": "religion-24",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Religion is only for the religious man; that is, for him who at the same time is what he observes. There is no such thing as mere observation here: the observer is, on the contrary, in such a relation to the object, that his observation is not purely external; he is not a simple observer, is not merely in a negative relation to that which he observes.",
    "match": "Faith from the inside; studying religion objectively; outsider versus believer; you have to practice to understand; empathy; spectator versus participant; understanding spirituality; personal experience; reading about God versus knowing God; intellectual distance; engaged knowledge."
  },
  {
    "id": "religion-25",
    "work": "Lectures on the Philosophy of Religion",
    "text": "In the Ego, as in that which is annulling itself as finite, God returns to Himself, and only as this return is He God. Without the world God is not God.",
    "match": "God and the world; why creation; relationship with God; interdependence; we need each other; God needs us; love as mutual dependence; the finite and infinite; God in everyday life; being part of something bigger; finding yourself in relation to others."
  },
  {
    "id": "religion-26",
    "work": "Lectures on the Philosophy of Religion",
    "text": "In the very act of believing, a man accepts something given, something already present. Freedom, on the other hand, requires that this should be posited, produced by myself. But in this demand of freedom, faith is really conceived of as my personal faith, as an inmost certainty which is absolutely and exclusively my own. In this certainty of my own, in this my conviction, my faith has its source and its place.",
    "match": "Owning your beliefs; personal conviction; faith you can call your own; freedom of conscience; doubting inherited religion; choosing your own path; parents' religion versus mine; authenticity; “I believe because I choose to”; interior certainty; taking responsibility for your faith."
  },
  {
    "id": "religion-27",
    "work": "Lectures on the Philosophy of Religion",
    "text": "In worship, God is on the one side, I am on the other; and the essential characteristic here is that I enclose myself with God within myself, know myself in God as my truth, and God in me. The essential thing is this concrete unity.",
    "match": "Worship; prayer; intimacy with God; being at one with God; union with the divine; feeling God within; closeness to God; prayer as meeting; knowing yourself in God; spiritual connection; inner unity; contemplation."
  },
  {
    "id": "religion-28",
    "work": "Lectures on the Philosophy of Religion",
    "text": "There has been an inclination on the part of some (as, for example, in the Kantian philosophy) to consider prayer too as magic, because man seeks to make it effectual, not through mediation, but by starting direct from Spirit. The distinction here, however, is that man appeals to an absolute will, for which even the individual or unit is an object of care, and which can either grant the prayer or not, and which in so acting is determined by general purposes of good.",
    "match": "Prayer; does prayer work; asking God for something; trying to control outcomes; bargaining with God; superstition; manifestation; wishful thinking; faith versus magic; leaving it in God's hands; unanswered prayers; trust in a higher will; letting go of control."
  },
  {
    "id": "religion-29",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Light is an infinite expansion, it is as rapid as Thought; but in order that its manifestation be real, it must strike upon something that is dark. Nothing is made manifest by pure light; only in this Other does definite manifestation make its appearance, and with this, Good appears in opposition to Evil.",
    "match": "Light and shadow; contrast; why we need darkness; good and evil; opposition; things revealed through contrast; hardship gives clarity; without pain no joy; duality; manifesting potential; the shadow side; art and contrast; opposition makes meaning possible."
  },
  {
    "id": "religion-30",
    "work": "Lectures on the Philosophy of Religion",
    "text": "It is the eternal nature of Spirit to die to self, to render itself finite in Nature, and yet it is by the annulling of its natural existence that it comes to itself. The Phoenix is the well-known symbol of this.",
    "match": "Rebirth; starting over; rock bottom; ego death; shedding an old identity; phoenix rising from the ashes; crisis and renewal; dying to yourself; a new beginning; transformation through loss; letting the old self go; resilience after burnout."
  },
  {
    "id": "religion-31",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The mere act of looking around gives nothing sublime, but rather the glance towards heaven which is above and beyond what lies around. This sublimity is in a special sense the character of God in relation to natural things.",
    "match": "Awe; wonder; looking up at the sky; stars; feeling small; perspective; transcendence; the sublime; mountains; nature and God; lifting your eyes from daily life; something above it all; reverence; looking beyond your surroundings."
  },
  {
    "id": "religion-32",
    "work": "Lectures on the Philosophy of Religion",
    "text": "“And God said, Let there be light, and there was light.” Here we have one of the sublimest passages. The Word represents the greatest possible absence of effort, and this breathing is here at the same time light, the world of light, the infinite pouring forth of light; and thus light is degraded to the rank of a word, to something so transitory as a word.",
    "match": "Power of words; speech; saying “let there be”; creation by speaking; creativity; ease of mastery; words create worlds; promises; the weight of a word; God speaking; the beginning of Genesis; making something from nothing; effortless power; expression."
  },
  {
    "id": "religion-33",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Job extols his innocence, finds his destiny unjust, he is discontented, i.e., there is in him a contradiction—the consciousness of the righteousness which is absolute, and the want of correspondence between his condition and this righteousness.",
    "match": "Life is unfair; why do bad things happen to good people; undeserved suffering; feeling punished; “why me”; grief; injustice; Job; complaining to God; bitterness; feeling wronged; good people suffering; the prosperity gospel; feeling let down by God."
  },
  {
    "id": "religion-34",
    "work": "Lectures on the Philosophy of Religion",
    "text": "This subjection is what is finally reached; on the one hand, there is the demand that it should go well with the righteous, and on the other, even the feeling of discontent when this is not the case, has to be given up. It is this resignation, this acknowledgment of God's power, which restores to Job his property and the happiness he had before.",
    "match": "Acceptance; letting go; surrender; making peace with what happened; recovery after loss; resignation; stopping the fight; humility before life; trusting God's wisdom; grief; moving on from unfairness; release from bitterness; restoration."
  },
  {
    "id": "religion-35",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The Greek who has within him the feeling of the necessity calms his soul with that. It is so; there is nothing to be done against it; with this I must content myself; just in this feeling that I must be content with it, that this even pleases me, we have the freedom which is implied in the fact that it is mine.",
    "match": "Acceptance; serenity; fate; letting go of what you can't control; “it is what it is”; peace with reality; freedom in accepting necessity; amor fati; dealing with bad news; calm in hardship; stoicism; making peace with the inevitable."
  },
  {
    "id": "religion-36",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Vexation is the sentiment of the modern world; the feeling of vexation or annoyance presupposes an end, a demand on the part of modern freewill, which considers itself warranted and justified in indulging this feeling if any such end should not be realised.",
    "match": "Annoyance; irritability; bad mood; road rage; feeling entitled; things not going your way; small frustrations ruining the day; modern discontent; lashing out; “why am I so angry”; impatience; expectations; offended when plans fail."
  },
  {
    "id": "religion-37",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The Greeks did not set before themselves any end as absolute, as essential, any end the attainment of which ought to be warranted; their grief is therefore a grief of resignation. It is simple sorrow, simple grief, which has for this reason the element of serenity in it. No absolute end is lost for the individual; here, too, he continues to be at home with himself, he can renounce that which is not realised.",
    "match": "Grief; loss; mourning; sorrow; calm acceptance; tears; serenity in sadness; losing a plan but not yourself; resilience; letting go of a dream; peace with disappointment; funerals; impermanence; a broken dream; quiet sorrow."
  },
  {
    "id": "religion-38",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The Erinyes are the righteous ones, and just because of that they are the well-disposed, the Eumenides. This is not a euphemism, for they really are those who desire justice, and whoever outrages it has the Eumenides within himself. They represent what we call conscience.",
    "match": "The Erinyes and Eumenides; blood-guilt and the Furies; remorse that haunts you; retribution and punishment of wrongdoing; ancient Greek tragedy and the curse of the house; guilt that turns into blessing; Greek religion and divine justice; the avenging conscience."
  },
  {
    "id": "religion-39",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Superstition, put generally, consists in giving to finitude, externality, common immediate reality as such, the value of power and substantiality. It originates in the sense of oppression felt by the spirit, in the feeling of dependence it has in connection with its ends.",
    "match": "Superstition; irrational fear; bad luck; omens; fear of the unknown; anxiety; feeling powerless; knock on wood; horoscopes; conspiracy thinking; being ruled by fear; insecurity; need for control; irrational beliefs; fate."
  },
  {
    "id": "religion-40",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The Free exists only for the Free, and it is only for free men that an other is free too. The absolute freedom of the Idea means that in determining itself, in the act of judgment, or differentiation, it grants the free independent existence of the Other.",
    "match": "Freedom; respecting others' freedom; letting people be themselves; parenting; raising independent children; love without control; autonomy; tolerance; God creating free beings; consent; friendship; releasing someone you love; difference; honoring another's independence."
  },
  {
    "id": "religion-41",
    "work": "Lectures on the Philosophy of Religion",
    "text": "We define God when we say, that He distinguishes Himself from Himself, and is an object for Himself, but that in this distinction He is purely identical with Himself, is in fact Spirit.",
    "match": "God as Spirit; Trinity; Father, Son, and Spirit; divine self-knowledge; God relating to Himself; unity in difference; self-differentiation; Christian doctrine of God; inner life of God; identity within relationship."
  },
  {
    "id": "religion-42",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Here it is revealed what God is; He is no longer a Being above and beyond this world, an Unknown, for He has told men what He is, and this not merely in an outward way in history, but in consciousness. We have here, accordingly, the religion of the manifestation of God, since God knows Himself in the finite spirit.",
    "match": "Is God knowable; God revealing Himself; closeness to God; God no longer distant; knowing God personally; revelation; God speaking to people; God present in consciousness; faith as relationship; God making Himself known; encountering God."
  },
  {
    "id": "religion-43",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Truth is the unveiling of what Spirit is in-and-for-itself. Man is himself Spirit, and therefore the truth exists for him.",
    "match": "Truth; self-knowledge; truth within you; what is spirit; self-discovery; philosophy; knowing yourself; revelation; what it means to be human; the search for meaning; inner truth; understanding your own nature."
  },
  {
    "id": "religion-44",
    "work": "Lectures on the Philosophy of Religion",
    "text": "In the Church Christ has been called the God-Man. This is the extraordinary combination which directly contradicts the Understanding; but the unity of the divine and human natures has here been brought into human consciousness and has become a certainty for it, implying that the otherness, or, as it is also expressed, the finitude, the weakness, the frailty of human nature is not incompatible with this unity.",
    "match": "Incarnation; God becoming human; God understands human weakness; frailty; why God would become weak; Jesus as God and man; divine and human together; human limitations; God identifying with suffering; weakness is not sin; feeling unworthy; the humanity of Christ."
  },
  {
    "id": "religion-45",
    "work": "Lectures on the Philosophy of Religion",
    "text": "“Blessed are the pure in heart, for they shall see God.” Words like these are amongst the grandest that have ever been uttered. They represent a final central point in which all superstition and all want of freedom on Man's part are done away with.",
    "match": "Purity of heart; sincerity; seeing God; honesty; single-minded devotion; simplicity; clean heart; freedom from superstition; inner purity; wholeheartedness; transparency; being genuine; clarity of motive; blessing."
  },
  {
    "id": "religion-46",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The people whom one can love, and for whom our love is real, are a few particular individuals; the heart which seeks to embrace the whole of humanity within itself indulges in a vain attempt to spread out its love until it becomes a mere idea, the opposite of real love.",
    "match": "Loving humanity versus loving actual people; philanthropy; abstract love; loving everyone; misanthropy; helping the world but neglecting those close; caring for strangers versus family; real love; concrete relationships; “I love humanity, it's people I can't stand”."
  },
  {
    "id": "religion-47",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Work done in the sweat of his brow, both bodily work, and the work of the spirit, which is the harder of the two, is immediately connected with the knowledge of good and evil.",
    "match": "Work; labor; earning your bread; sweat and effort; physical work; mental and spiritual work; the work of the spirit being harder; dignity of work; hard work; building your own life; creative work; work and moral knowledge; exhaustion from thinking."
  },
  {
    "id": "religion-48",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Spirit is free, and freedom has within itself the essential element of the disunion referred to. It is in this disunion that independent Being or Being-for-self originates, and it is in it that evil has its seat; here is the source of the evil, but here also the point which is the ultimate source of reconciliation. It is at once what produces the disease, and the source of health.",
    "match": "Freedom and evil; why freedom allows wrongdoing; source of good and evil; healing; the same wound that lets in illness lets in cure; autonomy; individuation; leaving home; rebellion; growing up; separation; the source of reconciliation; crisis as opportunity; disease and cure."
  },
  {
    "id": "religion-49",
    "work": "Lectures on the Philosophy of Religion",
    "text": "God has died, God is dead—this is the most frightful of all thoughts, that all that is eternal, all that is true is not, that negation itself is found in God; the deepest sorrow, the feeling of something completely irretrievable, the renunciation of everything of a higher kind, are connected with this.",
    "match": "The death of God; secular modernity and loss of faith; nihilism and despair after the collapse of ultimate meaning; Good Friday and the absence of God; feeling abandoned by God; the darkest night of the modern world; collective grief over lost faith; theology after the death of God; doubt and the silence of heaven."
  },
  {
    "id": "religion-50",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The course of thought does not, however, stop short here; on the contrary, thought begins to retrace its steps: God, that is to say, maintains Himself in this process, and the latter is only the death of death. God comes to life again, and thus things are reversed.",
    "match": "Hope after despair; Easter; resurrection; light at the end of the tunnel; God comes to life; reversal; new beginnings after grief; death defeated; faith after loss; resilience; recovery; suffering is not the end; life out of death; turning point."
  },
  {
    "id": "religion-51",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The subjectivity which has come to understand its infinite worth has thereby abandoned all distinctions of authority, power, position, and even of race; before God all men are equal. It is in the negation of infinite sorrow that love is found, and there, too, are first found the possibility and the root of truly universal Right, of the realisation of freedom.",
    "match": "Equality; human dignity; anti-racism; everyone equal before God; love born from shared sorrow; universal human rights; freedom; solidarity; overcoming class and status; suffering that connects people; respect; common humanity; social justice."
  },
  {
    "id": "religion-52",
    "work": "Lectures on the Philosophy of Religion",
    "text": "Baptism shows that the child has been born in the fellowship of the Church, not in sin and misery; that he has not come into a hostile world, but that the Church is his world, and that he has only to train himself in the Spiritual Community which already actually exists as representing his worldly condition.",
    "match": "Having a child; birth; parenting; raising children; bringing a child into the world; community support; belonging; hope for the next generation; welcome; fellowship; a child's place in the world; education; growing up in a community; not a hostile world."
  },
  {
    "id": "religion-53",
    "work": "Lectures on the Philosophy of Religion",
    "text": "What we have here is the consciously felt presence of God, unity with God, the unio mystica, the feeling of God in the heart. This is the Sacrament of the Supper, in which Man has given him in a sensible immediate way the consciousness of his reconciliation with God, the abiding and indwelling of the Spirit in him.",
    "match": "Feeling God's presence; mystical union; communion; Eucharist; Lord's Supper; God in your heart; inner peace; being reconciled with God; quiet prayer; indwelling Spirit; closeness to God; sacred ritual; experiencing God."
  },
  {
    "id": "religion-54",
    "work": "Lectures on the Philosophy of Religion",
    "text": "The aim of philosophy is to know the truth, to know God, for He is the absolute truth, inasmuch as nothing else is worth troubling about save God and the unfolding of God's nature. Philosophy knows God as essentially concrete, as spiritual, real universality which is not jealous but imparts itself. Light by its very nature imparts itself.",
    "match": "Why study philosophy; knowing God; seeking truth; theology and philosophy; God shares Himself; light giving itself; generosity of truth; the value of thinking about God; faith seeking understanding; wisdom; purpose of philosophy; truth is self-giving."
  },
  {
    "id": "letters-01",
    "work": "Letters",
    "text": "I saw the Emperor—this world-soul—ride out of the city to reconnoitre; it is indeed a wonderful sensation to see such an individual, concentrated here at a single point, seated on a horse, reaching out over the world and mastering it.",
    "match": "War, history, great leaders, Napoleon, ambition, awe before power, politics, military, being near historic events, charisma, world events, a powerful person; a powerful leader who inspires and unsettles you, charisma and unease, awe before authority, mixed feelings about a leader."
  },
  {
    "id": "letters-02",
    "work": "Letters",
    "text": "I am in it up to my ears. It is no small matter to write a book of the most abstruse content, thirty sheets long, in the first semester of one's marriage. But the injustice of the times! I am not an academic; for the proper form I should have needed another year, but I need money in order to live.",
    "match": "Working all day and night to finish a demanding book; a huge publisher deadline; needing money from your writing in order to live; financial pressure while finishing a long philosophical work; balancing a new marriage and exhausting intellectual work; writing for money."
  },
  {
    "id": "letters-03",
    "work": "Letters",
    "text": "I am curious what you will say about the idea of this first part, which is really the introduction—for I have not yet got beyond introducing, in mediam rem.",
    "match": "Launching a book or big project; sharing your finished work with a friend and wondering what they will say; feeling like you have only written the introduction and have not reached the main point; being nervous about feedback on a first part."
  },
  {
    "id": "letters-04",
    "work": "Letters",
    "text": "Now, my love, I write to you from this capital of the civilized world.",
    "match": "Travel, Paris, the big city, ambition, missing your partner, writing letters, living away from home, culture, excitement, homesickness, adventure, the center of the world."
  },
  {
    "id": "letters-05",
    "work": "Letters",
    "text": "The kiss is the deeper language in which souls reach one another; my heart flows over into yours.",
    "match": "Romantic love, kissing your partner, affection, intimacy, being in love, deep connection, longing for a partner, a love letter, feeling swept away by romance, wanting to express love."
  },
  {
    "id": "letters-06",
    "work": "Letters",
    "text": "And now I kiss you and them for the last time in writing; next time in person.",
    "match": "Writing home to your wife and children from a trip; missing your family and kids; kissing them in a letter and promising to kiss them in person soon; going home to your family after travel; long-distance marriage while traveling for work; family affection."
  },
  {
    "id": "letters-07",
    "work": "Letters",
    "text": "Today the weather is ugly; I hope for better for the journey, but I shall be heartily glad to sit again with you all in a proper warm room.",
    "match": "Homesick while traveling; bad weather on a trip; tired of sightseeing and hotels; missing your family and wanting to come home; simple comforts; longing to sit in a proper warm room with the people you love."
  },
  {
    "id": "early-01",
    "work": "The Spirit of Christianity and Its Fate",
    "text": "This feeling of life, which finds itself again, is love; and in love, fate is reconciled.",
    "match": "Love healing, reconciliation, moving on, finding yourself again after loss or hardship, missing the person you used to be, fate, forgiveness, relationships, making up with an estranged sibling or family member, feeling alive again, grief, hope, making peace with what happened."
  },
  {
    "id": "early-02",
    "work": "The Spirit of Christianity and Its Fate",
    "text": "The sinner is more than a crime possessing a personality; he is a human being; crime and fate are in him; he can return to himself again.",
    "match": "Guilt, redemption, second chances, being defined by your worst mistake, forgiveness, criminal justice, shame, rehabilitation, self-forgiveness, hope, starting again after doing wrong."
  },
  {
    "id": "early-03",
    "work": "Who Thinks Abstractly?",
    "text": "Who thinks abstractly? The uneducated person, not the educated one.",
    "match": "Education, snobbery, common sense, being book-smart versus wise, prejudice, class, condescension, critical thinking, intellectual arrogance, everyday judgment, educated fools."
  },
  {
    "id": "early-04",
    "work": "Who Thinks Abstractly?",
    "text": "It is thus a murderer being led to the place of execution. To the common people he is nothing more than a murderer. Ladies perhaps remark that he is a strong, handsome, interesting man.",
    "match": "Judging people by labels, prejudice, seeing someone as only one thing, first impressions, gossip, public shaming, nuance, empathy, stereotypes, criminal, public opinion, refusing to see a person whole."
  },
  {
    "id": "early-05",
    "work": "Diary of a Journey through the Bernese Alps",
    "text": "The sight of these eternally dead masses gave me nothing but the monotonous and tedious idea: it is so.",
    "match": "Hiking in the mountains and feeling nothing; nature feels boring, empty, or uninspiring; not moved by beautiful scenery; disappointment on a trip; boredom and monotony; the dead mountains; it is what it is."
  }
];

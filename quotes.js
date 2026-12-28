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
    "match": "Alienation, feeling out of place, burnout, including nurse, therapist, or counselor burnout, caregiver burnout, compassion fatigue, secondary trauma from listening to other people's problems; modern work life, society feels fake, wearing a mask and performing a role that isn't you, being a stranger to yourself and the world, cultural pressure, disconnection, meaninglessness, not belonging, hopelessness about the world."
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
    "match": "Forgiveness, heartbreak, betrayal, healing after a mistake, letting go, moving on after a fight, guilt, holding a grudge, scars, reconciliation, recovery, making peace with the past; a girlfriend or boyfriend leaving you for someone else, being dumped, cheated on, left for another person, an ex who moved on; missing the person you used to be; an estranged brother, sibling, or family member you no longer speak to; wanting to heal a family falling-out."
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
    "match": "Craving, ambition, desire, wanting something badly, appetite, longing, motivation, pursuit, romance and attraction, restlessness, phone addiction, hunger for more, drive; comparing yourself to others on social media, scrolling and craving likes, wanting what others have, jealousy when a friend gets engaged or succeeds before you; celebrity worship, fandom, idols, fixation on famous people; money, greed, materialism, consumerism, thinking money is the root of all evil; feeling empty after achieving your goals because desire never rests."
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
    "match": "Children and education; parenting; raising a child; a child's right to schooling and upbringing; teaching kids; child development; homework; helping a child become who they are."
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
    "match": "Poetry, writing, literature, spoken word, language, self-expression, reading, novels, lyrics, essays, speech, communication, art with words."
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
    "match": "Freedom, authenticity, being yourself, assimilation, feeling foreign, living according to others, independence, self-determination, identity, belonging, culture, making the world your own; choosing your own path when your parents want you to study medicine but you want to be a painter; leaving a stable job or hometown to become an artist or writer, following a creative calling; wearing a mask, performing a role that isn't you, pretending to be someone else, feeling fake or inauthentic."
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
    "id": "letters-01",
    "work": "Letters",
    "text": "I saw the Emperor—this world-soul—ride out of the city to reconnoitre; it is indeed a wonderful sensation to see such an individual, concentrated here at a single point, seated on a horse, reaching out over the world and mastering it.",
    "match": "War, history, great leaders, Napoleon, ambition, awe before power, politics, military, being near historic events, charisma, world events, a powerful person."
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

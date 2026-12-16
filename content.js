/* =====================================================================
   CONTENT FILE — this is the only file you need to edit for your writing.
   ---------------------------------------------------------------------
   Each year on the timeline is one { ... } block below, in order.

   type: "film"  = full entry (big dot, paragraphs + media)
   type: "note"  = short historical marker (small dot)

   title:     heading shown at the top of the panel
   subtitle:  small line under the heading (e.g. film title · director)

   blocks: the body of the entry, top to bottom. Kinds of block:
     { p: "Your paragraph text." }
         Use <i>Film Title</i> for italics, <b>...</b> for bold.
     { image: "images/file.jpg", caption: "...", credit: "..." }
         Put image files in the images/ folder (or use a full https:// link).
     { youtube: "VIDEO_ID", caption: "..." }
         The ID is the part after watch?v= in a YouTube link.
     { vimeo: "VIDEO_ID", caption: "..." }
     { link: "https://...", label: "...", source: "..." }
         Shows as a clickable card.

   A paragraph followed directly by an image or video sits beside it on
   wide screens (they alternate sides). Leave a field as "" and a dashed
   placeholder box is shown so you can see where it goes.
   ===================================================================== */

/* INTRO — the first screen, above the timeline.
   synthesis: one or more paragraphs (one per line) that tie the films together. */
const INTRO = {
  title: "The Female Struggle in Iran Communicated Through Cinema",
  subtitle: "A Timeline of Protest through Iranian Cinema",
  heading: "Synthesis",
  synthesis: [
    "To talk about the issues in Iran is to talk about the female struggle in Iran. Even in films that follow a man's story, it is impossible to address the situation without addressing the “Woman Problem” in Iran. It is imperative to recognize how deeply ingrained female oppression is in Iranian legislation. This is identifiable through all five films. <i>Offside</i>, <i>A Separation</i>, <i>The Salesman</i>, <i>The Seed of the Sacred Fig</i>, and <i>It Was Just an Accident</i> were made by three directors over nearly twenty years, in genres ranging from satire to courtroom drama to revenge thriller. Yet these films belong together. Each one is shaped by the same set of laws in Iran, developing over two decades. Different generations' responses, the attitude of the Iranian people, and the public ideals of the time are expressed through these movies beautifully.",
    "When all five are put in conversation, it becomes clear that every woman in these films lives under rules written in the first years of the Islamic Republic. Each director had to decide how much of the reality of the Iranian people, specifically Iranian women, the censors would allow him to show, and how many rules he was ready to break. Read in order, the films trace a single arc. The state's control over women moves inward: from the stadium gate to a personal ordeal in a divorce court, from the courtroom into the home, and from the home into the family unit.",
    "Women's resistance changes form throughout the films. The girls in <i>Offside</i> negotiate with their guards and disguise themselves, Simin and Razieh work around a legal system, and Rana protects herself quietly. In <i>The Seed of the Sacred Fig</i>, the daughters of Mahsa Amini's generation begin protesting, and they reveal themselves instead of disguising themselves. In <i>It Was Just an Accident</i>, the women appear fully uncovered, and they are violent toward their oppressors. The directors' own lives follow the same path. Panahi no longer awaits censor approval, Farhadi's restraint ended in a boycott, and Rasoulof is in exile. Each film had to fight the same censors its characters face, and throughout these films, the female struggle persists.",
  ],
};

const ENTRIES = [
  { year: 1978, type: "note", title: "The Cinema Rex fire, Abadan", blocks: [
      { p: "On August 19, 1978, arsonists set fire to the Rex Cinema in Abadan, killing 377 people. Widespread anger over the fire led to street violence across Iran. It is considered a key point in the revolution that overthrew the Shah six months later (“For the Record”)." },
      { image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDwVrVeP06teXbtQDhI6-89ob8KSt1f6PYZ6s8MFjuag&s=10", caption: "The burned interior of the Rex Cinema, Abadan, 1978.", credit: "" },
  ]},
  { year: 1979, type: "note", title: "Revolution; Family Protection Law suspended; March 8 women's march", blocks: [
      { p: "The revolution that removed the Shah from power was carried out by a broad coalition of Iranians across the country. It was only redefined as specifically “Islamic” (the “Islamic Revolution”) years later, as clerical leaders consolidated power between 1979 and 1981. One of the new government's first acts was to suspend the Family Protection Law, which ended women's right to petition for divorce and gave men exclusive custody of their children (Esfandiari). On March 8, 1979, thousands of women marched in Tehran against the proposed hijab requirement, chanting for “freedom of choice in clothes.”" },
      { image: "", caption: "", credit: "" },
  ]},
  { year: 1983, type: "note", title: "Mandatory hijab written into law", blocks: [
      { p: "Khomeini first called for women to wear the hijab in March 1979, and veiling was required in government offices from 1980. In 1983, the hijab was written into law for every woman in Iran, including non-Muslims and foreigners, and appearing in public without one became a punishable crime. Women could no longer appear on television or in movies without a hijab (Maranlou), even in scenes set in their own homes, where they otherwise would not wear one." },
  ]},
  { year: 2006, type: "film", title: "<i>Offside</i>", subtitle: "Directed by Jafar Panahi · 2006", blocks: [
      { p: "<i>Offside</i>, directed by Jafar Panahi, was released in 2006. By the time Panahi made <i>Offside</i>, his international recognition could not protect his work from Iranian censors. His previous films, including <i>The Circle</i> and <i>Crimson Gold</i>, either had scenes cut or were never approved for screening in Iran. Panahi decided to work outside of the system when producing <i>Offside</i>. He filmed much of the movie on the day of the actual Iran–Bahrain qualifier match at Azadi Stadium with non-professional actors. Because the result of the game would swiftly change his movie, two scripts were written. The choice of comedy in the movie is also extremely strategic. Panahi explained that his films are about the restrictions placed on people, and he used soccer, an innocent and apolitical passion of the Iranian people, to expose the restrictions on women in Iran. Satire allowed Panahi to criticize the ban on women in stadiums while keeping the film lighthearted and retaining his plausible deniability with the Iranian censors. Panahi's true love is the Iranian people, and it was important that they were able to feel seen by him and his work. His tactics of guerrilla filming and comedic relief were all fueled by his love for the Iranian people and by dodging the censors. Unfortunately, this did not work, and while <i>Offside</i> did win the Silver Bear in Berlin, it never reached above-ground Iranian theaters." },
      { image: "", caption: "", credit: "" },
      { p: "<i>Offside</i> tells the story of a small, brave group of women trying to sneak into a stadium for Iran's World Cup qualifying match. Women are banned from stadiums. The girls, in disguise, enter the stadium but are caught and held in a makeshift pen outside the stadium wall. While they can hear the game and the crowd, they cannot see the field. Their guards are rural conscripts who are as trapped by their orders as the girls are by the law, and neither side can fully explain why the rule exists (<i>Offside</i>, 00:28:00–00:37:00). Panahi never shows the match, and we are left in oblivion with the young women. The audience follows it only through the roar of the crowd and a soldier's reluctant play-by-play, which places the viewer outside the wall with the women. The girls argue and joke more than they plead (<i>Offside</i>, 00:29:51–00:32:56), and when they are caught, they negotiate with the guards (<i>Offside</i>, 00:35:00–00:36:00). The film also refuses to show their punishment. The van taking them to the vice squad is swallowed by the street celebration after Iran wins, and the story is left open-ended in the crowd (<i>Offside</i>, 01:29:00–01:31:38)." },
      { youtube: "QAhagoQbN7g", caption: "<i>Offside</i> trailer (Sydney Film Festival)" },
      { p: "They resist this ban through disguise and loopholes, a method of rebellion that challenges the rule without confronting the state. Short hair, men's clothing, face paint, and lowered, raspy voices all play parts in this disguise. Because all femininity must be covered up, it is clear that this ban was not about soccer, but about where a woman's body is permitted. The bathroom scene illustrates this most clearly. Because the stadium was built without a place for women, a soldier escorts one girl into the men's room with a poster of a player held over her face. She escapes to watch the game and then returns to the pen on her own (<i>Offside</i>, 01:00:03–01:05:00). Her return is the pattern of the entire film. The women test the boundary but stay inside an unspoken agreement with the men guarding it, and the guards in turn bend the rules for them. In 2006, resistance took the form of negotiation and civility." },
      { p: "<i>Offside</i> was released in the same weeks that Iran's leaders clashed over legislation on women's place in soccer. On April 24, 2006, President Ahmadinejad announced on state television that women and families should receive “the best stands” at national matches, reversing a ban in place since 1979 (“Iran Opens Stadiums”). Within two weeks, after senior clerics objected, Supreme Leader Khamenei instructed the government to “consider the religious leaders' views,” and the decision was withdrawn (“Iran to Keep Stadium Ban”). This was the first—but surely not the last—time that Khamenei openly overruled the new president. Thirteen years later, Sahar Khodayari was arrested for sneaking into a stadium." },
  ]},
  { year: 2009, type: "note", title: "Disputed election and the Green Movement", blocks: [
      { p: "Tens of thousands of women campaigned for the reformist candidates in the 2009 presidential election. For the first time, candidates had women advising them and campaigning for them in public. When Ahmadinejad was declared the winner, millions protested and were met with a brutal crackdown by the government." },
      { image: "images/green-movement-2009.jpg", caption: "Green Movement supporters at a 2009 rally.", credit: "Photo: ISNA" },
  ]},
  { year: 2010, type: "note", title: "Panahi and Rasoulof arrested and sentenced", blocks: [
      { p: "In March 2010, Jafar Panahi and Mohammad Rasoulof were arrested on the set of a film about the aftermath of the 2009 election (“The Seed of the Sacred Fig: Director”). Both were sentenced to six years in prison, and Panahi was also banned from filmmaking, travel, and giving interviews for twenty years (Hristova). The same year, Asghar Farhadi's permit for <i>A Separation</i> was revoked after he spoke in support of Panahi (“Iran Restricts Film Director”)." },
      { image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREKJmDcI55jYsUWtB1_8idkprwDc5zoNjWB_69QJyoKg&s=10", caption: "Jafar Panahi and Mohammad Rasoulof at the Locarno Film Festival.", credit: "" },
  ]},
  { year: 2011, type: "film", title: "<i>A Separation</i>", subtitle: "Directed by Asghar Farhadi · 2011", blocks: [
      { p: "Asghar Farhadi's position inside the Iranian film industry is in great contrast to Panahi's. Farhadi worked within the licensing system. In September 2010, Farhadi was in the middle of producing <i>A Separation</i> under the title <i>Nadir Divorces Simin</i> when the Ministry of Culture revoked its permit after Farhadi spoke in support of Panahi and Mohsen Makhmalbaf at an awards ceremony, saying he hoped the coming year would be “in no way like these years” (“Iran Restricts Film Director”). Shooting resumed once the controversy passed, and Farhadi finished the film by remaining within the lines drawn by the Ministry. This restraint is identifiable in the movie through its lack of political statement. Farhadi expressed his criticism through the structure of the courts, family, and religion in the film. The film won the Golden Bear in Berlin and became the first Iranian film to win an Academy Award." },
      { image: "", caption: "", credit: "" },
      { p: "<i>A Separation</i> opens with Simin asking a judge for a divorce from her husband, Nadir. Simin is unhappy with her life in Tehran and wants their upper-middle-class family to emigrate. Nadir refuses, choosing instead to stay and care for his father, who has Alzheimer's. Neither is willing to leave their daughter. The judge finds Simin's reasons insufficient for divorce or custody, and Simin moves out of the house. Nadir hires Razieh, a devout working-class woman, to care for his father. Razieh takes the job without her husband Hodjat's permission. After a confrontation in which Nadir pushes Razieh out of the apartment, she suffers a miscarriage, and the two families are pulled into a criminal case. As the audience is kept in the dark, each character lies and twists the story to fit their agenda. As John Powers notes, the film has no villain, and “everybody has their reasons” (Powers). The families eventually come to a conclusion among themselves, and when Razieh will not swear on the Quran, it is revealed that she lied about the cause of her miscarriage. The final scene returns to the divorce court, where eleven-year-old Termeh must choose which parent to live with. Farhadi cuts away before she answers, and the credits roll over Nadir and Simin waiting apart in the hallway (<i>A Separation</i>, 01:58:00–02:00:00)." },
      { youtube: "58Onuy5USTc", caption: "<i>A Separation</i> official trailer (Sony Pictures Classics)" },
      { p: "Constraints on women in 2011 are written into law, and they affect every class. Simin is educated, financially secure, and determined to leave, but she cannot obtain a divorce on her own terms or take her daughter abroad without her husband's consent. Razieh has none of Simin's advantages, and her restrictions are religious rather than legal. Before she can help the elderly man after he soils himself, she calls a cleric to ask whether doing so is a sin. Razieh hides her new employment from her husband, who would not approve of her caring for an old man alone. While the men argue for their pride, Razieh's conscience cannot be negotiated, and she refuses to lie on the Quran to receive a large settlement her family desperately needs. Termeh, raised by her father to be honest, lies to the investigator to protect him from a long jail sentence and breaks down crying in the car afterward (<i>A Separation</i>, 01:36:50–01:40:00). All of the women in the film experience institutional or religious constraints that prohibit them, whether by their own will or not, from doing what they would like." },
      { p: "In the first weeks of the Islamic Republic, one of the government's first acts was to suspend the Family Protection Law. Men could divorce their wives “by simple declaration” and “gained exclusive custody of their children,” while women could file for divorce only if the right was written into their marriage contracts (Esfandiari). Women's activists modified parts of the law under Khatami's rule, but under Ahmadinejad, any momentum for activism was stunted. The government shut down <i>Zanan</i>, the leading Iranian feminist magazine, and organizers of the One Million Signatures Campaign for equal rights were arrested. <i>A Separation</i> was filmed in the aftermath of the 2009 Green Movement. The crackdown on protesters extended to the country's artists, and Farhadi's permit was revoked (“Iran Restricts Film Director”). Simin's desire to leave reflects the fact that emigration was “the best shot” for many Iranians of her generation (Rouhi)." },
  ]},
  { year: 2016, type: "film", title: "<i>The Salesman</i>", subtitle: "Directed by Asghar Farhadi · 2016", blocks: [
      { p: "<i>The Salesman</i>, directed by Farhadi, was released in 2016. The film follows a couple starring in a Tehran production of Arthur Miller's <i>Death of a Salesman</i>, and in the backstage scenes the censors cut parts of Miller's text while an actress complains about having to be fully covered in a scene where her character is supposed to be half-dressed (Jenkins). Farhadi reveals how he contends with censorship and the government, making the audience aware of what is missing from every Iranian film, including his own. The film is classified as a revenge thriller. <i>The Salesman</i> won the Oscar for Best Foreign Language Film in 2017, but Farhadi refused to attend the ceremony in protest of the United States' travel ban on Iranian citizens, saying the conditions attached to his visit were “in no way acceptable” (Kauffman). His lead actress, Taraneh Alidoosti, also refused, calling the ban “racist” (Kauffman)." },
      { image: "", caption: "", credit: "" },
      { p: "Emad and Rana are forced out of their apartment when the building begins to collapse because nearby construction disturbed its structure. There are visuals of cracking walls and crumbling floors. A fellow actor offers them a place to stay in an apartment he manages. The apartment belonged to a woman described only as a single woman with “a lot of acquaintances.” In reality, she was a prostitute. One of her former clients enters the apartment while Rana is in the shower and assaults her. Whether she was sexually assaulted is left vague, an unspoken detail in the film. Farhadi keeps the attack off screen. Rana refuses to go to the police, and Emad, who “feels compelled to avenge his wife and assuage his pride,” begins his own investigation. After much effort, he identifies the attacker: an elderly man with a family. He insists on humiliating him in front of his family and taking his honor, even though his wife does not support it. While Emad took this older man's honor, Rana felt more distant from her husband than ever before." },
      { youtube: "r-61yYjKHHc", caption: "<i>The Salesman</i> official US trailer (Amazon Studios)" },
      { p: "The story begins with Rana's assault, but it follows her husband. Rana refuses to report the assault because the attack “could be interpreted as related to sex,” and the shame would fall on her rather than on the perpetrator. Emad treats the assault as an injury to his honor. His revenge serves his pride more than his wife. The two women, Rana and the former tenant, are absent from their own stories. The attack is never seen, and the former tenant is never seen or heard. As Mark Jenkins observes, the bandage on Rana's head conveniently “takes the place of the headscarf” that censors require, even in a scene set inside her own home. The confinement that began at a stadium gate in <i>Offside</i> has reached the inside of the home and the female body itself." },
      { p: "<i>The Salesman</i> was produced during a short period of optimism following the 2015 nuclear deal. According to Rouhi, many Iranians believed the agreement would end sanctions and isolation and lead to domestic reform. The laws governing women's bodies remained the same as in the 1980s. The 1981 Islamic Law of Retribution introduced punishments including flogging and stoning for crimes ranging from adultery to violations of the dress code, and showing a small amount of hair became punishable by up to 70 lashes (Esfandiari). Rana's silence is seen as a rational decision. When the nuclear deal collapsed after the United States withdrew in 2018 (Rouhi 191), public frustration spread." },
  ]},
  { year: 2019, type: "note", title: "Sahar Khodayari, the “Blue Girl”; women let into Azadi Stadium in October", blocks: [
      { p: "In 2019, Sahar Khodayari was caught trying to enter a stadium disguised as a man and was sentenced to six months in prison. In protest, she set herself on fire in front of the courthouse and died days later (Pfeiffer). The international pressure that followed her death forced Iran to admit women to Azadi Stadium in October 2019 for the first time in nearly four decades, though they were given only 4,000 tickets and seated separately from men (Pfeiffer)." },
      { image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXLF1zJynhxzBzKlqEX5fMlZeYdx4i8PwKHlspq4I8RA&s=10", caption: "Sahar Khodayari, known as the “Blue Girl.”", credit: "" },
      { image: "https://gdb.rferl.org/cda90e83-f6f5-4084-9090-1fae0b1d64c4_cx0_cy12_cw0_w1200_r1.jpg", caption: "Women fans at a soccer match in Iran.", credit: "Photo: RFE/RL" },
      { link: "https://iranwire.com/en/features/66369/", label: "Iranian Women's 15-Year Fight to Enter Stadiums", source: "IranWire" },
  ]},
  { year: 2022, type: "note", title: "Mahsa Amini; Woman, Life, Freedom", blocks: [
      { p: "On September 16, 2022, Mahsa Amini, a 22-year-old from Iran's Kurdistan region, died in custody after being arrested for improperly wearing her hijab. Her death ignited protests across Iran and across the internet worldwide, and hundreds of protesters were killed." },
      { youtube: "sdb9Bbeg3d0", caption: "“Woman! Life! Freedom!”: women in Iran lead protests (France 24 Observers)" },
  ]},
  { year: 2024, type: "film", title: "<i>The Seed of the Sacred Fig</i>", subtitle: "Directed by Mohammad Rasoulof · 2024", blocks: [
      { p: "The making of <i>The Seed of the Sacred Fig</i> cost Mohammad Rasoulof his country. None of his feature films have been shown in Iran, where he has been imprisoned twice, most recently from June 2022 until a mass amnesty in February 2023 (“Award-Winning Filmmaker Flees”). Prison officials he met during the sentence were an inspiration for the film. It was shot in secret without a permit. In May 2024, days before the film's Cannes premiere, Rasoulof was sentenced to eight years in prison and flogging for “collusion to act against national security,” and his cast and crew were “put through lengthy interrogations” meant to pressure him into withdrawing the film (“Award-Winning Filmmaker Flees”). Rasoulof left Iran on foot and, with a heavy heart, “chose exile.” The film's genre is a family drama and thriller. This film is a direct confrontation and criticism. It was never screened in Iran." },
      { image: "", caption: "", credit: "" },
      { p: "<i>The Seed of the Sacred Fig</i> (<i>TSOTSF</i>) follows Iman, a lawyer for the IRGC who had just been promoted to investigating judge in Tehran's Revolutionary Court. At the same time, the 2022 protests in Iran began. The promotion brought a bigger apartment and a government-issued gun. With the new perks came moral strife, as he was asked to sentence teenagers to death without reading their case files. The influx of political prisoners from the violent protests outside overtook his job and his morality. At home, his daughters Rezvan and Sana watch the protests on their phones while their mother, Najmeh, tries to keep the family's new status intact. When Rezvan's friend Sadaf is shot in the face with buckshot at a protest, the family hides her, and Najmeh removes the pellets herself (<i>TSOTSF</i>, 00:45:00–00:50:00). Iman's gun disappears in the middle of the movie, and the audience is kept uncertain about who took it. As Iman becomes paranoid about his own family, he has them interrogated by a colleague (<i>TSOTSF</i>, 01:43:00–01:48:00). They are taken to his abandoned childhood village and held captive. The household develops into the state Iman served, and the movie ends with his daughter killing her father." },
      { youtube: "TV3Sk2zwqK4", caption: "<i>The Seed of the Sacred Fig</i> trailer" },
      { p: "The women in <i>TSOTSF</i> do not negotiate. Each woman in the family represents a response to the regime. Najmeh, raised under the Islamic Republic, obeys the laws and her husband because doing so has kept her and her family safe. Her loyalty allows Iman control over their home. Her daughters belong to Mahsa Amini's generation, and they do not trust a system they see lying on their phone screens every night. Rasoulof cuts real social media footage of the 2022 protests into the story (<i>TSOTSF</i>, 02:14:00–02:17:24). Once Iman interrogates his own children, Najmeh chooses her daughters over her husband. The patriarch in the film is the state, while the lost gun is its authority. The women in this film do not escape a system but outlast it. They represent a new generation in Iran." },
      { p: "The film is set during the Woman, Life, Freedom protests that followed the death of Mahsa Amini, a 22-year-old Kurdish woman who died in custody on September 16, 2022, after being arrested for improperly wearing her hijab. The protests drew support from all social classes, genders, and age groups in Iran. They also received massive global attention. Fear and caution transformed into resentment and anger; it seemed as though these young protesters had nothing to lose. Rouhi also notes that this generation's access to the internet and social media gave them “an outlet for their opposition” that the state could only partly censor (193), which is why the daughters' phones become the film's main source of information and conflict. Hundreds of protesters were killed and thousands arrested (Rouhi 195), and many of their cases passed through courts like the one where Iman worked." },
  ]},
  { year: 2025, type: "film", title: "<i>It Was Just an Accident</i>", subtitle: "Directed by Jafar Panahi · 2025", blocks: [
      { p: "<i>It Was Just an Accident</i>, released in 2025, is the first film Panahi made after his second imprisonment. Panahi was jailed in 2022 after protesting the arrest of Mohammad Rasoulof. He spent seven months in prison and was released after beginning a hunger strike (Mouriquand; Chang). Panahi received a filmmaking ban in 2010, so all of his work since then has been produced illegally. Unlike his previous movies, <i>It Was Just an Accident</i> is a direct criticism of the government. It was “shot without a permit and features women not wearing the legally mandated hijab” (Hristova). Panahi said the story was shaped by his experiences and the people he met while in prison. The film won the Palme d'Or at Cannes in 2025, the first for an Iranian director since 1997, and Panahi used his acceptance speech to declare that “no one should dare tell us what kind of clothes we should wear” (Hristova). Iran responded in December 2025 by sentencing him in absentia to a year in prison and a two-year travel ban for “propaganda activities” (Mouriquand)." },
      { image: "", caption: "", credit: "" },
      { p: "The film begins when a mechanic named Vahid hears the uneven footsteps and squeaks of a prosthetic leg he recognizes as belonging to “Peg Leg,” the guard who tortured him in prison after he was arrested at a workers' rights protest. Vahid was always blindfolded during his torture, but he is convinced he can identify the sound. He kidnaps the man, nearly buries him alive, and drives around Tehran collecting former political prisoners to determine whether his suspicions are correct. His band includes Goli, Shiva, a wedding photographer, and a bride still in her wedding dress with the groom (Chang). None of them can be certain, and the group argues endlessly over whether to kill him. A running joke is that Vahid has to keep bribing people throughout the story, from security guards to nurses. The captive's pregnant wife goes into labor, and the group delivers her to the hospital. In the end, their suspicions prove correct, and the man they hold is their torturer. The movie ends with their captive walking away free." },
      { youtube: "nF04v-ze2Yc", caption: "<i>It Was Just an Accident</i> official trailer (NEON)" },
      { p: "In <i>It Was Just an Accident</i>, female actors appear in public without the hijab. The bride, confronting her torturer on the day of her wedding, represents state violence encroaching on the private and joyful moments of a woman's life. The women in this story are not present as victims in need of rescue, but as survivors who share equally in the decision of what to do with their captive. In the film, it is implied that the political prisoners are raped so that when they die, they will experience torture in the afterlife for violating their purity." },
      { p: "The unveiled women reflect the change in Iran's streets after the 2022 Woman, Life, Freedom protests. The mandatory hijab was one of the first rules the Islamic Republic forced on women: Khomeini called for it in March 1979, it was required in government offices from 1980, and in 1983 it became law, applied to “all females, including girls in first grade” (Esfandiari). Mahsa Amini's death transformed the hijab into “the symbol of gratuitous state oppression bearing down most directly on Iran's women” (Rouhi). Uncovering became a political act of rebellion and a representation of female freedom." },
  ]},
];

/* =====================================================================
   WORKS CITED — one entry per line, in MLA format.
   Use <i>...</i> for italic titles. Order doesn't matter: entries are
   sorted alphabetically on the page automatically (MLA order).
   ===================================================================== */
const CITATIONS = [
  /* class readings */
  "Rouhi, Mahsa. “Woman, Life, Freedom in Iran.” <i>Survival</i>, vol. 64, no. 6, 2022, pp. 189–96.",

  /* news */
  "“Award-Winning Filmmaker Flees Iran after Flogging, Prison Sentence.” <i>Radio Free Europe/Radio Liberty</i>, 13 May 2024, www.rferl.org/a/iran-filmmaker-rasoulof-flees/32944655.html.",
  "Chang, Justin. “<i>It Was Just an Accident</i> Is a Blast of Pure Anti-Authoritarian Rage.” <i>NPR</i>, 23 Oct. 2025, www.npr.org/2025/10/23/nx-s1-5582378.",
  "“For the Record.” <i>The Christian Science Monitor</i>, 5 Sept. 1980, www.csmonitor.com/1980/0905/090522.html.",
  "Hristova, Mariana. “Exploring Iranian Cinema through Award-Winning Director Jafar Panahi's 2025 Cannes Palme d'Or Triumph <i>It Was Just an Accident</i>.” <i>The New Arab</i>, 20 June 2025, www.newarab.com/features/unpacking-cannes-palme-dor-win-it-was-just-accident.",
  "“Iran Censors Hand <i>Offside</i> a Red Card.” <i>Al Jazeera</i>, 23 May 2006, www.aljazeera.com/news/2006/5/23/iran-censors-hand-offside-a-red-card.",
  "“Iran Opens Stadiums to Women.” <i>Al Jazeera</i>, 24 Apr. 2006, www.aljazeera.com/news/2006/4/24/iran-opens-stadiums-to-women.",
  "“Iran Restricts Film Director over Alleged Political Comments.” <i>Radio Free Europe/Radio Liberty</i>, 26 Sept. 2010, www.rferl.org/a/Iran_Restricts_Film_Director_Over_Alleged_Political_Comments/2168759.html.",
  "“Iran to Keep Stadium Ban on Women.” <i>Al Jazeera</i>, 8 May 2006, www.aljazeera.com/news/2006/5/8/iran-to-keep-stadium-ban-on-women.",
  "Jenkins, Mark. “<i>The Salesman</i>: A Violent Act Tests a Marriage, and One Actor's Humanity.” <i>NPR</i>, 26 Jan. 2017, www.npr.org/2017/01/26/511244098.",
  "Kauffman, Gretel. “Iranian Director Asghar Farhadi to Skip Oscars over Travel Ban.” <i>The Christian Science Monitor</i>, 30 Jan. 2017, www.csmonitor.com/The-Culture/2017/0130/Iranian-director-Asghar-Farhadi-to-skip-Oscars-over-travel-ban.",
  "Maranlou, Sahar. “Hijab Law in Iran over the Decades: The Continuing Battle for Reform.” <i>The Conversation</i>, 7 Oct. 2022, theconversation.com/hijab-law-in-iran-over-the-decades-the-continuing-battle-for-reform-192037.",
  "Mouriquand, David. “Palme d'Or Winning Director Jafar Panahi Sentenced to Prison by Iran Revolutionary Court.” <i>Euronews</i>, 2 Dec. 2025, www.euronews.com/2025/12/02/palme-dor-winning-director-jafar-panahi-sentenced-to-prison-by-iran-revolutionary-court.",
  "Pfeiffer, Sacha. “An Emotional First for Some Iranian Women Allowed to Enter Soccer Stadium.” <i>All Things Considered</i>, NPR, 13 Oct. 2019, www.npr.org/2019/10/13/769946855.",
  "Powers, John. “<i>A Separation</i> of Hearts, Minds and Ideas in Iran.” <i>NPR</i>, 17 Jan. 2012, www.npr.org/2012/01/17/145164129.",

  /* book chapter */
  "Esfandiari, Haleh. “The Women's Movement.” <i>The Iran Primer: Power, Politics, and U.S. Policy</i>, edited by Robin Wright, United States Institute of Peace Press, 2010. <i>Wilson Center</i>, www.wilsoncenter.org/article/the-womens-movement-iran.",

  /* videos and images */
  "“A Separation | Official Trailer HD (2011).” <i>YouTube</i>, uploaded by Sony Pictures Classics, 8 Dec. 2011, www.youtube.com/watch?v=58Onuy5USTc.",
  "Dehkordi, Maryam. “Iranian Women's 15-Year Fight to Enter Stadiums.” <i>IranWire</i>, 14 Oct. 2019, iranwire.com/en/features/66369/.",
  "“It Was Just an Accident – Official Trailer.” <i>YouTube</i>, uploaded by NEON, 14 Aug. 2025, www.youtube.com/watch?v=nF04v-ze2Yc.",
  "“Offside | Trailer | SFF25.” <i>YouTube</i>, uploaded by Sydney Film Festival, 15 Apr. 2025, www.youtube.com/watch?v=QAhagoQbN7g.",
  "“The Salesman – Official US Trailer.” <i>YouTube</i>, uploaded by Prime Movies, 11 Nov. 2016, www.youtube.com/watch?v=r-61yYjKHHc.",
  "“The Seed of the Sacred Fig Trailer #1 (2024).” <i>YouTube</i>, uploaded by Rotten Tomatoes Trailers, 7 Oct. 2024, www.youtube.com/watch?v=TV3Sk2zwqK4.",
  "“‘Woman! Life! Freedom!’: Women in Iran Lead Protests.” <i>YouTube</i>, uploaded by The France 24 Observers, 22 Sept. 2022, www.youtube.com/watch?v=sdb9Bbeg3d0.",
  "Photograph of women soccer fans in Iran. <i>Radio Free Europe/Radio Liberty</i>, gdb.rferl.org/cda90e83-f6f5-4084-9090-1fae0b1d64c4_cx0_cy12_cw0_w1200_r1.jpg.",
  "Photograph of Green Movement supporters, 2009. <i>Iranian Students' News Agency (ISNA)</i>.",
  "Photograph of the burned Rex Cinema, Abadan, 1978. <i>Google Images</i>.",
  "Photograph of Sahar Khodayari. <i>Google Images</i>.",  // TODO original source
  "Photograph of Jafar Panahi and Mohammad Rasoulof at the Locarno Film Festival. <i>Google Images</i>.",

  /* films */
  "<i>Offside</i>. Directed by Jafar Panahi, Sony Pictures Classics, 2006. <i>Kanopy</i>.",
  "<i>A Separation</i>. Directed by Asghar Farhadi, Sony Pictures Classics, 2011.",
  "<i>The Salesman</i>. Directed by Asghar Farhadi, Cohen Media Group, 2016.",
  "<i>The Seed of the Sacred Fig</i>. Directed by Mohammad Rasoulof, Neon, 2024. <i>Kanopy</i>.",
  "<i>It Was Just an Accident</i>. Directed by Jafar Panahi, Neon, 2025.",
];

/* DISCLAIMERS — one paragraph per line (fair use, image credits, etc.) */
const DISCLAIMERS = [
  "This website was designed and coded by Claude, an AI model made by Anthropic.",
  "This is a non-commercial student project for FWIS 139 at Rice University. Film trailers, stills, and photographs are used for the purposes of education, commentary, and criticism under fair use. All rights belong to their respective owners.",
];

/* ABOUT — your information, shown at the very bottom. Leave "" to hide a line. */
const ABOUT = {
  name: "Joelle Weiss",
  major: "Materials Science and NanoEngineering",
  year: "Class of 2030",
  course: "",
  instructor: "",
  school: "Rice University",
  date: "",
  email: "jrw20@rice.edu",
  note: "",      // optional short line (e.g. acknowledgments)
};

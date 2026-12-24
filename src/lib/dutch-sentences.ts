export type CefrLevel = "A1" | "A2" | "B1";

export type DutchSentence = {
  id: string;
  level: CefrLevel;
  dutch: string;
  english: string;
};

export const CEFR_LEVELS: CefrLevel[] = ["A1", "A2", "B1"];

export const dutchSentences: DutchSentence[] = [
  { id: "a1-01", level: "A1", dutch: "Ik heet Anna.", english: "My name is Anna." },
  { id: "a1-02", level: "A1", dutch: "Dit is mijn huis.", english: "This is my house." },
  { id: "a1-03", level: "A1", dutch: "Ik drink water.", english: "I drink water." },
  { id: "a1-04", level: "A1", dutch: "De kat is zwart.", english: "The cat is black." },
  { id: "a1-05", level: "A1", dutch: "Wij wonen in Utrecht.", english: "We live in Utrecht." },
  { id: "a1-06", level: "A1", dutch: "Het boek ligt op tafel.", english: "The book is on the table." },
  { id: "a1-07", level: "A1", dutch: "Zij heeft een fiets.", english: "She has a bicycle." },
  { id: "a1-08", level: "A1", dutch: "Vandaag is het koud.", english: "It is cold today." },
  { id: "a1-09", level: "A1", dutch: "Ik ga naar school.", english: "I go to school." },
  { id: "a1-10", level: "A1", dutch: "Mijn broer is tien jaar.", english: "My brother is ten years old." },
  { id: "a1-11", level: "A1", dutch: "Kun je dit lezen?", english: "Can you read this?" },
  { id: "a1-12", level: "A1", dutch: "De winkel is open.", english: "The shop is open." },
  { id: "a1-13", level: "A1", dutch: "Ik eet een appel.", english: "I eat an apple." },
  { id: "a1-14", level: "A1", dutch: "Waar is het station?", english: "Where is the station?" },
  { id: "a1-15", level: "A1", dutch: "Het café is klein.", english: "The cafe is small." },
  { id: "a1-16", level: "A1", dutch: "Ik woon in Leiden.", english: "I live in Leiden." },
  { id: "a1-17", level: "A1", dutch: "Zij is mijn zus.", english: "She is my sister." },
  { id: "a1-18", level: "A1", dutch: "Wij hebben een hond.", english: "We have a dog." },
  { id: "a1-19", level: "A1", dutch: "De soep is warm.", english: "The soup is warm." },
  { id: "a1-20", level: "A1", dutch: "Ik loop naar het park.", english: "I walk to the park." },
  { id: "a1-21", level: "A1", dutch: "Mijn vader werkt vandaag.", english: "My father is working today." },
  { id: "a1-22", level: "A1", dutch: "Hoeveel kost dit?", english: "How much does this cost?" },
  { id: "a1-23", level: "A1", dutch: "De deur is dicht.", english: "The door is closed." },
  { id: "a1-24", level: "A1", dutch: "Ik zie een vogel.", english: "I see a bird." },
  { id: "a1-25", level: "A1", dutch: "Jij hebt een mooie jas.", english: "You have a nice coat." },
  { id: "a1-26", level: "A1", dutch: "Het is drie uur.", english: "It is three o'clock." },
  { id: "a1-27", level: "A1", dutch: "Wij eten brood met kaas.", english: "We eat bread with cheese." },
  { id: "a1-28", level: "A1", dutch: "Mijn moeder kookt soep.", english: "My mother is cooking soup." },
  { id: "a1-29", level: "A1", dutch: "De bus stopt hier.", english: "The bus stops here." },
  { id: "a1-30", level: "A1", dutch: "Ik begrijp het niet.", english: "I do not understand it." },

  { id: "a2-01", level: "A2", dutch: "Gisteren heb ik brood gekocht.", english: "Yesterday I bought bread." },
  { id: "a2-02", level: "A2", dutch: "Als het regent, blijf ik thuis.", english: "If it rains, I stay at home." },
  { id: "a2-03", level: "A2", dutch: "Zij werkt sinds mei in Amsterdam.", english: "She has worked in Amsterdam since May." },
  { id: "a2-04", level: "A2", dutch: "Wij hebben de trein van acht uur gemist.", english: "We missed the eight o'clock train." },
  { id: "a2-05", level: "A2", dutch: "Kun je het raam dichtdoen, alsjeblieft?", english: "Can you close the window, please?" },
  { id: "a2-06", level: "A2", dutch: "Ik wil graag een kop thee.", english: "I would like a cup of tea." },
  { id: "a2-07", level: "A2", dutch: "Hij fietst elke dag naar zijn werk.", english: "He cycles to work every day." },
  { id: "a2-08", level: "A2", dutch: "De kinderen spelen in de tuin.", english: "The children are playing in the garden." },
  { id: "a2-09", level: "A2", dutch: "Morgen ga ik bij mijn oma eten.", english: "Tomorrow I am going to eat at my grandmother's." },
  { id: "a2-10", level: "A2", dutch: "Heb je de sleutel gezien?", english: "Have you seen the key?" },
  { id: "a2-11", level: "A2", dutch: "Ik leer Nederlands omdat ik hier woon.", english: "I am learning Dutch because I live here." },
  { id: "a2-12", level: "A2", dutch: "De bus komt over tien minuten.", english: "The bus arrives in ten minutes." },
  { id: "a2-13", level: "A2", dutch: "Mag ik hier zitten?", english: "May I sit here?" },
  { id: "a2-14", level: "A2", dutch: "Ik drink één kop koffie.", english: "I drink one cup of coffee." },
  { id: "a2-15", level: "A2", dutch: "Vorige week ben ik naar Rotterdam gegaan.", english: "Last week I went to Rotterdam." },
  { id: "a2-16", level: "A2", dutch: "Toen ik jong was, woonde ik in Zwolle.", english: "When I was young, I lived in Zwolle." },
  { id: "a2-17", level: "A2", dutch: "Ik moet morgen vroeg opstaan.", english: "I have to get up early tomorrow." },
  { id: "a2-18", level: "A2", dutch: "Zij is haar tas in de trein vergeten.", english: "She forgot her bag on the train." },
  { id: "a2-19", level: "A2", dutch: "We gaan zaterdag naar de markt.", english: "We are going to the market on Saturday." },
  { id: "a2-20", level: "A2", dutch: "Hij heeft de hele avond televisie gekeken.", english: "He watched television all evening." },
  { id: "a2-21", level: "A2", dutch: "Kun je me even helpen met deze doos?", english: "Can you help me with this box for a moment?" },
  { id: "a2-22", level: "A2", dutch: "Het restaurant was gisteren gesloten.", english: "The restaurant was closed yesterday." },
  { id: "a2-23", level: "A2", dutch: "Ik neem de fiets, omdat het mooi weer is.", english: "I am taking the bike because the weather is nice." },
  { id: "a2-24", level: "A2", dutch: "Mag ik het menu zien, alstublieft?", english: "May I see the menu, please?" },
  { id: "a2-25", level: "A2", dutch: "Mijn zus woont al twee jaar in Haarlem.", english: "My sister has lived in Haarlem for two years." },
  { id: "a2-26", level: "A2", dutch: "We hebben gisteren in een café gezeten.", english: "We sat in a cafe yesterday." },
  { id: "a2-27", level: "A2", dutch: "Hij belt zijn moeder elke zondag.", english: "He calls his mother every Sunday." },
  { id: "a2-28", level: "A2", dutch: "Ik heb geen tijd om nu te bellen.", english: "I do not have time to call now." },

  { id: "b1-01", level: "B1", dutch: "Hoewel het laat was, bleven we nog even praten.", english: "Although it was late, we stayed to talk a little longer." },
  { id: "b1-02", level: "B1", dutch: "Ik denk dat de vergadering is uitgesteld.", english: "I think the meeting has been postponed." },
  { id: "b1-03", level: "B1", dutch: "Als ik meer tijd had, zou ik vaker oefenen.", english: "If I had more time, I would practice more often." },
  { id: "b1-04", level: "B1", dutch: "Zij vroeg of ik het verslag al had gelezen.", english: "She asked whether I had already read the report." },
  { id: "b1-05", level: "B1", dutch: "Nadat we waren aangekomen, zochten we een café.", english: "After we had arrived, we looked for a cafe." },
  { id: "b1-06", level: "B1", dutch: "Het is belangrijk dat je de afspraak bevestigt.", english: "It is important that you confirm the appointment." },
  { id: "b1-07", level: "B1", dutch: "Ik ben het niet eens met dat voorstel.", english: "I do not agree with that proposal." },
  { id: "b1-08", level: "B1", dutch: "Toen de winkel dichtging, liepen we naar huis.", english: "When the shop closed, we walked home." },
  { id: "b1-09", level: "B1", dutch: "Hij legde uit waarom de trein vertraging had.", english: "He explained why the train was delayed." },
  { id: "b1-10", level: "B1", dutch: "We moeten beslissen welke route we nemen.", english: "We have to decide which route we take." },
  { id: "b1-11", level: "B1", dutch: "Ondanks de regen ging het feest gewoon door.", english: "Despite the rain, the party went ahead as usual." },
  { id: "b1-12", level: "B1", dutch: "Ik vraag me af of dit de juiste keuze is.", english: "I wonder whether this is the right choice." },
  { id: "b1-13", level: "B1", dutch: "Zij beloofde dat ze morgen zou terugbellen.", english: "She promised that she would call back tomorrow." },
  { id: "b1-14", level: "B1", dutch: "Omdat de brug dicht was, namen we de pont.", english: "Because the bridge was closed, we took the ferry." },
  { id: "b1-15", level: "B1", dutch: "Hoewel de film lang was, verveelden we ons niet.", english: "Although the film was long, we did not get bored." },
  { id: "b1-16", level: "B1", dutch: "Ik hoop dat het weer morgen beter wordt.", english: "I hope the weather will be better tomorrow." },
  { id: "b1-17", level: "B1", dutch: "Als het niet zo druk was geweest, hadden we een tafel gekregen.", english: "If it had not been so busy, we would have gotten a table." },
  { id: "b1-18", level: "B1", dutch: "Zij vertelde dat ze de baan had aangenomen.", english: "She said that she had accepted the job." },
  { id: "b1-19", level: "B1", dutch: "Nadat hij de brief had gelezen, belde hij meteen.", english: "After he had read the letter, he called immediately." },
  { id: "b1-20", level: "B1", dutch: "Het hangt ervan af of we op tijd kunnen vertrekken.", english: "It depends on whether we can leave on time." },
  { id: "b1-21", level: "B1", dutch: "Ik ben van plan om volgende maand te verhuizen.", english: "I plan to move next month." },
  { id: "b1-22", level: "B1", dutch: "Toen ik thuiskwam, zag ik dat het raam openstond.", english: "When I came home, I saw that the window was open." },
  { id: "b1-23", level: "B1", dutch: "Hij vroeg me of ik later nog beschikbaar was.", english: "He asked me whether I was still available later." },
  { id: "b1-24", level: "B1", dutch: "We moeten rekening houden met het weer.", english: "We have to take the weather into account." },
  { id: "b1-25", level: "B1", dutch: "Ondanks het slechte weer gingen ze toch wandelen.", english: "Despite the bad weather, they still went for a walk." },
  { id: "b1-26", level: "B1", dutch: "Ik weet niet zeker of dit antwoord klopt.", english: "I am not sure whether this answer is correct." },
  { id: "b1-27", level: "B1", dutch: "Zij stelde voor om de vergadering te verzetten.", english: "She suggested postponing the meeting." },
  { id: "b1-28", level: "B1", dutch: "Omdat de weg was afgesloten, moesten we omrijden.", english: "Because the road was closed, we had to take a detour." },
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickSentences(
  level: CefrLevel,
  count: number,
  excludeIds: string[] = [],
  sentences: DutchSentence[] = dutchSentences
): DutchSentence[] {
  const pool = sentences.filter((sentence) => sentence.level === level);
  const unused = pool.filter((sentence) => !excludeIds.includes(sentence.id));
  const source = unused.length >= count ? unused : pool;
  return shuffle(source).slice(0, Math.min(count, source.length));
}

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
  { id: "a2-12", level: "A2", dutch: "De bus komt over tien minuten.", english: "The bus comes in ten minutes." },
  { id: "a2-13", level: "A2", dutch: "Mag ik hier zitten?", english: "May I sit here?" },
  { id: "a2-14", level: "A2", dutch: "Ik drink één kop koffie.", english: "I drink one cup of coffee." },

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

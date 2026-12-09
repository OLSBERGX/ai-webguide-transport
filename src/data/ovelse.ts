const listName = [
  { id: 1, navn: "Start Her" },
  { id: 2, navn: "Booking" },
] as const;

const listNameTwo = [
  { id: 2, navn: "Start Her" },
  { id: 2, navn: "Booking" },
];

export type ListeNavn = (typeof listName)[number]["navn"];
export type ListeNavnTo = (typeof listNameTwo)[number]["id" | "navn"];

const testNavn: ListeNavn = "Booking";
const anotherTest: ListeNavnTo = 2;

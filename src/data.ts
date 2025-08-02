export type Contact = string;

// export const contacts = ["Mayte", "Jose"];
export const contacts = [];

export type User = {
  username: string;
  name: string;
  position: string;
}

export const data: User[] = [
  { username: "mica-123", name: "Rosmery", position: "Frontend Developer" },
  { username: "si-simon",name: "Simon", position: "Backend Developer" },
  { username: "miguelito",name: "Miguel", position: "Fullstack Developer" },
];

export type Student = User & {
  score: number;
}

export const studentsData: Student[] = [
  {username: "brayam", name: "Brayam", position: "Frontend Developer", score: 18},
  {username: "cayo", name: "Cayo", position: "Backend Developer", score: 12},
  {username: "jose", name: "Jose", position: "FullStack Developer", score: 10},
]
// Problem 4
import { Student, Athlete } from "../types";

// Function that converts all students into athletes with a default sport
export function allAthletes(students: (Student | Athlete)[], defaultSport: string): Athlete[] {
    return students.map((student) =>
        "sport" in student ? student : { ...student, sport: defaultSport }
    );
}

export default allAthletes;

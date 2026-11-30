// Problem 3
import { Professor, Class, Student } from "../types";

// Function that returns the names of all students a professor teaches in increasing order by age
export function studentsTaughtByProf(professor: Professor): string[] {
    const students: Student[] = professor.classes.flatMap((c: Class) => c.students);
    return students
        .sort((a, b) => a.age - b.age)
        .map((student) => student.name);
}

export default studentsTaughtByProf;

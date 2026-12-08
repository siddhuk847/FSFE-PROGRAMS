interface Student {
    id: number;
    name: string;
    age: number;
    course: string;
};
let student1: Student = {
    id: 101,
    name: "Rahul",
    age: 21,
    course: "B.Tech"
};
console.log(student1.id);
console.log(student1.name);
console.log(student1.age);
console.log(student1.course);
const student = { 
  name: "Даниэль", 
  age: 15, 
  skills: ["js", "css"] 
};
const { name, age } = student;
const [skill1, skill2] = student.skills;

function printStudent({ name, age }) {
  console.log(`ученик ${name}, возраст ${age}`);
}
printStudent(student); 


const arrayFirst = [4, 5, 6];
const arraySecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];

const finalArray = [
  ...arraySecond, 
  ...arrayFourth, 
  ...arrayFirst, 
  ...arrayFiveth, 
  ...arrayThird   
];

console.log(finalArray); 
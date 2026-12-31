//English: findIndex() returns the index of the first element that satisfies a given condition.
// Hindi: Ye condition match karne wale first element ka index return karta hai.

//Question: Find the index of the first employee whose salary is greater than 50,000.
const employees = [
  { name: "Amit", salary: 30000 },
  { name: "Riya", salary: 45000 },
  { name: "Sam", salary: 60000 },
  { name: "Neha", salary: 70000 }
];
const result = employees.findIndex((employee)=> employee.salary > 50000) 
console.log(result)

// Find the index of the first employee whose name is "Neha".
const employeesm = [
  { name: "Amit", salary: 30000 },
  { name: "Riya", salary: 45000 },
  { name: "Sam", salary: 60000 },
  { name: "Neha", salary: 70000 }
];
const results = employees.findIndex((employeem)=> employeem.name === "Neha") 
console.log(results)

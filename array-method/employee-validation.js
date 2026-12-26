// Project name: Employee Validation using Array Methods

// 1. find() – First employee find kare jiski age 18 ya usse zyada hai.
//2. some() – Check kare ki koi inactive employee hai ya nahi.
//3. every() – Check kare ki sabhi employees ki age 18 ya usse zyada hai ya nahi.
 const employees = [
    { name: "Amit", age: 25, active: true },
    { name: "Neha", age: 17, active: true },
    { name: "Rahul", age: 30, active: false },
    { name: "Priya", age: 28, active: true }
];
function findEmployeeValidation(employees){
    // 1. Find first employee aged 18 or above
    const firstEligible = employees.find(
        (employee) => employee.age >= 18
    );

    // 2. Check whether any employee is inactive
    const hasInactive = employees.some(
        (employee) => employee.active === false
    );

    // 3. Check whether all employees are aged 18 or above
    const allEligible = employees.every(
        (employee) => employee.age >= 18
    );

    return {
        firstEligible,
        hasInactive,
        allEligible
    };
}
console.log(findEmployeeValidation(employees))
console.log(findEmployeeValidation([]));
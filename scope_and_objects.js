// TODO: Create a global variable called globalCount 
let globalCount = 0;
// TODO: Create a function that demonstrates local scope 
function demonstrateLocalScope() {
    let localCount = 10;
    console.log("Local Count:", localCount);
}
// TODO: Create a function that tries to modify both variables
function modifyCounts() {
    // Modifying localCount will cause an error since it's not in this scope
    //localCount += 5; // This line would throw an error if uncommented
    globalCount += 5; // This will work since globalCount is in the global scope
    console.log("Global Count after modification:", globalCount);
} 
// TODO: Create a Student constructor function 
function Student(name, age, grade) {
    this.name = name;
    this.age = age;
    this.grade = grade;
}
// TODO: Create several student instances 
const student1 = new Student("Alice", 20, "A");
const student2 = new Student("Bob", 22, "B");
const student3 = new Student("Charlie", 19, "C");
// TODO: Create an object literal with nested properties
const course = {
    title: "Introduction to Programming",
    duration: "3 months",
    instructor: {
        name: "Dr. Smith",
        experience: "10 years"
    }
};
// Demonstration calls
demonstrateLocalScope();
modifyCounts();
// Log student instances
console.log(student1);
console.log(student2);
console.log(student3);
// Log course object
console.log(course); 
"use strict";
let id = [1, 2, 3];
let empname = ["mansvi", "dhyani", "hitixa"];
let salary = [40000, 30000, 20000];
function display() {
    for (let i = 0; i < empname.length; i++) {
        console.log(empname[i], salary[i]);
    }
}
function add() {
    id.push(4);
    empname.push("vaibhavi");
    salary.push(300000);
    console.log("Add Employee:" + add);
}
function remove() {
    empname.splice(1, 1);
    salary.splice(1, 1);
}
function bonus() {
    salary.map(s => console.log("Bonus:" + s * 10 / 100));
}
function search() {
    console.log("Serach:" + empname.filter(n => n == "vaibhavi"));
}
function findSalary() {
    console.log("Find salary:" + salary.some(s => s >= 20000));
}
add();
display();
bonus();
search();
findSalary();
remove();
display();

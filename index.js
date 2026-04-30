// console.log("Hello, World!");

// const people = require('./people');



// console.log (people.people)
// console.log(people.test());



//using lodash depandency
const _=require('lodash');
const people_2 = require('./test/people_2');


console.log (_.last(people_2.peoples));
console.log(people_2.tests());
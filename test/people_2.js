var peoples = ["Soumya", "Emon", "Sourav", "Sourav", "Sourav", "Sourav", "Sourav", "Sourav", "Sourav", "Sourav"];

function tests() {
    console.log("This is a test function");
}


// console.log(peoples);
// console.log(test);


//single export
// module.exports= people;


//multiple export
module.exports = {
    peoples,
    tests
};
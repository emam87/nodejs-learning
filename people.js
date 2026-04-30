var people=["Soumya", "Emon", "Sourav", "Sourav", "Sourav", "Sourav", "Sourav", "Sourav", "Sourav", "Sourav"];
 
function test (){
    console.log("This is a test function");
}


console.log(people);
console.log(test);

// module.exports= people;

module.exports= {
    people: people,
    test: test
};
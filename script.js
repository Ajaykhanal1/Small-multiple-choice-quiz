let questions = [
    {
        question: "What is the capital of Nepal?",
        options: ["1. Kathmandu", "2. Pokhara", "3. Lalitpur"],
        answer: 1 // correct option number
    },
    {
        question: "What is 5 + 7?",
        options: ["1. 10", "2. 12", "3. 15"],
        answer: 2
    },
    {
        question: "Which language is used for web development?",
        options: ["1. JavaScript", "2. C++", "3. Python"],
        answer: 1
    }
];


let score = 0;
for(let i=0;i<questions.length;i++){
    let userAnswer= parseInt(prompt(questions[i].question+"\n"+questions[i].options.join("\n")
));
    if(userAnswer===questions[i].answer){
        score++;
    }
    else{
        alert("worong answer");
    }
}
alert(`You scored ${score} out of ${questions.length}`)
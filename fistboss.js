const RightAnswerOptionFirst = ["I can't. I have an important meeting soon.", "I don't have the necessary permission to sign.","I really didn't want to say this, but I need to leave because I've shat myself."];
const RightAnswerOptionSecound = ["I need to go. One of my relatives is in the hospital.", "Garry. Listen to me. I left my stove on. It's very important that I get home and turn it off.","I've already done that. You're a bit slow, intern." ];

const WrongAnswerOptionFirst = ["I don't have a pen on me.", "I really need to use the bathroom!", "I don't want to.", "Leave me alone, Garry.", "The boss wanted to talk to you about something.", "I am allergic to paperwork."];
const WrongAnswerOptionSecound = ["I'll give you 10€ if you just leave me alone.", "I really need to take a break right now.", "Sure, but I just need about five minutes and then I'll be ready. You can wait at my desk.", "Aren't you supposed to work for, like, finances today?", "Just let Larry do it. He is here all the time, so he wouldn't mind.", "PLEASE GARRY. JUST LET ME LEAVE!"];

let CorrectOption; 
let WrongOptionOne;
let WrongOptionTwo;



function OptionPicker() {
     CorrectOption = Math.floor(Math.random() * 3);
     WrongOptionOne = Math.floor(Math.random() * 6);
     WrongOptionTwo = Math.floor(Math.random() * 6);
     if (WrongOptionOne == WrongOptionTwo) {
        WrongOptionTwo = Math.floor(Math.random() * 6);
     };
}

function AnswerSpreader1() {
    if (CorrectOption == 1) {
        document.getElementById("Answer1").innerHTML = WrongAnswerOptionFirst[WrongOptionOne];
        document.getElementById("Answer2").innerHTML = WrongAnswerOptionFirst[WrongOptionTwo];
        document.getElementById("Answer3").innerHTML = RightAnswerOptionFirst[CorrectOption];
    }
    else if (CorrectOption == 0) {
        document.getElementById("Answer1").innerHTML = RightAnswerOptionFirst[CorrectOption];
        document.getElementById("Answer2").innerHTML = WrongAnswerOptionFirst[WrongOptionOne];
        document.getElementById("Answer3").innerHTML = WrongAnswerOptionFirst[WrongOptionTwo];
    }
    else {
        document.getElementById("Answer1").innerHTML = WrongAnswerOptionFirst[WrongOptionTwo];
        document.getElementById("Answer2").innerHTML = RightAnswerOptionFirst[CorrectOption];
        document.getElementById("Answer3").innerHTML = WrongAnswerOptionFirst[WrongOptionOne];
    };
}

function AnswerSpreader2() {
    if (CorrectOption == 1) {
        document.getElementById("Answer1").innerHTML = WrongAnswerOptionSecound[WrongOptionOne];
        document.getElementById("Answer2").innerHTML = WrongAnswerOptionSecound[WrongOptionTwo];
        document.getElementById("Answer3").innerHTML = RightAnswerOptionSecound[CorrectOption];
    }
    else if (CorrectOption == 0) {
        document.getElementById("Answer1").innerHTML = RightAnswerOptionSecound[CorrectOption];
        document.getElementById("Answer2").innerHTML = WrongAnswerOptionSecound[WrongOptionOne];
        document.getElementById("Answer3").innerHTML = WrongAnswerOptionSecound[WrongOptionTwo];
    }
    else {
        document.getElementById("Answer1").innerHTML = WrongAnswerOptionSecound[WrongOptionTwo];
        document.getElementById("Answer2").innerHTML = RightAnswerOptionSecound[CorrectOption];
        document.getElementById("Answer3").innerHTML = WrongAnswerOptionSecound[WrongOptionOne];
    };
}

function AnswerChecker() {
    if (CorrectOption == 1) {
        Answer3.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "Oh.. well uhm that is a valid excuse, I suppose.";
            setTimeout(() => {
                document.getElementById("GarryText").innerHTML = "But you really need to sign these documents, and you need two valid excuses to not sign them right now.";
            }, 5000);
            setTimeout(() => {
                RoundTwo();
            }, 5000);        
        })
        Answer1.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "That's not an excuse. You have to sign these documents now, Barry!";
        })
        Answer2.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "That's not an excuse. You have to sign these documents now, Barry!";
        })
    }
    else if (CorrectOption == 0) {
        Answer1.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "Oh.. well uhm that is a valid excuse, I suppose.";
            setTimeout(() => {
                document.getElementById("GarryText").innerHTML = "But you really need to sign these documents, and you need two valid excuses to not sign them right now.";
            }, 5000);
            setTimeout(() => {
                RoundTwo();
            }, 5000);
        });
        Answer2.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "That's not an excuse. You have to sign these documents now, Barry!";
        })
        Answer3.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "That's not an excuse. You have to sign these documents now, Barry!";
        })
    }
    else {
        Answer2.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "Oh.. well uhm that is a valid excuse, I suppose.";
            setTimeout(() => {
                document.getElementById("GarryText").innerHTML = "But you really need to sign these documents, and you need two valid excuses to not sign them right now.";
            }, 5000);
            setTimeout(() => {
                RoundTwo();
            }, 5000);        
        })
        Answer1.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "That's not an excuse. You have to sign these documents now, Barry!";
        })
        Answer3.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "That's not an excuse. You have to sign these documents now, Barry!";
        })
    }
    
};

function AnswerChecker2() {
    if (CorrectOption == 1) {
        Answer3.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "I have nightmares about that... I-I need to call mum.";
            setTimeout(() => {
                document.getElementById("ending").classList.remove("endscreenhid");
                document.getElementById("ending").classList.add("endscreen");
            }, 5000);  
        })
        Answer1.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "We don't have time for this. You need to sign these documents immediately.";
        })
        Answer2.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "We don't have time for this. You need to sign these documents immediately.";
        })
    }
    else if (CorrectOption == 0) {
        Answer1.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "Yea, that would be pretty important. Okay I will just ask someone else then.";
            setTimeout(() => {
                document.getElementById("ending").classList.remove("endscreenhid");
                document.getElementById("ending").classList.add("endscreen");
            }, 5000);  
        })
        Answer2.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "We don't have time for this. You need to sign these documents immediately.";
        })
        Answer3.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "We don't have time for this. You need to sign these documents immediately.";
        })
    }
    else {
        Answer2.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "Wait. Really? Well uhm thanks. I will head back then.";
            setTimeout(() => {
                document.getElementById("ending").classList.remove("endscreenhid");
                document.getElementById("ending").classList.add("endscreen");
            }, 5000);  
        })
        Answer1.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "We don't have time for this. You need to sign these documents immediately.";
        })
        Answer3.addEventListener("click", () => {
            document.getElementById("GarryText").innerHTML = "We don't have time for this. You need to sign these documents immediately.";
        })
    }
    
};

OptionPicker();
AnswerSpreader1();
AnswerChecker();

function RoundTwo() {
    CorrectOption = undefined; 
    WrongOptionOne = undefined;
    WrongOptionTwo = undefined;
    OptionPicker();
    AnswerSpreader2();
    AnswerChecker2();
}

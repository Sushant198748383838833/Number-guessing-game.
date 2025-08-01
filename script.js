let answer = document.querySelector("#answer");
let btn = document.querySelector("button");
let hint = document.querySelector("#hint")


const genRandomNumber = () => {
    let rand = Math.floor(Math.random() * 101);
    console.log(rand);
    return rand;
}


const checkValue = (userValue, compNum) => {
    let difference = userValue - compNum;

    if (userValue == "") {
        hint.innerText = `Please enter a number to guess !.`;

    }
    else if (userValue == compNum) {
        // console.log("Congratulations ! You guess it Right.");
        //alert("Congratulations ! You guess it Right."); 
        hint.innerText = `Congratulations ! You guess it Right.`;
        hint.style.backgroundColor = "green";


    }
    else if (userValue < compNum) {
        if (difference >= "-10" && difference <= "-1") {
            hint.innerText = `HINT : Little low.`
            hint.style.backgroundColor = "red";
        }
        else {
        console.log("Too low !");
        hint.innerText = `HINT : Too low.`
        hint.style.backgroundColor = "red";
        }

    }
    else if (userValue > compNum) {
        if (difference <= "10" && difference >= "1") {
        hint.innerText = `HINT : Little high.`
        hint.style.backgroundColor = "red";
        }
        else {
        console.log("Too high !");
        hint.innerText = `HINT : Too high.`
        hint.style.backgroundColor = "red";
        }
    }
}


const compNum = genRandomNumber();

btn.addEventListener("click", () => {
    const userValue = answer.value;
    console.log(answer.value);
    answer.value = "";
    answer.placeholder = "Try Again.";
    hint.setAttribute("class","visible")

    checkValue(userValue, compNum);
})




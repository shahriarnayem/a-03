// Problem 5 start

function analyzeText(text){
    if(typeof text !== "string" || text.length === 0){
        return "Invalid";
    }
    const words = text.split(" ");
    let longestWord = "";

    for(const word of words){

        if(word.length > longestWord.length){
            longestWord = word;
        }
    }
    
    const totalCharsNoSpaces = text.split(" ").join("").length;
    return{
        longwords: longestWord,
        token: totalCharsNoSpaces
    };
}

// Problem 5 end
// Problem 3 start

function finalScore(omr){
    if(typeof omr !== "object" || omr === null){
        return "Invalid";
    }

    const { right, wrong, skip } = omr;

    if(typeof right !== "number" || typeof wrong !== "number" || typeof skip !== "number"){
        return "Invalid";
    }

    if(right + wrong + skip !== 100){
        return "Invalid";
    }

    let result = (right * 1) + (wrong * -0.5) + (skip * 0);
    return Math.round(result);
}

// Problem 3 end
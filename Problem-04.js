// Problem 4 start

function gonoVote(array) {
    if(!Array.isArray(array)){
        return "Invalid";
    }

    let ha = 0;
    let na = 0;

    for(let arr of array){
        if (arr === "ha") {
            ha++;
            
            
        }
        else if(arr === "na"){
            na++;
        }
    }
    if(ha > na){
        return true;
    }
    else if(ha === na){  
        return "equal";
    }
    return false;
}

// Problem 4 end




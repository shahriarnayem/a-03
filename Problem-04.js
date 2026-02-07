function gonoVote(array) {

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
    if (ha > na) {
        console.log(true);
        
        return true;
    }
    else if (ha === na) {
        console.log('equal');
        
        return false;
    }
    return false;
}

let vote = gonoVote(["ha", "na", "ha", "na", "ha" , "na", "ha", "na", "ha"]);





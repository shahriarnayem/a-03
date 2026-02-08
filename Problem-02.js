// Problem 2 start

function validOtp(otp) {
    if(typeof otp !== "string"){
        return "Invalid";
    }

    if(otp.length === 8 && otp.startsWith("ph-")){
        return true;
    }
    return false;

}

// Problem 2 end

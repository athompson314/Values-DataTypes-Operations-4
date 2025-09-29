//Write a program to prompt the user for a password. The password should meet all
//these requirements:
//The password must be at least 8 characters long.
//The password must contain at least one uppercase letter.
//The password must contain at least one number.
//If the password does not meet all the requirements, the program should
//keep asking the user for a new password until they provide a valid one.

//Your application should:
//Loop through the password to ensure that it meets the password
//requirements, using the appropriate iteration statement(s) to do so. Make
//sure you consider how iteration aﬀects top-to-bottom execution of your code
//and when a while or do-while loop would be more appropriate.

//Use readlineSync.question() to prompt a user for input.
const readline = require('readline-sync');

do{
    //Prompt a user to enter a password.
    password = readline.question("Please enter your password. \nPassword must be 8 characters long, contain at least one number, and at least one uppercase letter.");
    
    //check if password has spaces
    const hasSpaces = password.includes(" ");
    if (hasSpaces){
        noSpaces = false;
    }
    else{
        noSpaces = true;
    }

    //check if password is at least 8 characters long
        if (password.length >= 8){
            eightChars = true;
            i = password.length;
        }else{ 
            eightChars = false;
        }

        //Loop through the password to ensure that it meets the password to check for at least uppercase 
        for(let i=0; i<password.length; i++){
            //check if character is uppercase
            const char = password[i];
            if (char!==" " && isNaN(char) && char == char.toUpperCase()){
                uppercaseReq = true;
                i = password.length;
            }else{ 
                uppercaseReq = false;
            }
        }
        //Loop through the password to ensure that it meets the password to check for at least one number
        for(let i=0; i<password.length; i++){
            char = password[i];
            if (!isNaN(char) && char!==" "){
                numberReq = true;
                i = password.length;
            }
            else{
                numberReq = false;
            }
        }
    
    if (uppercaseReq && numberReq && eightChars && noSpaces){   
        passwordSuccess=true;
        //If the password meets the requirements, a statement to let the user know they have been successful
        console.log("The password entered has been updated successfully.");
    }else{
            passwordSuccess = false;
            //If the password does NOT meet the requirements, a statement to let the user know their password does not meet the requirements
            console.log("The password does not meet the requirements. Please try again.");
    }
}while(!passwordSuccess);

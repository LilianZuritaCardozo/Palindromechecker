    //Instructions - insert the word or phase in the variable wordToEvaluate and run the code to check if it is a palindrome or not. The code will ignore spaces and case sensitivity.

    class Palindrome {
        #word;

        constructor(word) {
            this.#word = word;

             if (typeof this.#word !== "string") {
                throw new Error ("The word must be a string");
            }

            if (this.#word === "") {
                throw new Error ("The word cannot be empty")
            }
        }

        #wordLowerCase() {
           const lowerCased = this.#word.toLowerCase().replaceAll(" ", "");
           return lowerCased;
        }

        #wordLowerCaseAndReverted() {
            const reversed = this.#word.toLowerCase().replaceAll(" ", "").split("").reverse().join("");
            return reversed;
        }

        isPalindrome() {
            const wordLowerCase = this.#wordLowerCase();
            const wordLowerCaseAndReverted = this.#wordLowerCaseAndReverted();
            if (wordLowerCase === wordLowerCaseAndReverted) {
                return true;
            }
            else {                
                return false;
            }
    }
}

const wordToEvaluate = "taco cat";

    try { const palindromeResult = new Palindrome(wordToEvaluate);
            if (palindromeResult.isPalindrome()=== true) {
        console.log("The word/phrase '" + wordToEvaluate+ "' is a palindrome.");

    }

    else {
        console.log("The word/phase '" + wordToEvaluate + "' is not a palindrome.");
    }
        
    }
     catch (error) {
        console.log("Caught an error: ", error.message);
     }




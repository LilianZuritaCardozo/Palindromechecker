    //Instructions - insert the word or phase in the variable wordToEvaluate and run the code to check if it is a palindrome or not. The code will ignore spaces and case sensitivity.

    class Palindrome {
        #word;

        constructor(word) {
            this.#word = word;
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




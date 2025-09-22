const letters = document.querySelectorAll('.scoreboard-letter');
const loadingDiv = document.querySelector('.info-bar');
const ANSWER_LENGTH = 5;
let isWinning = false;

async function intit() {
    let currentGuess = '';
    let currentRow = 0;

    const response = await fetch('https://words.dev-apis.com/word-of-the-day?random=1');
    const responseObj = await response.json();
    const word = responseObj.word.toUpperCase(); 
    const wordParts = word.split('');
    setLoading(false);
    console.log(word);

    


    function addLetter(letter) {
        if (currentGuess.length < ANSWER_LENGTH) {
            //add letter to the end
            currentGuess += letter;
        }
        else{
            //replace the last letter
            currentGuess = currentGuess.substring(0, currentGuess.length - 1) + letter;
        }
        //update the page
        letters[ANSWER_LENGTH *currentRow + currentGuess.length - 1].innerText = letter;

        
    
    }
    function deleteLetter() {
        //remove the last letter from current guess
        currentGuess = currentGuess.substring(0, currentGuess.length - 1);
        letters[ANSWER_LENGTH *currentRow + currentGuess.length].innerText = '';
        
    }


    async function commit() {
        if (currentGuess.length !== ANSWER_LENGTH) {
            //do nothing
            return;
        }
        // TODO validate the word
        setLoading(true);
        const response = await fetch('https://words.dev-apis.com/validate-word?random=1', {
            method: 'POST',
            body: JSON.stringify({ word: currentGuess }),
        });
        const responseObj = await response.json();
        const validWord = responseObj.validWord;
        setLoading(false);

        if (!validWord) {
            for (let i = 0; i < ANSWER_LENGTH; i++) {
                letters[currentRow * ANSWER_LENGTH + i].classList.remove('invalid');

                setTimeout(function() {
                    letters[currentRow * ANSWER_LENGTH + i].classList.add('invalid');
                }, 10);
            }
            return;
        }


          
        


        // TODO do all the marking as "correct" "close" "wrong"
        const guessParts = currentGuess.split('');
        for (let i = 0; i < ANSWER_LENGTH; i++) {
            //mark as correct
            if (guessParts[i] === wordParts[i]) {
                letters[currentRow * ANSWER_LENGTH + i].classList.add('correct');
        
            }
            else if (wordParts.includes(guessParts[i])) {
                letters[currentRow * ANSWER_LENGTH + i].classList.add('close');
            }
            else {
                letters[currentRow * ANSWER_LENGTH + i].classList.add('wrong');
            }
        }        

        // TODO did we win or lose?
        if(word===currentGuess){
            document.querySelector('.brand').classList.add('winner');
            isWinning = true;
            alert('You Win!');
            return;

        }
        if(currentRow === 5 && word!==currentGuess){
            alert(`Sorry the word was ${word}`);    
        }
        //word!==currentGuess


        currentRow++;
        currentGuess = '';
    }    

    document.addEventListener('keydown', function handleKeyPress(event) {
        if(isWinning) {
            //do nothing
            
        }
        else {
            const action = event.key;
        if (action === 'Enter') {
            commit();
        }
        else if (action === 'Backspace') {
            deleteLetter();
        }
        else if (/^[a-zA-Z]$/.test(action)) {
            addLetter(action.toUpperCase());
        } else {
            //do nothing
        }
        }

});
}

function setLoading(isLoading) {
    loadingDiv.classList.toggle('show', isLoading);

}

intit();
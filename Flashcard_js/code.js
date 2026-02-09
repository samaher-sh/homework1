
// Card Class
class Card {
    constructor(question, answer) {
        this.question = question;
        this.answer = answer;
        this.incorrectLastRound = false;
    }

    wasIncorrectInLastRound() {
        return this.incorrectLastRound;
    }

    setIncorrectLastRound(value) {
        this.incorrectLastRound = value;
    }
}


// CardOrganizer

class CardOrganizer {
    organize(cards) {
        throw new Error("organize() must be implemented");
    }
}


// RecentMistakesFirstSorter 
class RecentMistakesFirstSorter extends CardOrganizer {

    // Stable ordering algorithm
    organize(cards) {
        const mistakes = [];
        const correct = [];

        for (const card of cards) {
            if (card.wasIncorrectInLastRound()) {
                mistakes.push(card);
            } else {
                correct.push(card);
            }
        }


        return mistakes.concat(correct);
    }
}


function main() {
    const cards = [
        new Card("A"),
        new Card("B"),
        new Card("C"),
        new Card("D")
    ];


    cards[1].setIncorrectLastRound(true);
    cards[3].setIncorrectLastRound(true);

    const sorter = new RecentMistakesFirstSorter();
    const sortedCards = sorter.organize(cards);

    console.log("=== Cards Order After Sorting ===");
    for (const c of sortedCards) {
        console.log(c.question);
    }
}


main();

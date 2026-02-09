public class Card {

    private String question;
    private boolean incorrectLastRound;

    public Card(String question, boolean incorrectLastRound) {
        this.question = question;
        this.incorrectLastRound = incorrectLastRound;
    }

    public boolean wasIncorrectInLastRound() {
        return incorrectLastRound;
    }

    public String getQuestion() {
        return question;
    }
}

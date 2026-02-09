import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {

        List<Card> cards = new ArrayList<>();
        cards.add(new Card("A", false));
        cards.add(new Card("B", true));
        cards.add(new Card("C", false));
        cards.add(new Card("D", true));

        CardOrganizer sorter = new RecentMistakesFirstSorter();
        List<Card> sorted = sorter.organize(cards);

        for (Card c : sorted) {
            System.out.println(c.getQuestion());
        }
    }
}

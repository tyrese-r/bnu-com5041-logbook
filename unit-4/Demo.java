import java.util.Arrays;

public class Demo {
    public static int sumInt(int... numbers) {
        return Arrays.stream(numbers)
            .reduce(0, Integer::sum);
    }

    public static int multiplyInt(int... numbers) {
        return Arrays.stream(numbers)
            .reduce(1, (a, b) -> a * b);
    }

    public static void main(String[] args) {
        System.err.println(sumInt(1, 2, 3, 4, 5));
        System.err.println(multiplyInt(1, 2, 3));
    }
    
}

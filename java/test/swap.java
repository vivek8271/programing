import java.util.*;

class swap {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int testCases = sc.nextInt();
  
        while (testCases != 0) {
            int n = sc.nextInt();
            int[] arr = new int[n];
          
            for (int i=0; i<n; i++) {
                arr[i] = sc.nextInt();
            }

            
            int evenMiss = 0, oddMiss = 0;

            for (int i=0; i<n; i++) {
                if (arr[i]%2 != i%2) {
                    if (i%2 == 0) evenMiss++;
                    else oddMiss++;
                }
            }

            if (evenMiss != oddMiss) {
                System.out.println(-1);
            } else {
                System.out.println(evenMiss);
            }
            testCases--;
        }
    
        sc.close();
    }
}

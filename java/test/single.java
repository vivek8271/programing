import java.util.*;

class single{
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);

        int testCases = sc.nextInt();
        
        while(testCases!=0){
            int n = sc.nextInt();

            int[] arr = new int[n];
      
            int min = Integer.MAX_VALUE;
            int max = Integer.MIN_VALUE;
            
            for (int i=0; i<n; i++) {
                arr[i] = sc.nextInt();
                min = Math.min(min, arr[i]);
                max = Math.max(max, arr[i]);
            }
            
            if (max - min <= 1) {
                System.out.println("YES");
            } else {
                System.out.println("NO");
            }
           
            testCases--;
        }
    }
}
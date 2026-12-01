class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let b = s.replace(/[^a-z0-9]/gi, "").toLowerCase();
       let left = 0;
       let right = b.length - 1;

       while(left < right){
        if(b[left] !== b[right]){
            return false 

        }
        left++
        right--

       }
       return true

    

    }
  
}

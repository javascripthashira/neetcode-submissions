class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
       let x = ""
       let b = s.replace(/[^a-z0-9]/gi, "").toLowerCase();
    
        for(let i = b.length-1;i>=0;i--){
            x = x + b[i]
        }
       
     
        if(b === x){
            return true
        }else{
            return false
        }
    }
  
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let left = 1;
        let best = 0;
        let count = 1
        const set = new Set()
        nums.sort((a,b)=>a-b)
        for(let right = 0;right<nums.length;right++){
           if(!set.has(nums[right])){
            set.add(nums[right])
           }
        }

        const arr = Array.from(set)
        for(let right = 0;right<arr.length;right++){
          if(arr[right] === arr[right - 1] + 1){
            left++
            count++
          }else{
            count = 1
          }
          best = Math.max(best,count)

        }
        return best
    }
}

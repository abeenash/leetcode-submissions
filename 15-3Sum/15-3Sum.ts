// Last updated: 12/19/2026, 12:37:41 PM
1function threeSum(nums: number[]): number[][] {
2    const res: number[][] = []
3    nums.sort((a,b)=>a-b)
4    for(const [idx, a] of nums.entries()){
5        if(idx > 0 && a === nums[idx-1]){
6            continue
7        }
8        let l = idx+1, r= nums.length - 1
9        while(l < r){
10            const threeSum = a + nums[l] + nums[r]
11            if(threeSum > 0){
12                r--
13            }else if(threeSum < 0){
14                l++
15            }else{
16                res.push([a, nums[l], nums[r]])
17                l++
18                while(nums[l]===nums[l-1] && l < r){
19                    l++
20                }
21            }
22        }
23    }
24    return res
25};
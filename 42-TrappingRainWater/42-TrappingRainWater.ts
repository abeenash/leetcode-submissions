// Last updated: 12/19/2026, 12:45:24 PM
1function trap(height: number[]): number {
2    if(!height || height.length < 3 ) return 0
3    let l = 0, r = height.length - 1, maxLeft = height[l], maxRight = height[r], res = 0
4    while(l<r){
5        if(maxLeft < maxRight){
6            l++
7            maxLeft = Math.max(maxLeft, height[l])
8            res += maxLeft - height[l]
9        }else{
10            r--
11            maxRight = Math.max(maxRight, height[r])
12            res += maxRight - height[r]
13        }
14    }
15    return res
16};
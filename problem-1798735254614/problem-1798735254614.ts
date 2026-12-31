// Last updated: 12/31/2026, 10:25:54 PM
1function maxProfit(prices: number[]): number {
2    let l: number = 0, r: number = 1, maxProfit = 0
3    while(r < prices.length){
4        if(prices[l] < prices[r]){
5            let profit = prices[r] - prices[l]
6            maxProfit = Math.max(maxProfit, profit)
7        }else{
8            l=r
9        }
10        r++
11    }
12    return maxProfit
13};
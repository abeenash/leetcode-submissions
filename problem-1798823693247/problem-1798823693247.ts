// Last updated: 1/1/2027, 10:59:53 PM
1function lengthOfLongestSubstring(s: string): number {
2    const characterSet = new Set<string>()
3    let l=0, res=0
4    for(let r=0; r<s.length; r++){
5        while(characterSet.has(s[r])){
6            characterSet.delete(s[l])
7            l++
8        }
9        characterSet.add(s[r])
10        res = Math.max(res, r-l+1)
11    }
12    return res
13};
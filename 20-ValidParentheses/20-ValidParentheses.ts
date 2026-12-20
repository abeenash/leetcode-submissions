// Last updated: 12/20/2026, 10:55:55 PM
1function isValid(s: string): boolean {
2    const stack: string[] = []
3    const fromCloseToOpen = new Map<string, string>([
4        [')','('],
5        [']','['],
6        ['}','{']
7    ])
8    for(const c of s){
9        if(fromCloseToOpen.has(c)){
10            if(stack.length > 0 && stack.at(-1) === fromCloseToOpen.get(c)){
11                stack.pop()
12            }else{
13                return false
14            }
15        }else{
16            stack.push(c)
17        }
18    }
19    return stack.length === 0
20};
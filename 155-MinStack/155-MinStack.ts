// Last updated: 12/21/2026, 9:33:24 PM
1class MinStack {
2    private stack: number[]
3    private minStack: number[]
4    constructor() {
5        this.stack = []
6        this.minStack = []
7    }
8
9    push(value: number): void {
10        this.stack.push(value)
11        
12        const currentMin = this.minStack.length > 0 ? Math.min(value, this.minStack.at(-1)) : value
13
14        this.minStack.push(currentMin)
15    }
16
17    pop(): void {
18        this.stack.pop()
19        this.minStack.pop()
20    }
21
22    top(): number {
23        return this.stack.at(-1)
24    }
25
26    getMin(): number {
27        return this.minStack.at(-1)
28    }
29}
30
31/**
32 * Your MinStack object will be instantiated and called as such:
33 * var obj = new MinStack()
34 * obj.push(value)
35 * obj.pop()
36 * var param_3 = obj.top()
37 * var param_4 = obj.getMin()
38 */
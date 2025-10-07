// backend/utils/priorityQueue.js
export default class PriorityQueue {
  constructor(compareFn) {
    this.data = [];
    this.compare = compareFn || ((a,b)=> a.priority > b.priority); // default: max-heap by .priority
  }
  
  size() { 
    return this.data.length; 
  }
  
  peek() { 
    return this.data[0]; 
  }
  
  push(item) {
    this.data.push(item);
    this._siftUp();
  }
  
  pop() {
    if (this.size() === 0) return null;
    const top = this.data[0];
    const last = this.data.pop();
    if (this.size()>0) {
      this.data[0] = last;
      this._siftDown();
    }
    return top;
  }
  
  _siftUp() {
    let idx = this.data.length - 1;
    while (idx > 0) {
      const parent = Math.floor((idx-1)/2);
      if (this.compare(this.data[idx], this.data[parent])) {
        [this.data[idx], this.data[parent]] = [this.data[parent], this.data[idx]];
        idx = parent;
      } else break;
    }
  }
  
  _siftDown() {
    let idx = 0;
    const n = this.data.length;
    while (true) {
      let left = idx*2+1, right = idx*2+2, target = idx;
      if (left < n && this.compare(this.data[left], this.data[target])) target = left;
      if (right < n && this.compare(this.data[right], this.data[target])) target = right;
      if (target === idx) break;
      [this.data[idx], this.data[target]] = [this.data[target], this.data[idx]];
      idx = target;
    }
  }
}
  
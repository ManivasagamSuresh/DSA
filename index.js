
// class Node{
//   constructor(value){
//     this.value = value;
//     this.next = null;
//   }
// }

// class List{
//   constructor(){
//     this.head = null;
//     this.size = 0;
//   }

//   isEmpty(){
//     return this.size === 0;
//   }

//   getSize(){
//     return this.size;
//   }

//   prepend(value){
//     let node = new Node(value);
//     if(this.isEmpty()){
//       this.head = node;
//     }else{
//       node.next = this.head;
//        this.head = node;
//     }
//     this.size++;
//   }

//   append(value){
//     let node = new Node(value);
//     if(this.isEmpty()){
//       this.head = node;
//     }else{
//       let prev = this.head;
//       while(prev.next){
//         prev = prev.next;
//       }
//       prev.next = node;
//     }

//     this.size++;
//   }

//   insert(index, value){
//     if(index === 0 || index > this.size){
//       console.log('Invalid index')
//       return;
//     }

//     if(index === 0){
//       this.prepend(value);
//     }
//     else{
//       const node = new Node(value);
//       let prev = this.head
//       for(let i = 0; i< index-1; i++){
//         prev = prev.next;
//       }
//       node.next = prev.next;
//       prev.next = node;
//       this.size++;
//     }

//   }

//     remove(index){
//     if(index === 0 || index >= this.size){
//       console.log('Invalid index')
//       return null;
//     }
//     let removed;

//     if(index === 0){
//       removed = this.head;
//      this.head = this.head.next;
//     }
//     else{ 
//       let prev = this.head
//       for(let i = 0; i < index-1; i++){
//         prev = prev.next;
//       }
//       removed = prev.next;
//       prev.next = removed.next;
//     } 
//       this.size--;
//       return removed.value;
//   }

//   removeByValue(value){
//     if(this.isEmpty()){
//       console.log('List is empty')
//       return null
//     }

//     if(this.head.value === value){
//       this.head = this.next;
//       this.size--;
//       return value;
//     }else{
//       let prev = this.head;
//       while(prev.next && prev.next.value !== value){
//         prev = prev.next;
//       }
//       if(prev.next){
//       prev.next = prev.next.next;
//       this.size--;
//       return value;
//       }
      
//     }
//     return null
//   }

//   search(value){
//     if(this.isEmpty()){
//       return -1
//     }
//     else{
//       let i = 0;
//       let curr = this.head;
//       while(curr){
//         if(curr.value === value){
//           return i;
//         }
//         curr = curr.next;
//         i++;
//       }
//     }
//     return -1;
//   }

//   reverse(){
//     let prev = null;
//     let curr = this.head;
//     while(curr){
//       let next = curr.next;
//       curr.next = prev;
//       prev = curr;
//       curr = next;
//     }
//     this.head = prev

//   }

//   print(){
//     if(this.isEmpty()){
//       console.log('list is empty')
//     }else{
//       let curr = this.head;
//       let out = ''
//       while(curr){
//         out = out + `${curr.value} `
//         curr = curr.next;
//       }
//       console.log(out);
//     }
//   }

// }



// let list = new List();
// console.log(list.getSize());
// // list.print()
// list.prepend(10);
// list.prepend(20);
// // list.print()
// list.prepend(30);
// // list.print()
// // list.append(19);
// // list.print();
// // list.insert(2, 23)
// // list.print();
// // list.remove(5);
// // list.print();
// // list.removeByValue(10);
// list.print();
// list.reverse();
// list.print();





// var voters = [{name:'Bob' , age: 30, voted: true},{name:'Jake' , age: 32, voted: true},{name:'Kate' , age: 25, voted: false},{name:'Sam' , age: 20, voted: false},{name:'Phil' , age: 21, voted: true},{name:'Ed' , age:55, voted:true},{name:'Tami' , age: 54, voted:true},{name: 'Mary', age: 31, voted: false},{name: 'Becky', age: 43, voted: false},{name: 'Joey', age: 41, voted: true},{name: 'Jeff', age: 30, voted: true},{name: 'Zack', age: 19, voted: false}];
 
// const result = {
// voted: { count: 0, voters: []}
// }

// let ans = voters.reduce((acc, curr)=>{
//     if(curr.voted){
//       result.voted.count++;
//       result.voted.voters.push(curr.name);
//     }
//   })
  
  
// console.log(result);

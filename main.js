import { HashMap } from "./hashMap.js";
import { HashSet } from "./hashSet.js";

const test = new HashMap()

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

console.log(test.loadLevel());

test.set("lion", "red");

console.log(test.loadLevel());

test.set('moon', 'silver')

console.log(test.loadLevel());

console.log(test.get("moon"));

console.log(test.length());
console.log(test.keys());
console.log(test.values());
console.log(test.entries());

test.clear();


const hashSetTest = new HashSet();

hashSetTest.set('apple')
hashSetTest.set('banana')
hashSetTest.set('carrot')
hashSetTest.set('dog')
hashSetTest.set('elephant')
hashSetTest.set('frog')
hashSetTest.set('grape')
hashSetTest.set('hat')
hashSetTest.set('ice cream')
hashSetTest.set('jacket')
hashSetTest.set('kite')
hashSetTest.set('lion')

console.log(hashSetTest.loadLevel());

hashSetTest.set("lion");

console.log(hashSetTest.loadLevel());

hashSetTest.set('moon')

console.log(hashSetTest.loadLevel());

console.log(hashSetTest.get("moon"));

console.log(hashSetTest.length());
console.log(hashSetTest.values());

hashSetTest.clear();
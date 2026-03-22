import { LinkedList } from "./linkedList.js";

export class HashSet {
    #loadFactor = 0.75
    #capacity = 16;
    #items = 0;   
    #buckets = []

    set(key) {
        let hashCode = this.#hash(key);
        if (this.#getBucket(hashCode) === undefined) {
            const list = new LinkedList();
            this.#setBucket(hashCode, list)
        }
        const list = this.#getBucket(hashCode);
        const index = list.findIndex(key);
        
        if (index !== -1) {
            this.#items -= 1;
            list.removeAt(index);
        }

        list.prepend(key);
        this.#items += 1;

        if (this.#items > this.#capacity * this.#loadFactor) {
            this.#growth();
        }
    }

    get(key) {
        const hashCode = this.#hash(key);
        const list = this.#getBucket(hashCode);
        if (list === undefined) return null;

        const index = list.findIndex(key);

        return index === -1 ? null : list.at(index);
    }

    has(key) {
        const hashCode = this.#hash(key);
        const list = this.#getBucket(hashCode);
        if (list === undefined) return false;

        return list.findIndex(key) !== -1;
    }

    remove(key) {
        const hashCode = this.#hash(key);
        const list = this.#getBucket(hashCode);
        if (list === undefined) return false;

        const index = list.findIndex(key);

        if (index === -1) {
            return false
        } else {
            list.removeAt(index); 
            return true
        }
    }

    length() {
        return this.#items
    }

    clear() {
        this.#buckets = [];
    }

    values() {
        return this.#buckets.flatMap((list) => {
            let keys = [];
            for (let i = 0 ; i < list.size() ; i++) {
                keys.push(list.at(i))
            }
            return keys;
        })
    }

    loadLevel() {
        return this.#items / (this.#capacity * this.#loadFactor)
    }

    #growth() {
        this.#capacity *= 2;
        this.#items = 0;

        let oldBuckets = [...this.#buckets];
        this.#buckets = [];

        for (let list of oldBuckets) {
            if (list === undefined) continue;
            for (let i = 0 ; i < list.size() ; i++) {
                this.set(list.at(i));
            }
        }
    }
    
    #getBucket(index) {
        if (index < 0 || index >= this.#capacity) {
            throw new RangeError("Invalid index")
        }
        return this.#buckets[index]
    }

    #setBucket(index, value) {
        if (index < 0 || index >= this.#capacity) {
            throw new RangeError("Invalid index")
        }

        this.#buckets[index] = value;
    }
    
    #hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.#capacity;
        }

        return hashCode;
    } 
}

import { LinkedList } from "./linkedList.js";

export class HashMap {
    #loadFactor = 0.75
    #capacity = 16;
    #items = 0;   
    #buckets = []

    set(key, value) {
        let hashCode = this.#hash(key);
        if (this.#getBucket(hashCode) === undefined) {
            const list = new LinkedList();
            this.#setBucket(hashCode, list)
        }
        const list = this.#getBucket(hashCode);
        const index = this.#findByKey(list, key);

        if (index !== undefined) {
            this.#items -= 1;
            list.removeAt(index);
        }

        list.prepend({ key, value });
        this.#items += 1;

        if (this.#items > this.#capacity * this.#loadFactor) {
            this.#growth();
        }
    }

    get(key) {
        const hashCode = this.#hash(key);
        const list = this.#getBucket(hashCode);
        if (list === undefined) return null;

        const index = this.#findByKey(list, key);

        return index === undefined ? null : list.at(index).value;
    }

    has(key) {
        const hashCode = this.#hash(key);
        const list = this.#getBucket(hashCode);
        if (list === undefined) return false;

        return this.#findByKey(list, key) !== undefined;
    }

    remove(key) {
        const hashCode = this.#hash(key);
        const list = this.#getBucket(hashCode);
        if (list === undefined) return false;

        const index = this.#findByKey(list, key);

        if (index === undefined) {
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

    keys() {
        return this.#buckets.flatMap((list) => {
            let keys = [];
            for (let i = 0 ; i < list.size() ; i++) {
                keys.push(list.at(i).key)
            }
            return keys;
        })
    }

    values() {
        return this.#buckets.flatMap((list) => {
            let values = [];
            for (let i = 0 ; i < list.size() ; i++) {
                values.push(list.at(i).value)
            }
            return values;
        })
    }

    entries() {
        return this.#buckets.flatMap((list) => {
            let entries = [];
            for (let i = 0 ; i < list.size() ; i++) {
                const obj = list.at(i);
                entries.push([obj.key, obj.value]);
            }
            return entries;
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
                const obj = list.at(i);
                this.set(obj.key, obj.value);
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

    #findByKey(list, key) {
        for (let i = 0; i < list.size(); i++) {
            const entry = list.at(i);
            if (entry.key === key) {
                return i;
            }
        }
        return undefined;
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

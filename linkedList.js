class Node {
    constructor(value, nextNode) {
        this.value = value;
        this.nextNode = nextNode
    }
}

class LinkedList {
    #head = undefined;

    append(value) {
        if (this.#head === undefined) {
            this.#head = new Node(value, undefined);
        } else {
            let node = this.#head;
            while(node.nextNode !== undefined) {
                node = node.nextNode;
            }
            node.nextNode = new Node(value, undefined)
        }
    }

    prepend(value) {
        this.#head = new Node(value, this.#head);
    }

    size() {
        let size = 0;
        let node = this.#head;
        while (node !== undefined) {
            node = node.nextNode;
            size++;
        }
        return size
    }

    head() {
        return this.#head ? this.#head.value : undefined;
    }

    tail() {
        let node = this.#head;
        if (!node) return undefined;
        while (node.nextNode !== undefined) {
            node = node.nextNode;
        }
        return node.value
    }

    at(index) {
        let node = this.#head;
        if (!node) return undefined;
        while (index > 0 && node !== undefined) {
            node = node.nextNode;
            index--;
        }
        return node ? node.value : undefined;
    }

    pop() {
        let head = this.#head;
        if (!head) return undefined

        this.#head = head.nextNode;
        return head.value;
    }

    findIndex(value) {
        let node = this.#head;
        if (!node) return -1;

        let index = 0;
        while (node !== undefined) {
            if (node.value === value) {
                return index
            }
            node = node.nextNode;
            index++;
        }
        return -1
    }

    toString() {
        let node = this.#head;
        let string = "";
        while (node !== undefined) {
            string += `( ${node.value} )`;
            if (node.nextNode) {
                string += " -> ";
            }
            node = node.nextNode
        }

        return string
    }

    insertAt(index, ...values) {
        let node = this.#head;
        while (node !== undefined && index >= 0) {
            if (index === 0) {
                let nextNode = node.nextNode;
                for (let i = values.length - 1 ; i >= 0 ; i--) {
                    nextNode = new Node(values[i], nextNode);
                }
                node.nextNode = nextNode;  
                break;              
            } else {
                node = node.nextNode;
                index--;
            }
        }
        if (node === undefined || index !== 0) {
            throw new RangeError();
        }
    }

    removeAt(index) {
        let node = this.#head;
        if (index == 0 && node !== undefined) this.#head = node.nextNode; 

        while (node !== undefined && index > 0) {
            if (index === 1) {
                const nodeToDelete = node.nextNode;
                const followingNode = nodeToDelete ? nodeToDelete.nextNode : undefined;

                node.nextNode = followingNode;
                return;
            }
            node = node.nextNode;
            index--;
        }

        if (node === undefined || index !== 0) {
            throw new RangeError()
        }
    }
}

export { LinkedList };
import { Node } from "./Node.js";

export const LinkedList = () => {
  // head is always set equal to the first node in the list,
  // pointing/referencing to it, unless the list is empty and it is null
  let headNode = null;

  // adds a new node containing 'value' to the end of the list
  const append = (value) => {
    const newNode = Node(value);
    if (headNode === null) {
      headNode = newNode;
      return;
    }
    let current = headNode;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    current.nextNode = newNode;
  };

  // adds a new node containing 'value' to the start of the list
  const prepend = (value) => {
    let newNode = Node(value);
    newNode.nextNode = headNode;
    headNode = newNode;
  };

  // returns the total number of nodes in the list
  const size = () => {
    let count = 0;
    let current = headNode;
    while (current !== null) {
      current = current.nextNode;
      count++;
    }
    return count;
  };

  // returns the first node in the list
  const head = () => {
    return headNode ? headNode.value : null;
  };

  // returns the last node in the list
  const tail = () => {
    if (headNode === null) {
      return null;
    }
    let current = headNode;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    return current.value;
  };

  // returns the node at the given 'index'
  const at = (index) => {
    let count = 0;
    let current = headNode;
    while (current !== null && count < index) {
      current = current.nextNode;
      count++;
    }
    return current ? current.value : null;
  };

  // removes the last element from the list
  const pop = () => {
    if (headNode === null) {
      return;
    }
    if (headNode.nextNode === null) {
      headNode = null;
      return;
    }
    let current = headNode;
    while (current.nextNode.nextNode !== null) {
      current = current.nextNode;
    }
    current.nextNode = null;
  };

  // returns true if the passed in value is in the list and otherwise returns false
  const contains = (value) => {
    let current = headNode;
    while (current !== null) {
      if (current.value === value) {
        return true;
      }
      current = current.nextNode;
    }
    return false;
  };

  // returns the index of the node containing value, or null if not found
  const find = (value) => {
    let count = 0;
    let current = headNode;
    while (current !== null) {
      if (current.value === value) {
        return count;
      }
      current = current.nextNode;
      count++;
    }
    return null;
  };

  // represents the LinkedList objects as strings, for printing
  const toString = () => {
    let string = "";
    let current = headNode;
    while (current !== null) {
      string += `( ${current.value} ) -> `;
      current = current.nextNode;
    }
    return string + "null";
  };

  //inserts a new node with the provided value at the given index
  const insertAt = (value, index) => {
    if (index === 0) {
      prepend(value);
      return;
    }
    const newNode = Node(value);
    let count = 0;
    let current = headNode;
    while (current !== null && count < index - 1) {
      current = current.nextNode;
      count++;
    }
    if (current === null) {
      append(value);
      return;
    }
    newNode.nextNode = current.nextNode;
    current.nextNode = newNode;
  };

  // removes the node at the given index
  const removeAt = (index) => {
    if (index === 0 && headNode !== null) {
      headNode = headNode.nextNode;
      return;
    }
    let count = 0;
    let current = headNode;
    while (current !== null && count < index - 1) {
      current = current.nextNode;
      count++;
    }
    if (current === null || current.nextNode === null) {
      return;
    }
    current.nextNode = current.nextNode.nextNode;
  };

  return {
    append,
    prepend,
    size,
    head,
    tail,
    at,
    pop,
    contains,
    find,
    toString,
    insertAt,
    removeAt,
  };
};

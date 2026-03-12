import { Node } from "./node.js";

export default class AVLTree {

constructor(){
    this.root = null;
    this.rotationMessage = "";
}

getHeight(node){
    if(node === null) return 0;
    return node.height;
}

getBalance(node){
    if(node === null) return 0;
    return this.getHeight(node.left) - this.getHeight(node.right);
}

rightRotate(y){

    let x = y.left;
    let T2 = x.right;

    x.right = y;
    y.left = T2;

    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;

    return x;
}

leftRotate(x){

    let y = x.right;
    let T2 = y.left;

    y.left = x;
    x.right = T2;

    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;

    return y;
}

insert(value){
    this.rotationMessage = "";
    this.root = this._insert(this.root,value);
}

_insert(node,value){

    if(node === null){
        return new Node(value);
    }

    if(value < node.value){
        node.left = this._insert(node.left,value);
    }
    else if(value > node.value){
        node.right = this._insert(node.right,value);
    }
    else{
        return node;
    }

    node.height = 1 + Math.max(
        this.getHeight(node.left),
        this.getHeight(node.right)
    );

    let balance = this.getBalance(node);

    // LL Rotation
    if(balance > 1 && value < node.left.value){
        this.rotationMessage = "LL Rotation";
        return this.rightRotate(node);
    }

    // RR Rotation
    if(balance < -1 && value > node.right.value){
        this.rotationMessage = "RR Rotation";
        return this.leftRotate(node);
    }

    // LR Rotation
    if(balance > 1 && value > node.left.value){
        this.rotationMessage = "LR Rotation";
        node.left = this.leftRotate(node.left);
        return this.rightRotate(node);
    }

    // RL Rotation
    if(balance < -1 && value < node.right.value){
        this.rotationMessage = "RL Rotation";
        node.right = this.rightRotate(node.right);
        return this.leftRotate(node);
    }

    return node;
}

search(value){
    return this._search(this.root,value);
}

_search(node,value){

    if(node === null) return null;

    if(value === node.value) return node;

    if(value < node.value)
        return this._search(node.left,value);

    return this._search(node.right,value);
}

delete(value){
    this.root = this._delete(this.root,value);
}

_delete(root,value){

    if(root === null) return root;

    if(value < root.value){
        root.left = this._delete(root.left,value);
    }
    else if(value > root.value){
        root.right = this._delete(root.right,value);
    }
    else{

        if(root.left === null || root.right === null){

            let temp = root.left ? root.left : root.right;

            if(temp === null){
                root = null;
            }else{
                root = temp;
            }
        }
        else{

            let temp = this.getMinValueNode(root.right);

            root.value = temp.value;

            root.right = this._delete(root.right,temp.value);
        }
    }

    if(root === null) return root;

    root.height = 1 + Math.max(
        this.getHeight(root.left),
        this.getHeight(root.right)
    );

    let balance = this.getBalance(root);

    // LL
    if(balance > 1 && this.getBalance(root.left) >= 0){
        this.rotationMessage = "LL Rotation";
        return this.rightRotate(root);
    }

    // LR
    if(balance > 1 && this.getBalance(root.left) < 0){
        this.rotationMessage = "LR Rotation";
        root.left = this.leftRotate(root.left);
        return this.rightRotate(root);
    }

    // RR
    if(balance < -1 && this.getBalance(root.right) <= 0){
        this.rotationMessage = "RR Rotation";
        return this.leftRotate(root);
    }

    // RL
    if(balance < -1 && this.getBalance(root.right) > 0){
        this.rotationMessage = "RL Rotation";
        root.right = this.rightRotate(root.right);
        return this.leftRotate(root);
    }

    return root;
}

getMinValueNode(node){

    let current = node;

    while(current.left !== null){
        current = current.left;
    }

    return current;
}

}
import AVLTree from "./avl/avlTree.js";
import drawTree from "./visualization/drawTree.js";

const tree = new AVLTree();

const valueInput = document.getElementById("value");
const insertBtn = document.getElementById("insertBtn");
const deleteBtn = document.getElementById("deleteBtn");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");

const svg = document.getElementById("tree");

function updateVisualization(){

    const rotationInfo = document.getElementById("rotationInfo");

    if(tree.rotationMessage){
        rotationInfo.textContent = tree.rotationMessage;
    }else{
        rotationInfo.textContent = "";
    }

    // Delay redraw to show rotation message first
    setTimeout(() => {
        drawTree(tree.root, svg);
    }, 400);

}

insertBtn.addEventListener("click", () => {

    const value = parseInt(valueInput.value);

    if(!isNaN(value)){
        tree.insert(value);
        updateVisualization();
        valueInput.value = "";
    }

});

deleteBtn.addEventListener("click", () => {

    const value = parseInt(valueInput.value);

    if(!isNaN(value)){
        tree.delete(value);
        updateVisualization();
        valueInput.value = "";
    }

});

searchBtn.addEventListener("click", () => {

    const value = parseInt(valueInput.value);

    if(!isNaN(value)){
        const found = tree.search(value);

        if(found){
            alert("Node Found!");
        }else{
            alert("Node Not Found");
        }
    }

});

resetBtn.addEventListener("click", () => {

    tree.root = null;
    updateVisualization();

});
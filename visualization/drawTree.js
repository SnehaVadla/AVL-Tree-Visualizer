import { animateNode, animateText, animateLine } from "./animation.js";

export default function drawTree(root, svg){

    svg.innerHTML = "";
    
    const levelHeight = 100;
    const startOffset = 250;

    function drawNode(node, x, y, offset){

        if(node === null) return;

        // LEFT CHILD
        if(node.left){

            const childX = x - offset;
            const childY = y + levelHeight;

            drawLine(x,y,childX,childY);
            drawNode(node.left, childX, childY, offset/2);
        }

        // RIGHT CHILD
        if(node.right){

            const childX = x + offset;
            const childY = y + levelHeight;

            drawLine(x,y,childX,childY);
            drawNode(node.right, childX, childY, offset/2);
        }

        // DRAW NODE
        const circle = document.createElementNS(
            "http://www.w3.org/2000/svg","circle"
        );

        circle.setAttribute("r",20);
        circle.setAttribute("class","node");

        svg.appendChild(circle);

        animateNode(circle,x,y);

        // TEXT
        const text = document.createElementNS(
            "http://www.w3.org/2000/svg","text"
        );

        text.setAttribute("class","node-text");

        text.textContent = node.value + " (" + node.height + ")";

        svg.appendChild(text);

        animateText(text,x,y+5);
    }

    function drawLine(x1,y1,x2,y2){

        const line = document.createElementNS(
            "http://www.w3.org/2000/svg","line"
        );

        line.setAttribute("class","link");

        svg.appendChild(line);

        animateLine(line,x1,y1,x2,y2);
    }

    drawNode(root,500,80,startOffset);
} 
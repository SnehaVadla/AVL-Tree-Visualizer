export function animateNode(node,x,y){

    node.style.transition = "all 1s ease";

    node.setAttribute("cx",x);
    node.setAttribute("cy",y);
}

export function animateText(text,x,y){

    text.style.transition = "all 1s ease";

    text.setAttribute("x",x);
    text.setAttribute("y",y);
}

export function animateLine(line,x1,y1,x2,y2){

    line.style.transition = "all 1s ease";

    line.setAttribute("x1",x1);
    line.setAttribute("y1",y1);
    line.setAttribute("x2",x2);
    line.setAttribute("y2",y2);
}
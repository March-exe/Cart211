/**
 * click and interface code 
 * this purpose of this code is to allow for interactivity within the recycling app or more spceicfically the actual page. 
 * you will find code to create navigation keys "within the browser" while the start menu functionality continues to act the same with an additional exit button for "opened app"
 * 
 
 */

"use strict";

/**
 * setup includes declaring variables and assigning them to relavent variables for the html page
*/
let leaveButton
let logoutButton



let buttons = {

    fill: {

        r: 255,
        g: 255,
        b: 255,
    },

    right: {
        x1: 950,
        y1: 300,
        x2: 950,
        y2: 400,
        x3: 975,
        y3: 350,


    },

    left: {
        x1: 50,
        y1: 300,
        x2: 50,
        y2: 400,
        x3: 25,
        y3: 350,


    },
    top: {
        x1: 0,
        y1: 50,
        x2: 550,
        y2: 50, x3: 500,
        y3: 25,


    },
    bottom: {
        x1: 450,
        y1: 650,
        x2: 550,
        y2: 650,
        x3: 500,
        y3: 675,


    },

    count: {

        right: 0,
        left: 0,
        top: 0,
        bottom: 0,

    },

}
let NavOverlay


function setup() {

    NavOverlay = createCanvas(windowWidth, windowHeight);
    NavOverlay.parent('NavOverlay');

    buttons.top = width / 2
}

function draw() {



    //ALL THE BUTTONS
    //right


    //checks if the hide is true or not, then creates buttons
    push();

    fill(buttons.fill.r, buttons.fill.g, buttons.fill.b);
    triangle(buttons.right.x1, buttons.right.y1, buttons.right.x2, buttons.right.y2, buttons.right.x3, buttons.right.y3);


    //left

    fill(255, 255, 255);
    triangle(buttons.left.x1, buttons.left.y1, buttons.left.x2, buttons.left.y2, buttons.left.x3, buttons.left.y3);

    //top

    fill(255, 255, 255);
    triangle(buttons.top.x1, buttons.top.y1, buttons.top.x2, buttons.top.y2, buttons.top.x3, buttons.top.y3);

    //bottom

    fill(255, 255, 255);
    triangle(buttons.bottom.x1, buttons.bottom.y1, buttons.bottom.x2, buttons.bottom.y2, buttons.bottom.x3, buttons.bottom.y3);

    pop();
    //END OF BUTTONS
}

//leave recycling bin in start menu
leaveButton = document.getElementById("close-recycling-bin");

leaveButton.addEventListener("click", leave);


//lout out in start menu
logoutButton = document.getElementById("log-out");

logoutButton.addEventListener("click", logout);




function leave() {

    console.log("LEAVE works!");

    window.location.href = "./desktop.html";

}

function logout() {

    console.log("LOGOUT works!");

    window.location.href = "../index.html";

}
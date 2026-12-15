/**
 * CLick, open, redirect detection
 * 
 * This script file controls specific key clicks on the desktop page.
 * it will check all the apps as well as interactions such as within the time/date properties and the start menu.  */

"use strict";

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
let logoutButton
let garbageButton


let MyDesktopButton
function setup() {




}
//lout out in start menu
logoutButton = document.getElementById("log-out");

logoutButton.addEventListener("click", logout);
//recycling bin content action
garbageButton = document.getElementById("dump");

garbageButton.addEventListener("click", garbage);

MyDesktopButton = document.getElementById("desktopception");

MyDesktopButton.addEventListener("click", desktopNewPage);



function logout() {

    console.log("LOGOUT works!");

    window.location.href = "../index.html";

}


function garbage() {

    console.log("GARBAGE works!");

    window.location.href = "./recyclingBin.html";

}

function desktopNewPage() {

    console.log("desktopception works!");

    window.location.href = "../253/Desktopcetion/index.html";

}

function drawWaveGrid() {


    noFill();
    stroke(0, 255, 0, 120);
    strokeWeight(1);

    // Horizontal lines
    for (let row = 0; row <= 50; row++) {

        let baseY = map(row, 0, 36, -100, height + 100);

        beginShape();

        for (let x = 0; x <= width; x += 8) {

            let point = warpPoint(x, baseY);

            vertex(point.x, point.y);
        }

        endShape();
    }

    // Vertical lines
    for (let col = 0; col <= 100; col++) {

        let baseX = map(col, 0, 48, -100, width + 100);

        beginShape();

        for (let y = 0; y <= height; y += 8) {

            let point = warpPoint(baseX, y);

            vertex(point.x, point.y);
        }

        endShape();
    }
}

//drawing onto an actual canvas




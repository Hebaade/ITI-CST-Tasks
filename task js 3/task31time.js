let childWindow;
let timer;
let direction = 1; 

function openChildWindow() {
    childWindow = window.open('childW.html', '', 'width=300,height=300');
        childWindow.focus();
}

function moveChildWindow() {
    childWindow.focus();
    let Pos = childWindow.screenY;
        let screenBottom = window.screen.availHeight;
        let windowHeight = childWindow.outerHeight;

    if (Pos + windowHeight >= screenBottom && direction === 1) {
        direction = -1;
    } 
    else if (Pos <= 0 && direction === -1) {
        direction = 1;
    }

    childWindow.moveBy(0, 30 * direction);
    timer= setTimeout(moveChildWindow, 50);
}

function stopm() {
     childWindow.focus();
    clearTimeout(timer);
}

function closeChildWindow() {
        childWindow.close();
    clearTimeout(timer);
}
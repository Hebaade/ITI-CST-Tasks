let childWindow;
let interval;
let direction = 1;  

function openChildWindow() {
    childWindow = window.open('childW.html', '', 'width=300,height=300');
        childWindow.focus();
}

function moveChildWindow() {
    childWindow.focus();
    interval = setInterval(function() {
        let Pos = childWindow.screenY;
        let screenBottom = window.screen.availHeight;
        let windowHeight = childWindow.outerHeight;
        if (Pos + windowHeight >= screenBottom) {
            direction = -1; 
        }
        if (Pos <= 0) {
            direction = 1; 
        }

        childWindow.moveBy(0, 30 * direction);
    }, 50);
}
function stopm() {
        childWindow.focus();
    clearInterval(interval);
}
function closeChildWindow() {
        childWindow.close();
    clearInterval(interval);
}
//innerheight //outerheight //availHeight
//The availHeight property returns the height of the user's screen.
//The outerHeight property returns the height of the browser window, including all interface elements.
//The availHeight property returns the height minus interface features like the Windows Taskbar.
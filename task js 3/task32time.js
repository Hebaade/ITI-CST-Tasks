let advWindowTimer;

function startScroll() {
    advWindowTimer = window.open('childW2.html', '', 'width=300,height=300,scrollbars=yes');
    
    advWindowTimer.onload = function() {
        Scroll();
    };
}
function Scroll() {
    if (advWindowTimer && !advWindowTimer.closed) {
        advWindowTimer.scrollBy(0, 10);

        let currentScroll = advWindowTimer.innerHeight + advWindowTimer.scrollY;
        let totalHeight = advWindowTimer.document.documentElement.scrollHeight;

        if (currentScroll < totalHeight) {
            setTimeout(Scroll, 30);
        }
        if(currentScroll >= totalHeight){
            advWindowTimer.close();
        }
    }
}

let advWindow;
let scrollInterval;

function startScroll() {
    advWindow = window.open('childW2.html', '', 'width=300,height=300,scrollbars=yes');
    advWindow.focus();
    advWindow.onload = function() {
        scrollInterval = setInterval(function() {
            if (advWindow && !advWindow.closed) {
                advWindow.scrollBy(0, 10); 
                let currentPos = advWindow.innerHeight + advWindow.scrollY;
                let totalHeight = advWindow.document.documentElement.scrollHeight;

                if (currentPos >= totalHeight) {
                    advWindow.close();
                }
            } else {
                clearInterval(scrollInterval);
            }
        }, 30); 
    };
}

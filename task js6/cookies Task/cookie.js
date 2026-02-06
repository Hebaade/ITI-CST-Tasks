function throwError(msg) {
    throw new Error(msg);
}
function getCookie(cookieName) {
    if (arguments.length !== 1 || typeof cookieName !== "string")
        throwError("getCookie requires exactly one string parameter");

    let cookies = document.cookie.split("; ");
    for (let c of cookies) {
        let [name, value] = c.split("=");
        if (name === cookieName)
            return decodeURIComponent(value);
    }
    return null;
}
function setCookie(cookieName, cookieValue, expiryDate) {
    if (arguments.length < 2 || typeof cookieName !== "string")
        throwError("setCookie requires cookieName as string and cookieValue");

    let cookieStr = `${cookieName}=${encodeURIComponent(cookieValue)}`;

    if (expiryDate instanceof Date)
        cookieStr += `;expires=${expiryDate.toUTCString()}`;

    document.cookie = cookieStr;
}

function deleteCookie(cookieName) {
    if (arguments.length !== 1 || typeof cookieName !== "string")
        throwError("deleteCookie requires exactly one string parameter");

    document.cookie = `${cookieName}=;expires= 24 may 2003 00:00:00 GMT`;
}
function allCookieList() {
    if (arguments.length !== 0)
        throwError("allCookieList does not accept parameters");

    let cookies = {};
    let arr = document.cookie.split("; ");

    for (let c of arr) {
        let [name, value] = c.split("=");
        cookies[name] = decodeURIComponent(value);
    }
    return cookies;
}
function hasCookie(cookieName) {
    if (arguments.length !== 1 || typeof cookieName !== "string")
        throwError("hasCookie requires exactly one string parameter");

    return getCookie(cookieName) !== null;
}

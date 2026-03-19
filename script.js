let count=0
function incr() {
    count++;
    document.getElementById("count").innerText=count;
}
function decr() {
    count--;
    document.getElementById("count").innerText=count;
}
function reset() {
    count=0;
    document.getElementById("count").innerText=count;
}



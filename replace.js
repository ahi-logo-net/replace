document.addEventListener("input",replace);

function replace(){
    const text = document.getElementById("textarea").value;
    const before = document.getElementById("before").value;
    const after = document.getElementById("after").value;
    const del = document.getElementById("delete").value;
    let result = document.getElementById("result");
    if(before){
        result.textContent = text.replace(new RegExp(`\\s*${before}="[^"]*"`, "g"),after);
    } else{
        result.textContent = text;
    }
}
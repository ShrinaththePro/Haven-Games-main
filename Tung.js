const tung = document.getElementById("tung")
const eltung = document.getElementById("eltung")
tung.addEventListener("click", () => {
    if (eltung.href==="http://localhost:5500/Decoration.css"){
        eltung.href = "Alt.css";
        console.log("IT WORKED")
    }else{
        eltung.href = "Decoration.css";
        console.log("IT ALSO WOKRED")
    }
})
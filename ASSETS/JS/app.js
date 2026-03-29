document.addEventListener("DOMContentLoaded", function () {
    
    const boton = document.getElementById("btnArriba");

    boton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});
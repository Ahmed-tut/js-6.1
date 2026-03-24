function tabla(){
    let z = document.getElementById("num").value;
    
    const contenedor = document.getElementById("output")
    contenedor.innerHTML = "";
    for(let i = 0; i<=10; i++){

        contenedor.innerHTML += `${i} x ${z} = ${i * z} <br>`;

    }
}

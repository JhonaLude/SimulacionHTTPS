// URL de API gratuita
const url = "https://jsonplaceholder.typicode.com/posts";

document.getElementById("btnGet").addEventListener("click", async () => {
    const inicio = performance.now(); // medir el tiempo

    try {
        const response = await fetch(url);
        const tiempo = performance.now() - inicio;

        // Registrar en consola 
        console.log("URL solicitada:", url);
        console.log("Método usado: GET");
        console.log("Código de estado:", response.status);
        console.log("Tiempo de respuesta:", tiempo.toFixed(2), "ms");

        const data = await response.json();

        // Mostrar respuesta en el div
        document.getElementById("resultado").textContent =
            JSON.stringify(data.slice(0, 3), null, 2); // mostrar 3 resultados
    } catch (error) {
        console.error("Error en la petición:", error);
    }
});

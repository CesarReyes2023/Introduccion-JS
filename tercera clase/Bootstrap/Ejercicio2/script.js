function verificarEstado(url) {
  return new Promise((resolve, reject) => {
    const intervaloId = setInterval(async () => {
      try {
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          if (data.status === 'COMPLETED') { // Condición de éxito
            clearInterval(intervaloId);
            resolve(data);
          }
        } else {
          clearInterval(intervaloId);
          reject(new Error('Error en la solicitud'));
        }
      } catch (error) {
        // Si hay un error de red, podríamos esperar un poco y reintentar
        console.error("Error de red, reintentando...", error);
      }
    }, 2000); // Verifica cada 2 segundos
  });
}

// Uso:
verificarEstado('https://api.example.com/estado')
  .then(data => console.log("Proceso finalizado:", data))
  .catch(error => console.error("Fallo al verificar:", error));
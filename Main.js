function localizarUsuario() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            console.log("Latitude: " + position.coords.latitude);
            console.log("Longitude: " + position.coords.longitude);
            alert(`Você está em: ${position.coords.latitude}, ${position.coords.longitude}`);
        }, () => {
            alert("O usuário não permitiu o acesso à localização.");
        });
    } else {
        alert("Geolocalização não suportada pelo navegador.");
    }
}

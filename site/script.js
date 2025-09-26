function copiarHash() {
    const hashElement = document.getElementById('hash-curriculo');
    navigator.clipboard.writeText(hashElement.textContent.trim()).then(() => {
        alert('Hash SHA-256 copiado!');
    }).catch(err => {
        console.error('Erro ao copiar: ', err);
    });
}

function copiarAssinatura() {
    const assinaturaElement = document.getElementById('assinatura-curriculo');
    navigator.clipboard.writeText(assinaturaElement.value.trim()).then(() => {
        alert('Assinatura Digital copiada!');
    }).catch(err => {
        console.error('Erro ao copiar: ', err);
    });
}
 let indice = 0;

        const imagens = document.querySelectorAll(".imagem");

        function mostrarImagem(index) {

            imagens.forEach(img => {
                img.classList.remove("ativa");
            });

            imagens[index].classList.add("ativa");
        }

        function avancar() {
            indice++;

            if (indice >= imagens.length) {
                indice = 0;
            }

            mostrarImagem(indice);
        }

        function voltar() {
            indice--;

            if (indice < 0) {
                indice = imagens.length - 1;
            }

            mostrarImagem(indice);
        }
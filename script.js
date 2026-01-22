function toggleMode() {
  const html = document.documentElement /* Nessa primeira linha pegamos os HTML */
  
  html.classList.toggle('light') /* Aqui estamos fazendo a troca das classes */
  /* O código de cima é uma versão mais resumida do código de baixo
  if(html.classList.contains('light')) {
    html.classList.remove('light')
  } else {
    html.classList.add('light')
  } */
    
  // Pegar a tag img
  const img = document.querySelector("#profile img")

  // Substituir a imagem
  if (html.classList.contains('light')) {
    // Se tiver light mode, adicionar a imagem light
    img.setAttribute('src', './assets/dev-eu-light.png')
  } else {
    // Se tiver sem leght mode, manter a imagem normal
    img.setAttribute('src', './assets/dev-eu.png')
  }
  
}
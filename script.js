function carregar(){
    var textoPrincipal = document.getElementById('texto')
    var foto = document.querySelector('#foto img') //
    var hora = new Date()
    var agora = hora.getHours()
   
  

    textoPrincipal.innerHTML = (`Agora são ${agora} horas`)


if( agora >= 0 && agora < 12){
    foto.src = 'images/manha.jpg'
    document.body.style.background = '#daca71ff'
} else if(agora >= 12 && agora < 18){   
    foto.src = 'images/meio-dia.png'
    document.body.style.background = '#47b4fdff'
} else{
    foto.src = 'images/noite.jpg'
    document.body.style.background = '#4b59b1ff'
}
} 








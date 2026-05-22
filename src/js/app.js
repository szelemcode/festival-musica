document.addEventListener('DOMContentLoaded',function() {
   
    navegacionFija()
    crearGaleria()
    resaltarEnlace()
    ScrollNav()
    // lazyLoading()
})

function navegacionFija(){
    const header=document.querySelector('.header')
    const sobrefestival=document.querySelector('.sobre-festival')

    document.addEventListener('scroll',function(){
        if(sobrefestival.getBoundingClientRect().bottom <1){
            header.classList.add('fixed')
        }
        else{
            header.classList.remove('fixed')
        }
    })
}

function crearGaleria(){
    const galeria=document.querySelector('.galeria-imagenes')
    const CANTIDAD_IMAGENES=16
    for(let i=1;i<=CANTIDAD_IMAGENES;i++){
        const imagen= document.createElement('PICTURE')
         imagen.innerHTML = `
        <source srcset="build/img/gallery/thumb/${i}.avif" type="image/avif">
        <source srcset="build/img/gallery/thumb/${i}.webp" type="image/webp">
        <img loading="lazy" width="200" height="300" src="build/img/gallery/thumb/${i}.jpg" alt="imagen galeria">
`;
       
       
        // console.log(imagen)

        //Event Handler
        imagen.onclick=function(){
                mostrarImagen(i)
        }
        
        galeria.appendChild(imagen)
    }
}

function mostrarImagen(i){
    const imagen= document.createElement('PICTURE')
    imagen.innerHTML = `
    <source srcset="build/img/gallery/full/${i}.avif" type="image/avif">
    <source srcset="build/img/gallery/full/${i}.webp" type="image/webp">
    <img loading="lazy" width="200" height="300" src="build/img/gallery/full/${i}.jpg" alt="imagen galeria">
`;
    //generar modal
    const modal= document.createElement('DIV')
    modal.classList.add('modal')
    modal.onclick =cerrarModal

    //Boton cerrar modal
    const cerrarModalBtn=document.createElement('BUTTON')
    cerrarModalBtn.textContent='X'
    cerrarModalBtn.classList.add('btn-cerrar')
    cerrarModalBtn.onclick=cerrarModal

    
    modal.appendChild(imagen)
    modal.appendChild(cerrarModalBtn)

    //console.log(modal,i)
    //agregar al html
    const body = document.querySelector('body')
    body.classList.add('overflow-hidden')
    body.appendChild(modal)

    
}

function cerrarModal(){
    const modal=document.querySelector('.modal')
    modal.classList.add('fade-out')

    setTimeout(()=> {
        modal?.remove()
        const body = document.querySelector('body')
        body.classList.remove('overflow-hidden')

    }, 500)
        
}

function resaltarEnlace(){
    document.addEventListener('scroll',function(){
        const sections=document.querySelectorAll('section')
        const navLinks=document.querySelectorAll('.navegacion-principal a')
        
        let actual='';
        sections.forEach(section=> {
            const sectionTop=section.offsetTop
            const sectionHight=section.clientHeight
            if(window.scrollY>= (sectionTop - sectionHight / 3)){
                actual=section.id
            }
        })

        navLinks.forEach(link =>{
            link.classList.remove('active')
            if(link.getAttribute('href') === '#'+ actual){
                link.classList.add('active')
            }
        })
    })
}

function ScrollNav(){
    const navLinks=document.querySelectorAll('.navegacion-principal a')
    navLinks.forEach( link => {
        link.addEventListener('click', e => {
            e.preventDefault()
            const sectionScroll=e.target.getAttribute('href')
            const section=document.querySelector(sectionScroll)

            section.scrollIntoView({behavior:'smooth'})
            console.log(section)
        })

    })
}

//  function lazyLoading(){
//      document.addEventListener("DOMContentLoaded", () => {
//    const lazyImages = document.querySelectorAll('img.lazy')
//    const observer = new IntersectionObserver((entries, obs) => {
//      entries.forEach(entry => {
//        if (entry.isIntersecting) {
//         console.log('cargando imagen')
//          const img = entry.target;
//          img.src = img.dataset.src;
//          img.classList.remove("lazy");
//          obs.unobserve(img); // Deja de observar la imagen una vez cargada
//        }
//      });
//    })
//    lazyImages.forEach(img => observer.observe(img));
//  });
 
//  }
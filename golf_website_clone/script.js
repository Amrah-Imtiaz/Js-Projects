

window.addEventListener('wheel',(dets)=>{
    if(dets.deltaY>0){

    gsap.to('.marque',{

    x: "-100%",
    duration:4,
    repeat:-1,
    ease:'none'
    })

    gsap.to('.marque img',{
        rotate:180
    })
}
    else{
   gsap.to('.marque',{

    x: "00%",
    duration:4,
    repeat:-1,
    ease:'none'

    })
    gsap.to('.marque img',{
        rotate:0
    })
    }
})

const cursor = document.getElementById('cursor');

window.addEventListener('mousemove',(e)=>{
    let x = e.pageX;
    let y = e.pageY;
    cursor.style.top = y + "px";
    cursor.style.left = x + "px";
});

document.addEventListener('mouseout',()=>{
    cursor.style.display = 'none';
});

document.addEventListener('mouseover',()=>{
    cursor.style.display = 'block';
});

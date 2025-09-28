const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});


document.querySelectorAll(".move").forEach(function(mov){
    var rotate=0;
    var diffotat=0;

    mov.addEventListener("mouseleave",function(){
        gsap.to(mov.querySelector("img"),{
        opacity:0,
        
       })

    })

    mov.addEventListener("mousemove",function(val){
        var diff= val.y - mov.getBoundingClientRect().top;
       diffotat=  val.x - rotate;
        rotate=val.x;
        
       gsap.to(mov.querySelector("img"),{
        opacity:1,
        top:diff,
        left:val.x,   
        rotate:gsap.utils.clamp(-20,20,diffotat),
       })

    })
})





var interval

function crusorchpata(){
    clearTimeout(interval);
    var xscale=1;
    var yscale=1;

    var xprevious=0;
    var yprevious=0;

    window.addEventListener("mousemove",function(val){
       xscale= gsap.utils.clamp(.8, 1.5, val.x - xprevious);
       yscale= gsap.utils.clamp(.8, 1.5, val.y - yprevious);
        xprevious=val.x;
        yprevious=val.y;
            movepointer(xscale,yscale);

             interval = setTimeout(function(){
         var curs= document.querySelector(".crusor");
         curs.style.transform="scale(1,1)"
    },100)

    })

   
}

crusorchpata();

function movepointer(xscale,yscale){
    var crusor=document.querySelector(".crusor")
    window.addEventListener("mousemove",function(val){
        crusor.style.left=val.x+"px";
          crusor.style.top=val.y+"px";
          crusor.style.transform=`scale(${xscale},${yscale})`
    })
}
movepointer();

function fristpageanim(){
    var tlm=gsap.timeline();

    tlm.from(".nav",{
        y:-20,
        duration:0.9,
        opacity:0,
        ease: "expo.inOut",
    })

   tlm.to(".boundingelm", {
    y:-1,
  duration: 1,
  Stagger:.2,
ease: "expo.inOut",
});

  tlm.from(".footer", {
    y:-10,
  duration: 1,
  Stagger:.2,
  opacity:0,
ease: "expo.inOut",
});
}

fristpageanim();
// Inicialização do Lenis Smooth Scroll com peso e suavidade premium (Inércia Buttery Smooth)
const lenis = new Lenis({
    duration: 1.6, // Duração de 1.6s para um scroll super deslizante e luxuoso
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Curva de aceleração gradual
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.05, // Peso confortável na rolagem do mouse
    touchMultiplier: 1.5,
    infinite: false
});

// Sincroniza o scroll do Lenis com o GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

// Loop nativo requestAnimationFrame para máxima suavidade no cálculo de inércia do Lenis
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
// ------------------------------------------
swiper = () => {
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: "auto",
        loop: true,
        spaceBetween: 100,
        allowTouchMove: true,
        speed: 8000,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        freeMode: {
            enabled: true,
            momentum: false,
        }
    });
}
swiper();
// ------------------------------------------
h1 = () => {
    var h1s = document.querySelectorAll('.cntpart1 h1');
    var p = document.querySelector('.cntpart1 p');
    var img = document.querySelector('.cntpart2');

    // h1s.addEventListener("click",function(){
    //     h1s.style.borderLeft = '6px solid orangered';
    //     h1s.style.color = 'lightgray';
    // })

    h1s.forEach(function (h1) {

        var text = h1.getAttribute("data-text")
        var image = h1.getAttribute("data-src")

        h1.addEventListener('click', function () {
            p.textContent = text;
            img.style.backgroundImage = `url(${image})`
        });
    });
}
h1();
// --------------------------------------------
page4 = () => {
    var elemC = document.querySelector("#elem-container")
    var fixed = document.querySelector("#fixed")
    elemC.addEventListener("mouseenter", function () {
        fixed.style.display = "flex"
    })
    elemC.addEventListener("mouseleave", function () {
        fixed.style.display = "none"
    })

    var elems = document.querySelectorAll(".elem")
    elems.forEach(function (e) {
        e.addEventListener("mouseenter", function () {
            var image = e.getAttribute("data-image")
            fixed.style.backgroundImage = `url(${image})`
        })
    })
}

if (window.innerWidth > 768) { // 768px is a common breakpoint for mobile devices
    page4();
}

// -------------------------------------------------------

menu = ()=> {
    var menu = document.querySelector("nav h3")
    var full = document.querySelector("#full-scr")
    var navimg = document.querySelector(".logo-container")
    var close = document.querySelector("#close")
    menu.addEventListener("click", function () {
            full.style.top = 0
            full.style.opacity = 1
            navimg.style.opacity = 0
    })

    close.addEventListener("click", function(){
        full.style.top = "-100%"
        full.style.opacity = 0
        navimg.style.opacity = 1
    })

    var fullLinks = document.querySelectorAll("#full-scr a");
    fullLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            full.style.top = "-100%"
            full.style.opacity = 0
            navimg.style.opacity = 1
        });
    });
}
menu();
// --------------------------------------------------------

loader = () => {
    var loader = document.querySelector("#loader");
    var tl = gsap.timeline();
    
    // Anima a saída do loader com suavidade
    tl.to(loader, {
        top: "-100%",
        duration: 1.2,
        delay: 4.0,
        ease: "power4.inOut",
        onComplete: () => {
            loader.style.display = "none";
        }
    });
    
    // Zoom out da imagem 8k da hero para entrada premium
    tl.from("#hero-bg", {
        scale: 1.2,
        opacity: 0,
        duration: 2.2,
        ease: "power4.out"
    }, "-=0.8");
    
    // Entrada deslizante do menu
    tl.from("nav", {
        y: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
    }, "-=1.8");
    
    // Revelação linha por linha do título brutalista
    tl.from(".hero-reveal-text .reveal-line span", {
        y: "100%",
        duration: 1.4,
        stagger: 0.15,
        ease: "power4.out"
    }, "-=1.8");
    
    // Entrada suave do parágrafo da hero
    tl.from(".hero-desc-text", {
        y: 40,
        opacity: 0,
        duration: 1.4,
        ease: "power4.out"
    }, "-=1.4");
    
    // Revelação elástica pop das 3 orbes laranjas
    tl.from("#hero-1, #hero-2, #hero-3", {
        scale: 0,
        opacity: 0,
        duration: 2.2,
        stagger: 0.2,
        ease: "elastic.out(1, 0.75)"
    }, "-=1.6");
}
loader();

// --------------------------------------------------------
// Efeito de Scroll Parallax e Morfose nas Orbes da Hero (Substitui o seguir o mouse)
const heroScrollAnimation = () => {
    if (document.querySelector("#page1")) {
        gsap.to("#hero-1", {
            scrollTrigger: {
                trigger: "#page1",
                start: "top top",
                end: "bottom top",
                scrub: 1.5,
            },
            y: "5vh",
            scale: 1.02,
            x: "-1vw",
            filter: "blur(40px)",
        });
        gsap.to("#hero-2", {
            scrollTrigger: {
                trigger: "#page1",
                start: "top top",
                end: "bottom top",
                scrub: 1,
            },
            y: "3vh",
            scale: 0.98,
            x: "1vw",
            filter: "blur(30px)",
        });
        gsap.to("#hero-3", {
            scrollTrigger: {
                trigger: "#page1",
                start: "top top",
                end: "bottom top",
                scrub: 2,
            },
            y: "4vh",
            scale: 1.01,
            x: "-0.5vw",
            filter: "blur(45px)",
        });
    }
};
heroScrollAnimation();

// --------------------------------------------------------
// Interatividade com o Mouse na Orbe Gooey (Page 2)
const gooeyInteraction = () => {
    const page2 = document.querySelector("#page2");
    const gooeyshape = document.querySelector("#gooeyshape");

    if (page2 && gooeyshape) {
        let xTo = gsap.quickTo(gooeyshape, "x", { duration: 1.6, ease: "power3.out" }),
            yTo = gsap.quickTo(gooeyshape, "y", { duration: 1.6, ease: "power3.out" });

        page2.addEventListener("mousemove", (details) => {
            const bounds = page2.getBoundingClientRect();
            const mouseX = details.clientX - bounds.left;
            const mouseY = details.clientY - bounds.top;

            // Posição de repouso padrão do CSS: left 30% e top 55%
            const restingX = bounds.width * 0.3;
            const restingY = bounds.height * 0.55;

            // Atração magnética forte (85% da distância ao cursor)
            xTo((mouseX - restingX) * 0.85);
            yTo((mouseY - restingY) * 0.85);
        });

        page2.addEventListener("mouseleave", () => {
            xTo(0);
            yTo(0);
        });
    }
};
gooeyInteraction();

// --------------------------------------------------------
// Scroll Reveal Geral (GSAP ScrollTrigger + Lenis)
const initScrollReveal = () => {
    // 1. Revelação de Texto por Palavras (Split-Text Reveal)
    const textElements = document.querySelectorAll(".scroll-reveal-text");
    textElements.forEach(el => {
        const words = el.innerText.split(" ");
        el.innerHTML = words.map(word => `<span class="word-wrap"><span class="word">${word}</span></span>`).join(" ");
        
        const wordSpans = el.querySelectorAll(".word");
        
        gsap.to(wordSpans, {
            y: 0,
            duration: 1.2,
            stagger: 0.02,
            ease: "power4.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // 2. Revelação da Imagem "About" (Page 2)
    if (document.querySelector("#bpart img")) {
        gsap.from("#bpart img", {
            y: 80,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: "#bpart",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    }

    // 3. Revelação dos Elementos do Portfólio (Page 3)
    if (document.querySelector("#elem-container")) {
        gsap.from(".elem", {
            y: 80,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
                trigger: "#elem-container",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    }

    // 4. Revelação da Seção Criação/Estratégia (Page 4)
    if (document.querySelector("#cnt2")) {
        gsap.from(".cntpart1 h1", {
            x: -80,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
                trigger: "#cnt2",
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        });

        gsap.from(".cntpart1 p", {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: "#cnt2",
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        });

        gsap.from(".cntpart2", {
            scale: 1.15,
            opacity: 0,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
                trigger: "#cnt2",
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        });
    }

    // 5. Revelação dos Elementos do Swiper (Page 5)
    if (document.querySelector("#page5")) {
        gsap.from(".swiper-slide", {
            y: 80,
            opacity: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: "#page5",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    }
};

// Inicializa a revelação após garantir o carregamento
window.addEventListener("DOMContentLoaded", () => {
    initScrollReveal();
    
    // Manipulador do formulário de newsletter
    const newsletterForm = document.querySelector("#newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector("input[type=email]");
            if (emailInput && emailInput.value) {
                alert(`Inscrição realizada com sucesso para: ${emailInput.value}!`);
                newsletterForm.reset();
            }
        });
    }
});

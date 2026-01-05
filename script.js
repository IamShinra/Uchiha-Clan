
function locomotiveAnimations() {
    gsap.registerPlugin(ScrollTrigger);


const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
locoScroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, 
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});

ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
ScrollTrigger.refresh();

}

locomotiveAnimations();


function navbarAnimation() {
    gsap.to("#nav-part1 svg", {
        transform: "translateY(-100%)",
        scrollTrigger: {
            trigger: "#page1",
            scroller: "#main",
            start: "top 0%",
            end: "top -5%",
            scrub: true,
        }
    })
    gsap.to("#nav-part2 #links", {
        transform: "translateY(-100%)",
        opacity: 0,
        scrollTrigger: {
            trigger: "#page1",
            scroller: "#main",
            start: "top 0",
            end: "top -5%",
            scrub: true,
        }
    })
}

navbarAnimation();



function videoconAnimation() {
    let videocon = document.querySelector("#video-container");
    let playbtn = document.querySelector("#play");

    videocon.addEventListener("mouseenter", function () {
        gsap.to(playbtn, {
            scale: 1,
            opacity: 1
        })
    })

    videocon.addEventListener("mouseleave", function () {
        gsap.to(playbtn, {
            scale: 0,
            opacity: 0
        })
    })
    videocon.addEventListener("mousemove", function (dets) {
        gsap.to(playbtn, {
            left: dets.x - 85,
            top: dets.y - 80,

        })
    })
}

videoconAnimation();

function loadingAnimation() {

    gsap.from("#page1 h1", {
        y: 10,
        opacity: 0.5,
        duration: 0.5,
        stagger: 0.2,
        delay: 0.3
    });
}

loadingAnimation();

function textRevealAnimation() {
  
    gsap.from("#page1 h1", {
        y: 100,
        opacity: 0,
        duration: 0.9,
        stagger: 0.3,
        scrollTrigger: {
            trigger: "#page1",
            scroller: "#main",
            start: "top 60%",
            // end: "top 20%",
            toggleActions: "play none none reverse"
        }
    });


    gsap.from("#page2 .elem", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        scrollTrigger: {
            trigger: "#page2",
            scroller: "#main",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });


    gsap.from("#moto h2", {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#moto",
            scroller: "#main",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    gsap.from("#moto .para p, #moto .para a", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        delay: 0.3,
        scrollTrigger: {
            trigger: "#moto",
            scroller: "#main",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });


    gsap.from("#page3 .child", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
            trigger: "#page3",
            scroller: "#main",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });


    gsap.from("#thankyou h2", {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#thankyou",
            scroller: "#main",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    gsap.from("#thankyou button, #thankyou p", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        delay: 0.3,
        scrollTrigger: {
            trigger: "#thankyou",
            scroller: "#main",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });


    gsap.from("#impact-para h2", {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#impact",
            scroller: "#main",
            start: "top 70%",
            toggleActions: "play none none reverse"
        }
    });

    gsap.from("#impact-para p, #impact-para a", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        delay: 0.3,
        scrollTrigger: {
            trigger: "#impact",
            scroller: "#main",
            start: "top 70%",
            toggleActions: "play none none reverse"
        }
    });


    gsap.from("#footer > div", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
            trigger: "#page5",
            scroller: "#main",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    gsap.from("#footer-info p", {
        y: 30,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#page5",
            scroller: "#main",
            start: "top 70%",
            toggleActions: "play none none reverse"
        }
    });
}

textRevealAnimation();

function videoContainerAnimation() {

    gsap.from("#main > #video-container", {
        scale: 0.95,
        opacity: 0,
        duration: 1.5,
        scrollTrigger: {
            trigger: "#main > #video-container",
            scroller: "#main",
            start: "top 90%",
            toggleActions: "play none none reverse",

        }
    });


    gsap.from("#page1 #video-container", {
        scale: 0.95,
        opacity: 0,
        duration: 1.5,
        scrollTrigger: {
            trigger: "#page1 #video-container",
            scroller: "#main",
            start: "top 90%",
            toggleActions: "play none none reverse"
        }
    });
}

videoContainerAnimation();

function cursorAnimation() {
    document.addEventListener("mousemove", function (dets) {
        gsap.to("#cursor", {
            left: dets.x,
            top: dets.y,
        })
    })

    document.querySelectorAll(".child").forEach(function (elem) {
        elem.addEventListener("mouseenter", function () {
            const cursor = document.querySelector("#cursor");
            const bgColor = elem.getAttribute("data-color");

            gsap.to(cursor, {
                backgroundColor: bgColor,
                transform: 'translate(-50%,-50%) scale(1)'
            });

        });
        elem.addEventListener("mouseleave", function () {
            const cursor = document.querySelector("#cursor");

            gsap.to(cursor, {
                backgroundColor: 'transparent',
                transform: 'translate(-50%,-50%) scale(0)'
            });
        });
    })
}

cursorAnimation();

function lazyLoadVideos() {

    const videos = document.querySelectorAll('video');
    
    videos.forEach(video => {

        video.pause();
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
          
                    const videoElement = entry.target;
                    
                    videoElement.play().catch(e => {
                        console.log("Autoplay prevented for:", videoElement.src);
                    });
                    

                    videoElement.classList.add('video-loaded');
                } else {
              
                    const videoElement = entry.target;
                    videoElement.pause();
                }
            });
        }, {
            root: null,
            rootMargin: '50px', 
            threshold: 0.1 
        });
        
        observer.observe(video);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        lazyLoadVideos();
    }, 500);
});

window.addEventListener('resize', function() {
    lazyLoadVideos();
});
// ==========================
// Smooth Scroll
// ==========================

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});


// ==========================
// Navbar Background on Scroll
// ==========================

window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>80){

        header.style.background="#0d3b66";
        header.style.transition="0.4s";

    }

    else{

        header.style.background="rgba(0,0,0,.45)";

    }

});


// ==========================
// Hero Fade Animation
// ==========================

window.addEventListener("load",()=>{

    const hero=document.querySelector(".overlay");

    hero.style.opacity="0";

    setTimeout(()=>{

        hero.style.transition="1.5s";
        hero.style.opacity="1";

    },300);

});


// ==========================
// Animated Counter
// ==========================

const counters=document.querySelectorAll(".stat-box h2");

counters.forEach(counter=>{

    const updateCounter=()=>{

        const target=counter.innerText.replace("+","").replace("/7","");

        const value=+target;

        let count=0;

        const increment=value/100;

        const interval=setInterval(()=>{

            count+=increment;

            if(count>=value){

                counter.innerText=value+"+";

                clearInterval(interval);

            }

            else{

                counter.innerText=Math.floor(count)+"+";

            }

        },20);

    }

    updateCounter();

});


// ==========================
// Property Button
// ==========================

document.querySelectorAll(".property-card button").forEach(button=>{

    button.addEventListener("click",()=>{

        alert("📞 Contact Shiv Shambho Properties\n\nPhone : +91 7276749570\n\nWhatsApp us for complete property details.");

    });

});


// ==========================
// Search Button
// ==========================

const searchButton=document.querySelector(".search-box button");

searchButton.addEventListener("click",()=>{

    alert("Search feature will be available soon.\n\nPlease call us for latest properties.");

});


// ==========================
// Reveal Animation
// ==========================

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(".service-card,.property-card,.testimonial,.gallery img,.stat-box").forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});


// ==========================
// Floating WhatsApp Animation
// ==========================

const whatsapp=document.querySelector(".floating-whatsapp");

setInterval(()=>{

    whatsapp.style.transform="scale(1.15)";

    setTimeout(()=>{

        whatsapp.style.transform="scale(1)";

    },500);

},2000);


// ==========================
// Back To Top Button
// ==========================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.className="top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};
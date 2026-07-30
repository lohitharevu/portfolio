
emailjs.init({
    publicKey: "R9WVNVriszf5iQDVY"
});





const typingText =
    document.getElementById("typing-text");

const role =
    "Machine Learning Explorer";

let charIndex = 0;

let isDeleting = false;


function typeMachineLearningExplorer() {

    if (!isDeleting) {

        typingText.textContent =
            role.substring(
                0,
                charIndex + 1
            );

        charIndex++;

    }

    else {

        typingText.textContent =
            role.substring(
                0,
                charIndex - 1
            );

        charIndex--;

    }


    let typingSpeed = 120;


    if (
        !isDeleting &&
        charIndex === role.length
    ) {

        typingSpeed = 2000;

        isDeleting = true;

    }


    else if (
        isDeleting &&
        charIndex === 0
    ) {

        typingSpeed = 700;

        isDeleting = false;

    }


    setTimeout(
        typeMachineLearningExplorer,
        typingSpeed
    );

}


typeMachineLearningExplorer();





const menuBtn =
    document.getElementById("menu-btn");

const navMenu =
    document.getElementById("nav-menu");


if (menuBtn && navMenu) {

    menuBtn.addEventListener(
        "click",
        function () {

            navMenu.classList.toggle(
                "active"
            );

        }
    );

}





const navLinks =
    document.querySelectorAll(".nav-link");


navLinks.forEach(
    function (link) {

        link.addEventListener(
            "click",
            function () {

                navMenu.classList.remove(
                    "active"
                );

            }
        );

    }
);





const navbar =
    document.querySelector(".navbar");


window.addEventListener(
    "scroll",
    function () {

        if (
            window.scrollY > 50
        ) {

            navbar.classList.add(
                "scrolled"
            );

        }

        else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    }
);





const sections =
    document.querySelectorAll("section");


window.addEventListener(
    "scroll",
    function () {

        let current = "";


        sections.forEach(
            function (section) {

                const sectionTop =
                    section.offsetTop - 150;


                if (
                    window.scrollY >=
                    sectionTop
                ) {

                    current =
                        section.getAttribute("id");

                }

            }
        );


        navLinks.forEach(
            function (link) {

                link.classList.remove(
                    "active"
                );


                if (
                    link.getAttribute("href") ===
                    "#" + current
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            }
        );

    }
);





const sectionTitles =
    document.querySelectorAll(
        ".section-title"
    );


sectionTitles.forEach(
    function (title) {

        title.classList.add(
            "reveal-title"
        );

    }
);




const aboutText =
    document.querySelector(
        ".about-text"
    );


if (aboutText) {

    aboutText.classList.add(
        "reveal-left"
    );

}





const skills =
    document.querySelector(
        ".skills"
    );


if (skills) {

    skills.classList.add(
        "reveal-right"
    );

}


const skillCards =
    document.querySelectorAll(
        ".skill-card"
    );


skillCards.forEach(
    function (card, index) {

        card.classList.add(
            "reveal-card"
        );

        card.style.setProperty(
            "--delay",
            `${index * 0.08}s`
        );

    }
);





const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


projectCards.forEach(
    function (card, index) {

        card.classList.add(
            "reveal-card"
        );

        card.style.setProperty(
            "--delay",
            `${index * 0.15}s`
        );

    }
);





const socialCards =
    document.querySelectorAll(
        ".social-card"
    );


socialCards.forEach(
    function (card, index) {

        card.classList.add(
            "reveal-card"
        );

        card.style.setProperty(
            "--delay",
            `${index * 0.15}s`
        );

    }
);





const aboutInfo =
    document.querySelector(
        ".about-info"
    );





const contactInfo =
    document.querySelector(
        ".contact-info"
    );


if (contactInfo) {

    contactInfo.classList.add(
        "reveal-left"
    );

}


const contactForm =
    document.querySelector(
        ".contact-form"
    );


if (contactForm) {

    contactForm.classList.add(
        "reveal-right"
    );

}





const animatedElements =
    document.querySelectorAll(
        ".reveal, " +
        ".reveal-left, " +
        ".reveal-right, " +
        ".reveal-scale, " +
        ".reveal-card, " +
        ".reveal-title"
    );


const observerOptions = {

    threshold: 0.15,

    rootMargin:
        "0px 0px -80px 0px"

};


const revealObserver =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(
                function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "show"
                        );


                        

                        if (
                            entry.target ===
                            aboutInfo
                        ) {

                            aboutInfo.classList.add(
                                "revealed"
                            );

                        }

                    }

                    else {


                        entry.target.classList.remove(
                            "show"
                        );

                    }

                }
            );

        },
        observerOptions
    );



animatedElements.forEach(
    function (element) {

        revealObserver.observe(
            element
        );

    }
);





if (aboutInfo) {

    revealObserver.observe(
        aboutInfo
    );

}





const contactFormElement =
    document.getElementById(
        "contact-form"
    );


if (contactFormElement) {

    contactFormElement.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const submitButton =
                contactFormElement.querySelector(
                    "button"
                );


            submitButton.innerHTML =
                'Sending... ' +
                '<i class="fas fa-spinner fa-spin"></i>';


            submitButton.disabled =
                true;


            emailjs.sendForm(

                "service_uz0a95s",

                "template_u0ghe1j",

                contactFormElement

            )


            .then(
                function () {

                    alert(
                        "Message sent successfully! Thank you for contacting me."
                    );


                    contactFormElement.reset();


                    submitButton.innerHTML =
                        'Send Message ' +
                        '<i class="fas fa-paper-plane"></i>';


                    submitButton.disabled =
                        false;

                }
            )


            .catch(
                function (error) {

                    console.error(
                        "EmailJS Error:",
                        error
                    );


                    alert(
                        "Unable to send the message. Please try again."
                    );


                    submitButton.innerHTML =
                        'Send Message ' +
                        '<i class="fas fa-paper-plane"></i>';


                    submitButton.disabled =
                        false;

                }
            );

        }
    );

}
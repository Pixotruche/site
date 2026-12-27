// GLOBAL HTML


async function loadComponent(id, file) {
    const response = await fetch(file);

    if (!response.ok) {
        throw new Error("Impossible de charger " + file);
    }

    const html = await response.text();
    document.getElementById(id).innerHTML = html;
}

// INITIALISATION APRÈS CHARGEMENT DU HTML
async function initGlobal() {

    await loadComponent("global", "global.html");


    // TRADUCTION FR / EN

    const elements = document.querySelectorAll('[data-fr]');

    elements.forEach(element => {
        element.dataset.en = element.innerHTML;
    });

    let currentLanguage =
        new URLSearchParams(window.location.search).get("lang") || "en";

    function setLanguage(language) {
        currentLanguage = language;

        elements.forEach(element => {
            element.innerHTML = language === "fr"
                ? element.dataset.fr
                : element.dataset.en;
        });

        document.documentElement.lang = language;
    }

    window.switchLanguage = function() {
        setLanguage(currentLanguage === "en" ? "fr" : "en");
    };

    setLanguage(currentLanguage);


    // TRANSMETTRE LA LANGUE AUX AUTRES PAGES

    document.addEventListener("click", function(event) {
        const link = event.target.closest("a[href]");

        if (!link) return;

        const url = new URL(link.href, window.location.href);

        if (
            url.origin === window.location.origin &&
            url.pathname.endsWith(".html")
        ) {
            url.searchParams.set("lang", currentLanguage);
            link.href = url.href;
        }
    });


    // FOLLOWING INSECT

    const logo = document.getElementById("logoa");
    const followbox = document.getElementById("followbox");
    const body = document.getElementById("body");

    if (logo) {
        logo.addEventListener("click", function() {
            followbox?.classList.toggle("hover");
            logo.classList.toggle("hover");
            body?.classList.toggle("hover");
        });
    }

    const squares = [
        ["followb", 15],
        ["followc", 25],
        ["followd", 35],
        ["followe", 45],
        ["followf", 55],
        ["followg", 65]
    ];

    document.addEventListener("mousemove", function(event) {

        const mouseX = event.clientX;
        const mouseY = event.clientY;

        squares.forEach(([id, offset]) => {

            const square = document.getElementById(id);
            if (!square) return;

            const angle = Math.atan2(
                mouseY - square.offsetTop,
                mouseX - square.offsetLeft
            );

            square.style.transform =
                `translate(-50%, -50%) rotate(${angle}rad)`;

            const offsetX = Math.cos(angle) * offset;
            const offsetY = Math.sin(angle) * offset;

            square.style.left = `${mouseX - offsetX}px`;
            square.style.top = `${mouseY - offsetY}px`;
        });

    });


    // POPUP ABOUT

    const modal = document.getElementById("infoModal");
    const btn = document.getElementById("about");
    const closeBtn = document.querySelector(".close");

    if (modal && btn) {
        btn.onclick = function() {
            modal.style.display = "flex";
        };
    }

    if (modal && closeBtn) {
        closeBtn.onclick = function() {
            modal.style.display = "none";
        };
    }

    if (modal) {
        window.addEventListener("click", function(event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        });
    }

}


// LANCEMENT

initGlobal().catch(error => console.error(error));


// OPTION TEXTE PLUS / MOINS

window.toggleText = function(event) {
    event.preventDefault();

    const hiddenText = document.getElementById('hidden-text');
    const toggleLink = document.getElementById('toggle-text');

    if (!hiddenText || !toggleLink) return;

    if (hiddenText.style.display === 'none') {
        hiddenText.style.display = 'inline';
        toggleLink.textContent = '<- reduce';
    } else {
        hiddenText.style.display = 'none';
        toggleLink.textContent = '...more';
    }
};

          //TRADUCTION-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_- -->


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

                  function switchLanguage() {
                    setLanguage(currentLanguage === "en" ? "fr" : "en");
                  }

                  // Appliquer la langue au chargement
                  setLanguage(currentLanguage);

// Transmettre la langue aux autres pages HTML
document.addEventListener("click", function(event) {
  const link = event.target.closest("a[href]");

  if (!link) return;

  const url = new URL(link.href, window.location.href);

  // Concerne les pages HTML du site, en local comme en ligne
  if (
    url.origin === window.location.origin &&
    url.pathname.endsWith(".html")
  ) {
    url.searchParams.set("lang", currentLanguage);
    link.href = url.href;
  }
});


        //FOLLOWING INSECT-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_- -->

                    document.getElementById('logoa').addEventListener('click', function() {
                document.getElementById('followbox').classList.toggle('hover');
            });
            document.getElementById('logoa').addEventListener('click', function() {
                document.getElementById('logoa').classList.toggle('hover');
            });
            document.getElementById('logoa').addEventListener('click', function() {
                document.getElementById('body').classList.toggle('hover');
            });
        


                document.addEventListener('DOMContentLoaded', (event) => {
            // const aSquare = document.getElementById('followa');
            const bSquare = document.getElementById('followb');
            const cSquare = document.getElementById('followc');
            const dSquare = document.getElementById('followd');
            const eSquare = document.getElementById('followe');
            const fSquare = document.getElementById('followf');
            const gSquare = document.getElementById('followg'); // Nouveau bloc

            document.addEventListener('mousemove', (event) => {
                const mouseX = event.clientX;
                const mouseY = event.clientY;

            // Calculate angle between each square and the mouse
            // const angleA = Math.atan2(mouseY - aSquare.offsetTop, mouseX - aSquare.offsetLeft);
            const angleB = Math.atan2(mouseY - bSquare.offsetTop, mouseX - bSquare.offsetLeft);
            const angleC = Math.atan2(mouseY - cSquare.offsetTop, mouseX - cSquare.offsetLeft);
            const angleD = Math.atan2(mouseY - dSquare.offsetTop, mouseX - dSquare.offsetLeft);
            const angleE = Math.atan2(mouseY - eSquare.offsetTop, mouseX - eSquare.offsetLeft);
            const angleF = Math.atan2(mouseY - fSquare.offsetTop, mouseX - fSquare.offsetLeft);
            const angleG = Math.atan2(mouseY - gSquare.offsetTop, mouseX - gSquare.offsetLeft); // Nouvel angle

            // Rotate squares to face the mouse
            // aSquare.style.transform = `translate(-50%, -50%) rotate(${angleA}rad)`;
            bSquare.style.transform = `translate(-50%, -50%) rotate(${angleB}rad)`;
            cSquare.style.transform = `translate(-50%, -50%) rotate(${angleC}rad)`;
            dSquare.style.transform = `translate(-50%, -50%) rotate(${angleD}rad)`;
            eSquare.style.transform = `translate(-50%, -50%) rotate(${angleE}rad)`;
            fSquare.style.transform = `translate(-50%, -50%) rotate(${angleF}rad)`;
            gSquare.style.transform = `translate(-50%, -50%) rotate(${angleG}rad)`; // Nouvelle transformation
            
            // Position squares at the mouse position with different offsets
            // aSquare.style.left = `${mouseX}px`;
            // aSquare.style.top = `${mouseY}px`;
            
            const bOffsetX = Math.cos(angleB) * 15; // Ajuster l'offset pour un espacement de 7px
            const bOffsetY = Math.sin(angleB) * 15; // Ajuster l'offset pour un espacement de 7px
            bSquare.style.left = `${mouseX - bOffsetX}px`;
            bSquare.style.top = `${mouseY - bOffsetY}px`;

            const cOffsetX = Math.cos(angleC) * 25; // Ajuster l'offset pour un espacement de 7px
            const cOffsetY = Math.sin(angleC) * 25; // Ajuster l'offset pour un espacement de 7px
            cSquare.style.left = `${mouseX - cOffsetX}px`;
            cSquare.style.top = `${mouseY - cOffsetY}px`;

            const dOffsetX = Math.cos(angleD) * 35; // Ajuster l'offset pour un espacement de 7px
            const dOffsetY = Math.sin(angleD) * 35; // Ajuster l'offset pour un espacement de 7px
            dSquare.style.left = `${mouseX - dOffsetX}px`;
            dSquare.style.top = `${mouseY - dOffsetY}px`;

            const eOffsetX = Math.cos(angleE) * 45; // Ajuster l'offset pour un espacement de 7px
            const eOffsetY = Math.sin(angleE) * 45; // Ajuster l'offset pour un espacement de 7px
            eSquare.style.left = `${mouseX - eOffsetX}px`;
            eSquare.style.top = `${mouseY - eOffsetY}px`;

            const fOffsetX = Math.cos(angleF) * 55; // Ajuster l'offset pour un espacement de 7px
            const fOffsetY = Math.sin(angleF) * 55; // Ajuster l'offset pour un espacement de 7px
            fSquare.style.left = `${mouseX - fOffsetX}px`;
            fSquare.style.top = `${mouseY - fOffsetY}px`;

            const gOffsetX = Math.cos(angleG) * 65; // Ajuster l'offset pour un espacement de 7px
            const gOffsetY = Math.sin(angleG) * 65; // Ajuster l'offset pour un espacement de 7px
            gSquare.style.left = `${mouseX - gOffsetX}px`;
            gSquare.style.top = `${mouseY - gOffsetY}px`;
           });
           });



        //POPUP-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_- -->

        // Récupération des éléments
        const modal = document.getElementById("infoModal");
        const btn = document.getElementById("about");
        const closeBtn = document.querySelector(".close");

        // Afficher la modale au clic
        btn.onclick = function() {
            modal.style.display = "flex";
        }

        // Fermer la modale au clic sur (x)
        closeBtn.onclick = function() {
            modal.style.display = "none";
        }

        // Fermer la modale si on clique en dehors
        window.onclick = function(event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        }


        //option text "plus"-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_- -->

        function toggleText(event) {
          event.preventDefault();
          const hiddenText = document.getElementById('hidden-text');
          const toggleLink = document.getElementById('toggle-text');
          if (hiddenText.style.display === 'none') {
            hiddenText.style.display = 'inline';
            toggleLink.textContent = '<- reduce';
          } else {
            hiddenText.style.display = 'none';
            toggleLink.textContent = '...more';
          }
        }
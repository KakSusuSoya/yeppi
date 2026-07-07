document.addEventListener("DOMContentLoaded", function () {
    // 1. Grab all elements marked with the scroll-reveal class
    const revealElements = document.querySelectorAll(".scroll-reveal");

    const appearanceOptions = {
        threshold: 0.15, // Triggers animation when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Slight offset so it feels dynamic
    };

    const observer = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the .active class to kickstart the CSS animation transition
                entry.target.classList.add("active");
                // Stop tracking once it has faded in so it stays locked elegantly
                observer.unobserve(entry.target);
            }
        });
    }, appearanceOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });
});

document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. MULTI-CATEGORY FILTER ENGINE ---
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", function() {
            // Remove the highlight indicator style from the old active button
            filterButtons.forEach(btn => btn.classList.remove("active"));
            // Set highlight indicator onto the clicked button
            this.classList.add("active");

            const selectedCategory = this.getAttribute("data-target");

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute("data-category");
                
                // Show only the 3 matching project boxes, hide everything else completely
                if (cardCategory === selectedCategory) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });


    // --- 2. GLOBAL LIGHTBOX IMAGE MODAL LOGIC ---
    const lightboxModal = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxTargetImg");
    const closeLightboxBtn = document.getElementById("closeLightbox");

    // Event delegation: listens for clicks on any present or future thumbnail images smoothly
    document.addEventListener("click", function (e) {
        if (e.target && e.target.classList.contains("project-thumb")) {
            lightboxImg.src = e.target.src; // Clones image link source target
            lightboxModal.classList.add("open"); // Pops up window frame overlay
            document.body.style.overflow = "hidden"; // Disables background window scrolling page leaks
        }
    });

    // Close window trigger button click assignment
    if (closeLightboxBtn) {
        closeLightboxBtn.addEventListener("click", function() {
            lightboxModal.classList.remove("open");
            document.body.style.overflow = "auto";
        });
    }

    // Close window if clicking out onto dark space area limits
    if (lightboxModal) {
        lightboxModal.addEventListener("click", function(e) {
            if (e.target === lightboxModal) {
                lightboxModal.classList.remove("open");
                document.body.style.overflow = "auto";
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    
    // --- SCRIPT 1: INTERAKTIF SOFTWARE SLIDER ---
    const track = document.querySelector('.software-track');
    const cards = document.querySelectorAll('.software-card');
    const prevBtn = document.querySelector('.prev-arrow');
    const nextBtn = document.querySelector('.next-arrow');
    
    let currentIndex = 2; // Default focus ke Blender (Card ke-3)

    function updateSlider() {
        if (!track || cards.length === 0) return;
        cards.forEach((card, index) => {
            card.classList.remove('active');
            if (index === currentIndex) {
                card.classList.add('active');
            }
        });
        
        // Geser track agar card aktif selalu berada pas di tengah viewport
        const cardWidth = cards[0].offsetWidth + 32; // lebar box + gap 2rem
        const viewport = document.querySelector('.software-slider-viewport');
        if (!viewport) return;
        const viewportWidth = viewport.offsetWidth;
        const offsetPosition = (viewportWidth / 2) - (cardWidth / 2) - (currentIndex * cardWidth);
        
        track.style.transform = `translateX(${offsetPosition}px)`;
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentIndex < cards.length - 1) {
                currentIndex++;
                updateSlider();
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateSlider();
            }
        });
    }

    window.addEventListener("load", updateSlider);
    window.addEventListener("resize", updateSlider);


    // --- SCRIPT 2: ANIMASI LEVEL FILLING LANGUAGES ON SCROLL ---
    const progressFills = document.querySelectorAll('.progress-fill');
    
    const observerOptions = {
        root: null,
        threshold: 0.1
    };

    const fillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.getAttribute('data-level');
                entry.target.style.width = targetWidth;
                observer.unobserve(entry.target); // Hanya animasi sekali saja
            }
        });
    }, observerOptions);

    progressFills.forEach(fill => fillObserver.observe(fill));
});

document.addEventListener('DOMContentLoaded', () => {
    const assistiveTouch = document.getElementById('assistiveTouch');
    const mainTrigger = document.querySelector('.assistive-main-trigger');
    const menuLinks = document.querySelectorAll('.menu-item');

    if (assistiveTouch && mainTrigger) {
        // 1. Logika Memunculkan Tombol saat scroll melewati 300px
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                assistiveTouch.classList.add('visible');
            } else {
                assistiveTouch.classList.remove('visible');
                assistiveTouch.classList.remove('open'); // Otomatis tutup menu jika kembali ke atas
            }
        });

        // 2. Logika Buka/Tutup Menu saat tombol utama di-klik
        mainTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            assistiveTouch.classList.toggle('open');
        });

        // 3. Tutup menu jika salah satu link di-klik
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                assistiveTouch.classList.remove('open');
            });
        });

        // 4. Tutup menu jika pengguna mengklik di area luar menu
        document.addEventListener('click', (e) => {
            if (!assistiveTouch.contains(e.target)) {
                assistiveTouch.classList.remove('open');
            }
        });
    }
});

// 5. Fungsi khusus untuk smooth scroll Back To Top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // WORK DATABASE (Supports YouTube Video IDs & PDF Document Paths)
    // ==========================================================================
    const projectData = {
        illustration: [
            { name: "Alien Art 1", imgSrc: "img/main/ill1.png" },
            { name: "ISOMETRIC", imgSrc: "img/main/ill2.png" },
            { name: "ZUS", imgSrc: "img/main/ill3.png" },
            { name: "ZUS", imgSrc: "img/main/ill4.png" },
            { name: "ZUS", imgSrc: "img/main/ill5.png" },
            // ---> STEP 1: Added linkUrl property here <---
            { name: "BEARABLE BEHANCE (LINK)", imgSrc: "img/main/ill6.png", linkUrl: "https://www.behance.net/gallery/231758329/BRANDING-IDENTITY-BEARABLE" },
            { name: "CANDLEVANE LOGO", imgSrc: "img/main/ill7.png" },
            { name: "ALIEN", imgSrc: "img/main/ill8.png" },
            { name: "GOGO JUICE LOGO", imgSrc: "img/main/ill9.png" },
   
        ],
        animation: [
            { name: "CUTSCENE", imgSrc: "img/main/ve1.png", youtubeId: "toyW-fyRADA" },
            { name: "YOU LOST!", imgSrc: "img/main/lost.jpg", youtubeId: "_ypN1tCb8xo" },
            { name: "ALIEN", imgSrc: "img/main/alien.jpg", youtubeId: "J93o7ylM14g" },
            { name: "3DS MAX", imgSrc: "img/main/3ds.jpg", youtubeId: "t4_LH6dXEhg"  },
            { name: "SPLASH SCREEN", imgSrc: "img/main/splash.jpg", youtubeId: "ZrNBPxDAGTI"},
            { name: "WALKCYCLE", imgSrc: "img/main/walk.jpg", youtubeId: "yb4ApDLiRaE" },
			{ name: "ZUS", imgSrc: "img/main/zz.png", youtubeId: "jYU8U5Pz6Zg" },
			
        ],
        
        video: [
            { name: "CANDLEVANE TRAILER", imgSrc: "img/main/ve1.png", youtubeId: "toyW-fyRADA" },
            { name: "SNAPS", imgSrc: "img/main/snaps.jpg", youtubeId: "6JzTXboexUQ" },
            { name: "TRAVEL", imgSrc: "img/main/travel.jpg", youtubeId: "Qs34o5zByCI" },
           
        ],
        script: [
            { name: "Zus Coffee Script", imgSrc: "img/main/zuscover.jpg", pdfSrc: "img/main/zus.pdf" },
            { name: "What is MC112?", imgSrc: "img/main/mccover.jpg ", pdfSrc: "img/main/MC112.pdf" },
            { name: "Unspoken Rules", imgSrc: "img/main/unspkoen.jpg", pdfSrc: "img/main/unspkoen.pdf"},
           
        ],
        graphic: [
            { name: "FELIX", imgSrc: "img/main/gd1.jpg" },
            { name: "HWACHAE", imgSrc: "img/main/gd2.png" },
            { name: "BEARABLE 1", imgSrc: "img/main/gd3.png" },
            { name: "YAZOO", imgSrc: "img/main/gd4.jpg" },
            { name: "CANDLEVANE MERCH", imgSrc: "img/main/gd5.png" },
            { name: "BEARABLE BEHANCE (LINK)", imgSrc: "img/main/gd6.png", linkUrl: "https://www.behance.net/gallery/231758329/BRANDING-IDENTITY-BEARABLE" },
            { name: "BEARABLE 2", imgSrc: "img/main/gd7.png" },
            { name: "BEARABLE 3", imgSrc: "img/main/gd8.png" },
        ],
        photography: [
            { name: "FLOWER (DSLR) ", imgSrc: "img/main/p1.png" },
            { name: "FLOWER (DSLR)", imgSrc: "img/main/p2.jpg" },
            { name: "RANDOM (DSLR) ", imgSrc: "img/main/p3.png" },
            { name: "MOFUSAND (DSLR)", imgSrc: "img/main/p4.png" },
            { name: "BOOK (DSLR)", imgSrc: "img/main/p5.jpg" },
            { name: "GRADUATION (DSLR)", imgSrc: "img/main/p6.jpg" },
            { name: "CAT (DSLR)", imgSrc: "img/main/p7.jpg" },
            { name: "SCHOOL GRADUATION (DSLR)", imgSrc: "img/main/p8.jpg" },
            { name: "MODELLING (DSLR)", imgSrc: "img/main/p9.jpg" },
            { name: "RANDOM (DSLR)", imgSrc: "img/main/p10.jpg" },
            { name: "SWEETYMUCH (DSLR)", imgSrc: "img/main/p11.jpg" },
            { name: "SWEETYMUCH 2 (DSLR)", imgSrc: "img/main/p12.jpg" }
        ]
    };

    
    const projectsGrid = document.getElementById('projectsGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Lightbox Interface Handles
    const lightbox = document.getElementById('lightboxPortal');
    const closeBtn = document.querySelector('.lightbox-close');
    const mediaWrapper = document.getElementById('lightboxMediaWrapper');

    // ==========================================================================
    // CORE LAYOUT GENERATION FUNCTION
    // ==========================================================================
    function displayCategoryWorks(category) {
        if (!projectsGrid) return;
        projectsGrid.style.opacity = '0';
        projectsGrid.style.transform = 'translateY(10px)';

        setTimeout(() => {
            projectsGrid.innerHTML = ''; 

            const selectedWorks = projectData[category] || [];

            selectedWorks.forEach(work => {
                const card = document.createElement('div');
                card.className = 'project-card';
                
                const finalImgSrc = work.imgSrc || "img/project page img/placeholder.png";
                
                // ---> STEP 2: Process if linkUrl field is available <---
                const nameDisplay = work.linkUrl 
                    ? `<a href="${work.linkUrl}" target="_blank" rel="noopener noreferrer" class="project-link-anchor">${work.name}</a>`
                    : work.name;

                card.innerHTML = `
                    <div class="card-inner">
                        <img src="${finalImgSrc}" alt="${work.name}" class="project-img">
                    </div>
                    <div class="project-name">${nameDisplay}</div>
                `;

                // Modal Click Event Router
                const innerBox = card.querySelector('.card-inner');
                innerBox.addEventListener('click', () => {
                    if (!lightbox || !mediaWrapper) return;
                    lightbox.style.display = 'flex';
                    
                    let finalEmbedUrl = "";
                    const ytLink = work.youtubeId || "";
                    const pdfLink = work.pdfSrc || "";

                    if (ytLink.includes("youtube.com/watch?v=")) {
                        const videoId = ytLink.split("v=")[1].split("&")[0];
                        finalEmbedUrl = `https://www.youtube.com/embed/${videoId}`;
                    } else if (ytLink.includes("youtu.be/")) {
                        const videoId = ytLink.split("youtu.be/")[1].split("?")[0];
                        finalEmbedUrl = `https://www.youtube.com/embed/${videoId}`;
                    } else if (ytLink.trim() !== "") {
                        finalEmbedUrl = `https://www.youtube.com/embed/${ytLink}`;
                    }

                    if (finalEmbedUrl !== "") {
                        mediaWrapper.innerHTML = `
                            <div class="video-container" style="width: 100%; max-width: 850px; aspect-ratio: 16/9; margin: 0 auto; background: #000;">
                                <iframe class="lightbox-video" 
                                        src="${finalEmbedUrl}?rel=0" 
                                        style="width: 100%; height: 100%; display: block;"
                                        frameborder="0" 
                                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                        allowfullscreen>
                                </iframe>
                            </div>`;
                            
                    } else if (pdfLink !== "") {
                        mediaWrapper.innerHTML = `
                            <div class="pdf-container" style="width: 100%; max-width: 850px; height: 75vh; margin: 0 auto; background: #fff; border-radius: 8px; overflow: hidden;">
                                <iframe src="${pdfLink}" style="width: 100%; height: 100%; display: block;" frameborder="0"></iframe>
                            </div>`;
                            
                    } else {
                        mediaWrapper.innerHTML = `
                            <img class="lightbox-content" id="lightboxImg" src="${finalImgSrc}" alt="${work.name}" style="max-width: 100%; max-height: 80vh; display: block; margin: 0 auto;">`;
                    }
                });

                projectsGrid.appendChild(card);
            });

            projectsGrid.style.opacity = '1';
            projectsGrid.style.transform = 'translateY(0)';
        }, 250);
    }

    // ==========================================================================
    // FILTER SELECTION LOGIC
    // ==========================================================================
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const category = button.getAttribute('data-category') || button.getAttribute('data-target');
            displayCategoryWorks(category);
        });
    });

    // ==========================================================================
    // MODAL TEARDOWN DESTRUCTOR
    // ==========================================================================
    function closeLightbox() {
        if (lightbox) lightbox.style.display = 'none';
        if (mediaWrapper) mediaWrapper.innerHTML = ''; 
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

    // Instantiation
    displayCategoryWorks('illustration');
});

function openAwardLightbox(imageSrc) {
    const modal = document.getElementById('awardLightboxModal');
    const targetImg = document.getElementById('lightboxTargetImg');
    
    if (modal && targetImg) {
        targetImg.src = imageSrc;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeAwardLightbox() {
    const modal = document.getElementById('awardLightboxModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeAwardLightbox();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const textarea = document.getElementById('message');
    if (textarea) {
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    }
});
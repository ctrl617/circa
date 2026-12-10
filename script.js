const menuToggle = document.querySelector(".menu-toggle");
const navigationMenu = document.querySelector("#menu");
const header = menuToggle.closest("header");

const closeNavigationMenu = () => {
    header.classList.remove("menu-aberto");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
};

menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    header.classList.toggle("menu-aberto", !isExpanded);
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
});

navigationMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigationMenu);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeNavigationMenu();
        menuToggle.focus();
    }
});

const desktopViewport = window.matchMedia("(min-width: 761px)");
if (typeof desktopViewport.addEventListener === "function") {
    desktopViewport.addEventListener("change", closeNavigationMenu);
} else if (typeof desktopViewport.addListener === "function") {
    desktopViewport.addListener(closeNavigationMenu);
}

const ctaCarousel = document.querySelector(".cta-carousel");

if (ctaCarousel) {
    const ctaTrack = ctaCarousel.querySelector(".cta-carousel-track");
    const ctaSlides = Array.from(ctaCarousel.querySelectorAll(".cta-carousel-slide"));
    const ctaIndicators = ctaCarousel.querySelector(".cta-carousel-indicators");
    let ctaCurrentSlide = 0;
    let ctaTimer = null;

    const showCtaSlide = (index) => {
        ctaCurrentSlide = (index + ctaSlides.length) % ctaSlides.length;
        ctaTrack.style.transform = `translateX(-${ctaCurrentSlide * 100}%)`;

        ctaIndicators.querySelectorAll("button").forEach((indicator, indicatorIndex) => {
            const isCurrent = indicatorIndex === ctaCurrentSlide;
            indicator.classList.toggle("ativo", isCurrent);
            indicator.setAttribute("aria-current", isCurrent ? "true" : "false");
        });
    };

    const startCtaCarousel = () => {
        window.clearInterval(ctaTimer);
        ctaTimer = window.setInterval(() => showCtaSlide(ctaCurrentSlide + 1), 5000);
    };

    ctaSlides.forEach((_, index) => {
        const indicator = document.createElement("button");
        indicator.type = "button";
        indicator.className = "cta-carousel-indicator";
        indicator.setAttribute("aria-label", `Mostrar banner ${index + 1}`);
        indicator.addEventListener("click", () => {
            showCtaSlide(index);
            startCtaCarousel();
        });
        ctaIndicators.appendChild(indicator);
    });

    ctaCarousel.addEventListener("mouseenter", () => window.clearInterval(ctaTimer));
    ctaCarousel.addEventListener("mouseleave", startCtaCarousel);
    ctaCarousel.addEventListener("focusin", () => window.clearInterval(ctaTimer));
    ctaCarousel.addEventListener("focusout", startCtaCarousel);

    showCtaSlide(0);
    startCtaCarousel();
}

const productDialog = document.querySelector(".product-dialog");
const productDialogTitle = productDialog.querySelector("#product-dialog-title");
const productDialogPrice = productDialog.querySelector(".product-dialog-price");
const productDialogSize = productDialog.querySelector(".product-dialog-size");
const productDialogDescription = productDialog.querySelector(".product-dialog-description");
const productDialogDetails = productDialog.querySelector(".product-dialog-details");
const productDialogGallery = productDialog.querySelector(".product-dialog-gallery");
const productDialogClose = productDialog.querySelector(".product-dialog-close");
let productDialogScrollPosition = null;

const productDetailsByName = new Map([
    ["Bermuda Upcycling", {
        title: "bermuda jeans upcycling",
        description: "além de estilosa, é uma escolha consciente e sustentável. peça única, não existe outra igual. utilizando materiais reaproveitados e transformados manualmente, cada criação é exclusiva, carregando identidade própria e propósito sustentável."
    }],
    ["Blazer Animalprint", {
        title: "casaco feminino animal print",
        description: "casaco feminino blazer alfaiataria forrado com estampa animal print. o tecido é similar a corta vento acetinado, a peça está em perfeito estado de conservação. marca ênfase plus em viscose."
    }],
    ["Boina Prada", {
        title: "boina militar vintage 1996 brasileira",
        description: "boina militar da marca prada, fabricada no brasil em 1996. peça vintage em feltro na cor verde, com acabamento em material sintético preto e customizada com um broche de camafeu dourado. item de curadoria em ótimo estado. circunferência interna: 59cm."
    }],
    ["Tênis NB 38", {
        title: "tênis new balance 9060",
        description: "tênis new balance na cor verde com detalhes em branco. usado apenas 5 vezes, em ótimo estado. possui cabedal em mesh com sobreposição em camurça e solado robusto com tecnologia abzorb para maior conforto."
    }],
    ["Jaqueta HR LA", {
        title: "jaqueta jeans hard rock cafe los angeles",
        description: "peça vintage com bordado nas costas save the planet e botões personalizados. possui desgaste natural na parte superior da gola e mangas (detalhes nas fotos), o que traz uma pegada destroyed autêntica de peça vintage. usada em bom estado. altura 63, tórax 112, manga 60."
    }],
    ["Camiseta Lacoste", {
        title: "camiseta lacoste tênis preta",
        description: "camiseta lacoste na cor preta, nova com etiqueta. possui estampa temática de tênis com traços em branco no peito e nas costas. peça versátil e confortável para o dia a dia."
    }],
    ["Calça Alfaiataria", {
        title: "calça alfaiataria upcycling pintada a mão",
        description: "calça de alfaiataria masculina, tamanho 46, em ótimo estado. peça exclusiva de upcycling, com estampa pintada à mão em xadrez colorido e detalhe de cinto feito com gravatas. modelagem reta e acabamento diferenciado. cintura 109cm, quadril 120cm, gancho 38cm, comprimento 101cm."
    }],
    ["Saia Miçangas", {
        title: "saia estampada com franjas de miçangas",
        description: "saia com estampa geométrica em tons de verde, marrom e amarelo. possui detalhe de franjas na barra de miçangas; 37cm de largura na cintura e 37cm de comprimento; possui zíper; usada 1 vez, em ótimo estado de conservação."
    }],
    ["Gorro Stussy", {
        title: "gorro stussy",
        description: "gorro na cor preta, tamanho único adulto. peça em ótimo estado, ideal para complementar seu look com estilo e conforto."
    }]
]);

productDialogClose.addEventListener("click", () => productDialog.close());
productDialog.addEventListener("click", (event) => {
    if (event.target === productDialog) productDialog.close();
});
productDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        event.preventDefault();
        productDialog.close();
    }
});
productDialog.addEventListener("close", () => {
    const scrollPosition = productDialogScrollPosition;
    productDialogScrollPosition = null;
    productDialogGallery.replaceChildren();
    requestAnimationFrame(() => {
        if (!scrollPosition) return;
        window.scrollTo({
            left: scrollPosition.x,
            top: scrollPosition.y,
            behavior: "auto"
        });
    });
});

const openProductDialog = (card, availableImages, productName, scrollPosition) => {
    const isComingSoon = Boolean(card.closest(".em-breve"));
    const price = card.querySelector("h3")?.textContent.trim() || "";
    const size = card.querySelector("p")?.textContent.trim() || "";
    const details = productDetailsByName.get(productName.normalize("NFC"));

    productDialogScrollPosition = scrollPosition || { x: window.scrollX, y: window.scrollY };
    productDialog.classList.toggle("product-dialog--gallery-only", isComingSoon);
    productDialogDetails.hidden = isComingSoon;
    if (isComingSoon) {
        productDialog.removeAttribute("aria-labelledby");
        productDialog.setAttribute("aria-label", "Imagens do produto");
    } else {
        productDialog.setAttribute("aria-labelledby", "product-dialog-title");
        productDialog.removeAttribute("aria-label");
    }
    productDialogTitle.textContent = details?.title || productName;
    productDialogPrice.textContent = price;
    productDialogPrice.hidden = !price;
    productDialogSize.textContent = size;
    productDialogSize.hidden = !size;
    productDialogDescription.textContent = details?.description || (!size ? "em breve" : "");
    productDialogDescription.hidden = !productDialogDescription.textContent;
    productDialogGallery.replaceChildren(createCarousel(availableImages, productName));
    productDialog.scrollTop = 0;
    productDialog.showModal();
    productDialogClose.focus({ preventScroll: true });
};

function createCarousel(availableImages, productName, onImageClick) {
    const carousel = document.createElement("div");
    carousel.className = "card-carousel";

    const track = document.createElement("div");
    track.className = "card-carousel-track";

    availableImages.forEach((src) => {
        const slide = document.createElement("div");
        slide.className = "card-carousel-slide";

        const image = document.createElement("img");
        image.src = src;
        image.alt = productName;

        if (onImageClick) {
            image.tabIndex = 0;
            image.setAttribute("role", "button");
            image.setAttribute("aria-label", `Ver detalhes de ${productName}`);
            let pointerScrollPosition = null;
            image.addEventListener("pointerdown", () => {
                pointerScrollPosition = { x: window.scrollX, y: window.scrollY };
            });
            image.addEventListener("click", () => {
                onImageClick(pointerScrollPosition);
                pointerScrollPosition = null;
            });
            image.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onImageClick();
                }
            });
        }

        slide.appendChild(image);
        track.appendChild(slide);
    });

    carousel.appendChild(track);

    if (availableImages.length > 1) {
        const previousButton = document.createElement("button");
        previousButton.type = "button";
        previousButton.className = "card-carousel-arrow card-carousel-arrow-prev";
        previousButton.setAttribute("aria-label", "Imagem anterior");
        previousButton.innerHTML = "&#8249;";

        const nextButton = document.createElement("button");
        nextButton.type = "button";
        nextButton.className = "card-carousel-arrow card-carousel-arrow-next";
        nextButton.setAttribute("aria-label", "Próxima imagem");
        nextButton.innerHTML = "&#8250;";

        const indicators = document.createElement("div");
        indicators.className = "card-carousel-indicators";
        indicators.setAttribute("aria-label", "Selecionar imagem do produto");

        let currentSlide = 0;
        const showSlide = (index) => {
            currentSlide = (index + availableImages.length) % availableImages.length;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;

            indicators.querySelectorAll("button").forEach((indicator, indicatorIndex) => {
                indicator.classList.toggle("ativo", indicatorIndex === currentSlide);
                indicator.setAttribute("aria-current", indicatorIndex === currentSlide ? "true" : "false");
            });
        };

        availableImages.forEach((_, index) => {
            const indicator = document.createElement("button");
            indicator.type = "button";
            indicator.className = "card-carousel-indicator";
            indicator.setAttribute("aria-label", `Mostrar imagem ${index + 1}`);
            indicator.addEventListener("click", (event) => {
                event.stopPropagation();
                showSlide(index);
            });
            indicators.appendChild(indicator);
        });

        carousel.append(previousButton, nextButton, indicators);

        previousButton.addEventListener("click", (event) => {
            event.stopPropagation();
            showSlide(currentSlide - 1);
        });

        nextButton.addEventListener("click", (event) => {
            event.stopPropagation();
            showSlide(currentSlide + 1);
        });

        carousel.setAttribute("tabindex", "0");
        carousel.setAttribute("aria-label", `Fotos de ${productName}. Use as setas do teclado para navegar.`);
        carousel.addEventListener("keydown", (event) => {
            if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
            if (event.key === "ArrowRight") showSlide(currentSlide + 1);
            if (event.target === carousel && (event.key === "Enter" || event.key === " ")) {
                event.preventDefault();
                onImageClick?.();
            }
        });

        let touchStartX = 0;
        carousel.addEventListener("touchstart", (event) => {
            touchStartX = event.changedTouches[0].clientX;
        }, { passive: true });

        carousel.addEventListener("touchend", (event) => {
            const distance = event.changedTouches[0].clientX - touchStartX;
            if (Math.abs(distance) > 45) {
                showSlide(currentSlide + (distance < 0 ? 1 : -1));
            }
        }, { passive: true });

        showSlide(0);
    }

    return carousel;
}

document.querySelectorAll(".card").forEach((card) => {
    const firstImage = card.querySelector("img");

    if (!firstImage) return;

    const firstSrc = firstImage.getAttribute("src");
    const imageMatch = firstSrc.match(/^(.*\/)(?:1)(\.(?:png|jpe?g|webp))$/i);

    if (!imageMatch) return;

    const basePath = imageMatch[1];
    const extension = imageMatch[2];

    const productName = basePath.slice(0, -1).split("/").pop();
    const showProduct = (scrollPosition) => openProductDialog(card, availableImages, productName, scrollPosition);

    const availableImages = [firstSrc];
    let remainingChecks = 2;

    [2, 3].forEach((number) => {
        const candidate = `${basePath}${number}${extension}`;
        const image = new Image();

        image.onload = () => {
            availableImages.push(candidate);
            remainingChecks -= 1;

            if (remainingChecks === 0) {
                availableImages.sort((first, second) => {
                    const firstNumber = Number(first.match(/(?:\/)(\d)(?:\.[^.]+)$/)?.[1] || 1);
                    const secondNumber = Number(second.match(/(?:\/)(\d)(?:\.[^.]+)$/)?.[1] || 1);
                    return firstNumber - secondNumber;
                });
                firstImage.replaceWith(createCarousel(availableImages, productName, showProduct));
            }
        };

        image.onerror = () => {
            remainingChecks -= 1;
            if (remainingChecks === 0) {
                firstImage.replaceWith(createCarousel(availableImages, productName, showProduct));
            }
        };

        image.src = candidate;
    });
});

function configureLinks() {
    return {
        twitter: "https://x.com/ifoundthe9000",
        pump: "https://pump.fun/coin/9Sey8vcVwx5jdjqZpmS4d2bpwbpsEri1Ha9dyHETpump"
    };
}

const links = configureLinks();
for (const anchor of document.querySelectorAll("[data-link]")) {
    const url = links[anchor.dataset.link];
    if (url) {
        anchor.href = url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.removeAttribute("aria-disabled");
    }
}

const photos = [
    { name: "IMG_0041.JPG", src: "assets/2.jpg", note: "original attachment", alt: "The machine inside an open warehouse doorway" },
    { name: "IMG_0042.JPG", src: "assets/4.jpg", note: "requested location. received side view.", alt: "Side view of the machine against a corrugated warehouse wall" },
    { name: "IMG_0043.JPG", src: "assets/3.jpg", note: "readable asset label", alt: "Close view of the return label and nine amber lights" },
    { name: "IMG_0044.JPG", src: "assets/5.jpg", note: "cable origin. destination unknown.", alt: "Low-angle photograph of the machine and thick attached cables" },
    { name: "IMG_0045.JPG", src: "assets/1.jpg", note: "all nine lights still on", alt: "Front view of the machine with all nine amber lights on" }
];
const viewer = document.getElementById("viewer");
const image = document.getElementById("viewer-image");
let photoIndex = 0;
let sourceMode = false;
let lastTrigger;
function showPhoto(index) {
    sourceMode = false;
    photoIndex = (index + photos.length) % photos.length;
    const photo = photos[photoIndex];
    image.src = photo.src;
    image.alt = photo.alt;
    document.getElementById("viewer-name").textContent = photo.name;
    document.getElementById("viewer-note").textContent = photo.note;
    document.getElementById("previous").hidden = false;
    document.getElementById("next").hidden = false;
}
function openViewer(trigger) {
    lastTrigger = trigger;
    viewer.showModal();
    document.body.classList.add("modal-open");
}
for (const anchor of document.querySelectorAll("[data-photo]")) {
    anchor.addEventListener("click", event => {
        event.preventDefault();
        showPhoto(Number(anchor.dataset.photo));
        openViewer(anchor);
    });
}
document.querySelectorAll("[data-source]").forEach(source => source.addEventListener("click", event => {
    event.preventDefault();
    sourceMode = true;
    image.src = "assets/lore.jpg";
    image.alt = "Source post from vx-underground responding to Cloudflare's post-quantum cryptography deadline";
    document.getElementById("viewer-name").textContent = "lore.jpg";
    document.getElementById("viewer-note").textContent = "source correspondence";
    document.getElementById("previous").hidden = true;
    document.getElementById("next").hidden = true;
    openViewer(event.currentTarget);
}));
document.getElementById("previous").addEventListener("click", () => showPhoto(photoIndex - 1));
document.getElementById("next").addEventListener("click", () => showPhoto(photoIndex + 1));
document.getElementById("close-viewer").addEventListener("click", () => viewer.close());
viewer.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    lastTrigger?.focus();
});
viewer.addEventListener("click", event => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
});
document.addEventListener("keydown", event => {
    if (!viewer.open || sourceMode || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        showPhoto(photoIndex + (event.key === "ArrowLeft" ? -1 : 1));
    }
});




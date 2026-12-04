
const chapters = [
    {
        number: "CHAPTER 01",
        title: "Living World",
        description:
            "Awaken the little spirit, water the garden and craft three nature miracles to restore life.",
        url: "living-world/index.html",
        previewImage: "assets/living-world-preview.png",
        theme: "living"
    },
    {
        number: "CHAPTER 02",
        title: "Weather World",
        description:
            "Experiment with weather elements to rediscover six sky wonders and restore the sky’s magic.",
        url: "weather_world/index.html",
        previewImage: "assets/preview-weather.jpg",
        theme: "weather"
    },
    {
        number: "CHAPTER 03",
        title: "Crystal Cave",
        description:
            "Combine elements to discover three recipes and awaken the Origami Heart.",
        url: "secret_world/index.html",
        previewImage: "assets/preview-crystal.jpg",
        theme: "secret"
    }
];

const requestedChapter = Number(new URLSearchParams(location.search).get("chapter"));
let currentChapter = Number.isInteger(requestedChapter) && requestedChapter >= 1 && requestedChapter <= chapters.length ? requestedChapter - 1 : 0;
let isTurning = false;
const preloadedPreviews = chapters.map(chapter => { const image = new Image(); image.src = chapter.previewImage; return image; });

// Existing book elements
const storybook = document.getElementById("storybook");
const numberText = document.getElementById("chapterNumber");
const titleText = document.getElementById("chapterTitle");
const descriptionText = document.getElementById("chapterDescription");
const pageCounter = document.getElementById("pageCounter");

// New chapter preview elements
const previewLink = document.getElementById("chapterPreviewLink");
const previewImage = document.getElementById("chapterPreviewImage");
const previewTitle = document.getElementById("chapterPreviewTitle");
const previewHint = document.getElementById("chapterPreviewHint");

// Navigation buttons
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");


function renderChapter() {
    const chapter = chapters[currentChapter];
    const pageUrl = new URL(location.href);
    pageUrl.searchParams.set("chapter", String(currentChapter + 1));
    history.replaceState(history.state, "", pageUrl);

    // Update left page
    numberText.textContent = chapter.number;
    titleText.textContent = chapter.title;
    descriptionText.textContent = chapter.description;

    // Update right page preview
    previewLink.href = chapter.url;
    previewImage.onload = () => {
        console.log("Preview image loaded:", chapter.previewImage);
    };

    previewImage.onerror = () => {
        console.error("Preview image failed to load:", chapter.previewImage);
    };

    previewImage.src = chapter.previewImage;
    previewImage.alt = chapter.title + " Preview";
    previewTitle.textContent = chapter.title;

    previewHint.textContent = "Click to explore this world ✧";

    const n=PaperProgress.count(chapter.theme), total=PaperProgress.totals[chapter.theme];
    document.getElementById('chapterProgress').textContent=n===total?'✦ Chapter restored · '+n+'/'+total:`Magic restored: ${n} / ${total}`;
    const bar=document.getElementById('chapterBar');bar.max=total;bar.value=n;
    // Update page counter
    pageCounter.textContent =
        `0${currentChapter + 1} / 0${chapters.length}`;

    // Update navigation buttons
    prevButton.disabled = currentChapter === 0;
    nextButton.disabled = currentChapter === chapters.length - 1;
}


function turnPage(direction) {
    if (isTurning) return;

    const nextIndex = currentChapter + direction;

    if (nextIndex < 0 || nextIndex >= chapters.length) return;

    isTurning = true;

    storybook.classList.remove(
        "is-turning-next",
        "is-turning-prev"
    );

    // Restart animation
    void storybook.offsetWidth;

    storybook.classList.add(
        direction > 0 ? "is-turning-next" : "is-turning-prev"
    );

    prevButton.disabled = true;
    nextButton.disabled = true;

    setTimeout(() => {
        currentChapter = nextIndex;
        renderChapter();
        prevButton.disabled = true;
        nextButton.disabled = true;
    }, 160);
    setTimeout(() => {

        storybook.classList.remove(
            "is-turning-next",
            "is-turning-prev"
        );

        isTurning = false;
        prevButton.disabled = currentChapter === 0;
        nextButton.disabled = currentChapter === chapters.length - 1;
    }, 320);
}


// Previous and Next buttons
nextButton.addEventListener("click", () => turnPage(1));
prevButton.addEventListener("click", () => turnPage(-1));


// Prevent entering a chapter while the page is turning
previewLink.addEventListener("click", (event) => {
    if (isTurning) {
        event.preventDefault();
    }
});


// Initial display
renderChapter();
console.log("Current chapter:", currentChapter);
console.log("Preview image:", previewImage.src);
const ending=document.createElement('dialog');ending.className='story-dialog';ending.innerHTML='<div class="celebrate">✦ ✧ ✦</div><h2>A World Reborn</h2><p>Life, sky and crystal magic have returned. Thanks to your discoveries, the storybook is alive again!</p><button>Keep exploring</button>';document.body.append(ending);ending.querySelector('button').onclick=()=>ending.close();const endButton=document.getElementById('endingButton');endButton.onclick=()=>ending.showModal();function refreshProgress(){renderChapter();const done=Object.keys(PaperProgress.totals).filter(w=>PaperProgress.count(w)===PaperProgress.totals[w]).length;document.getElementById('overallProgress').textContent=`${done} / 3 chapters restored`;endButton.hidden=done!==3;if(done===3){try{if(!localStorage.getItem('paper-universe:ending-seen')){ending.showModal();localStorage.setItem('paper-universe:ending-seen','1')}}catch(_){}}}window.addEventListener('pageshow',refreshProgress);refreshProgress();

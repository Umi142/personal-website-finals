// --- Back to Top Logic ---
const backToTopButton = document.getElementById("backToTop");
if (backToTopButton) {
    window.onscroll = () => {
        backToTopButton.style.display = (window.scrollY > 300) ? "block" : "none";
    };
    backToTopButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// --- Audio Setup ---
const clickSound = new Audio('Sound/laugh.mp3');

// --- Vue.js App ---
const { createApp } = Vue;

const SB_URL = "https://poiwothmxwaznhrdsepl.supabase.co/rest/v1/guestbook";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvaXdvdGhteHdhem5ocmRzZXBsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5Mzg5MzUsImV4cCI6MjA4NzUxNDkzNX0.d_ALsQ4xFVxfLc7pBeMZBSsOFd-KEjc5K9e4zZXQDh4"; 

const headers = {
    "apikey": SB_KEY,
    "Authorization": `Bearer ${SB_KEY}`,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
};

createApp({
    data() {
        return {
            isMusicPlaying: false,
            activeGame: null,
            form: { name: '', mood: '', rating: 5, text: '' },
            comments: [],
            games: [
                { title: "Cat on Sea", desc: "Help the cat get all the foods!", url: "public/games/cat_sea/index.html", image: "public/games/cat_sea/cat-gameplay.gif" },
                { title: "Catch the Cat", desc: "Click as fast as you can!", url: "public/games/click_the_cat/index.html", image: "public/games/click_the_cat/cat.jpeg" },
                { title: "Trap the Cat", desc: "Don't let the cat fall!", url: "public/games/simple_catch_cat/index.html", image: "public/games/simple_catch_cat/cat.png" }
            ]
        }
    },
    mounted() {
        this.fetchComments();
    },
    methods: {
        toggleMusic() {
            const music = document.getElementById('bgMusic');
            if (!music) return;
            if (this.isMusicPlaying) {
                music.pause();
            } else {
                music.play().catch(e => console.log("Click the page first to enable audio"));
            }
            this.isMusicPlaying = !this.isMusicPlaying;
        },
        playGallerySound(event) {
            clickSound.currentTime = 0; 
            clickSound.play();
            const img = event.currentTarget.querySelector('img');
            if (img) {
                img.style.transform = "scale(0.95)";
                setTimeout(() => img.style.transform = "scale(1.05)", 100);
            }
        },
        selectGame(game) {
            this.activeGame = game;
            this.$nextTick(() => {
                const display = document.getElementById('arcade-display');
                if (display) display.scrollIntoView({ behavior: 'smooth' });
            });
        },
        closeGame() { this.activeGame = null; },
        async fetchComments() {
            try {
                const response = await fetch(`${SB_URL}?select=*&order=created_at.desc`, { headers });
                const data = await response.json();
                this.comments = Array.isArray(data) ? data : [];
            } catch (err) { console.error(err); }
        },
        async addComment() {
            try {
                const response = await fetch(SB_URL, {
                    method: "POST",
                    headers: headers,
                    body: JSON.stringify(this.form)
                });
                if (response.ok) {
                    this.fetchComments();
                    this.form = { name: '', mood: '', rating: 5, text: '' };
                    clickSound.play();
                }
            } catch (err) { alert("Meow! Post failed."); }
        }
    }
}).mount('#app');
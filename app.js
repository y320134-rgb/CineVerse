
const MOVIES = [
    {
        id: "interstellar",
        title: "Interstellar",
        year: 2014,
        genre: "Science Fiction",
        director: "Christopher Nolan",
        duration: "169 min",
        rating: "8.7/10",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        story: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars."
    },
    {
        id: "inception",
        title: "Inception",
        year: 2010,
        genre: "Action",
        director: "Christopher Nolan",
        duration: "148 min",
        rating: "8.8/10",
        poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        story: "A skilled thief enters people's dreams to steal secrets and faces one of his most difficult missions."
    },
    {
        id: "titanic",
        title: "Titanic",
        year: 1997,
        genre: "Drama",
        director: "James Cameron",
        duration: "195 min",
        rating: "7.9/10",
        poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8ESamuk6bOj.jpg",
        story: "A young couple from different backgrounds meet aboard a famous ocean liner."
    },
    {
        id: "avatar",
        title: "Avatar",
        year: 2009,
        genre: "Science Fiction",
        director: "James Cameron",
        duration: "162 min",
        rating: "7.9/10",
        poster: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
        story: "A former marine becomes part of a distant world and its struggle to protect its home."
    },
    {
        id: "dark-knight",
        title: "The Dark Knight",
        year: 2008,
        genre: "Action",
        director: "Christopher Nolan",
        duration: "152 min",
        rating: "9.0/10",
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        story: "Batman faces a criminal mastermind who challenges the safety and spirit of Gotham."
    },
    {
        id: "joker",
        title: "Joker",
        year: 2019,
        genre: "Drama",
        director: "Todd Phillips",
        duration: "122 min",
        rating: "8.4/10",
        poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
        story: "A struggling comedian's life takes a dark turn in a city that overlooks him."
    },
    {
        id: "frozen",
        title: "Frozen",
        year: 2013,
        genre: "Animation",
        director: "Chris Buck, Jennifer Lee",
        duration: "102 min",
        rating: "7.4/10",
        poster: "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSbiClnHsQ.jpg",
        story: "Two sisters discover the strength of family while a kingdom faces an endless winter."
    },
    {
        id: "lion-king",
        title: "The Lion King",
        year: 1994,
        genre: "Animation",
        director: "Roger Allers, Rob Minkoff",
        duration: "88 min",
        rating: "8.5/10",
        poster: "https://image.tmdb.org/t/p/w500/dzBtMocZuJbjLOXvrl4zGYigDzh.jpg",
        story: "A young lion learns about responsibility, courage, and his place in the circle of life."
    },
    {
        id: "harry-potter",
        title: "Harry Potter",
        year: 2001,
        genre: "Fantasy",
        director: "Chris Columbus",
        duration: "152 min",
        rating: "7.6/10",
        poster: "https://image.tmdb.org/t/p/w500/1stUIsuamSpPf8v6XbXxq4l6nfH.jpg",
        story: "A young boy discovers a magical world and begins his first year at a school of witchcraft."
    },
    {
        id: "jurassic-world",
        title: "Jurassic World",
        year: 2015,
        genre: "Adventure",
        director: "Colin Trevorrow",
        duration: "124 min",
        rating: "6.9/10",
        poster: "https://image.tmdb.org/t/p/w500/9i3plLl89DHMz7mahksDaAo7HIS.jpg",
        story: "A dinosaur theme park faces chaos when a new attraction escapes control."
    },
    {
        id: "avengers",
        title: "The Avengers",
        year: 2012,
        genre: "Action",
        director: "Joss Whedon",
        duration: "143 min",
        rating: "8.0/10",
        poster: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
        story: "A group of heroes must work together to protect Earth from a powerful threat."
    },
    {
        id: "parasite",
        title: "Parasite",
        year: 2019,
        genre: "Thriller",
        director: "Bong Joon-ho",
        duration: "132 min",
        rating: "8.5/10",
        poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
        story: "Two families from very different worlds become connected in unexpected ways."
    }
];

const UPCOMING = [
    {
        title: "Coming Soon: Project Aurora",
        genre: "Science Fiction",
        date: "Release date to be announced"
    },
    {
        title: "Coming Soon: The Last Kingdom",
        genre: "Adventure",
        date: "Release date to be announced"
    },
    {
        title: "Coming Soon: Beyond the Stars",
        genre: "Fantasy",
        date: "Release date to be announced"
    }
];

const STORE = {
    favorites: "cineVerseFavorites",
    ratings: "cineVerseRatings",
    later: "cineVerseWatchLater",
    recent: "cineVerseRecentlyViewed",
    theme: "cineVerseTheme",
    user: "cineVerseUser",
    users: "cineVerseDemoUsers"
};

function readData(key, defaultValue) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? defaultValue;
    } catch {
        return defaultValue;
    }
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function applyTheme() {
    const theme = localStorage.getItem(STORE.theme) || "dark";

    document.body.classList.toggle(
        "light",
        theme === "light"
    );

    const button = document.querySelector("#themeToggle");

    if (button) {
        button.textContent =
            theme === "light" ? "🌙 Dark" : "☀️ Light";
    }
}

function toggleTheme() {
    const current =
        localStorage.getItem(STORE.theme) || "dark";

    localStorage.setItem(
        STORE.theme,
        current === "dark" ? "light" : "dark"
    );

    applyTheme();
}

function currentUser() {
    return readData(STORE.user, null);
}

/* AUTOMATIC NAVIGATION UPDATE */

function updateHeader() {
    const user = currentUser();

    document.querySelectorAll(".nav").forEach(nav => {

        let profileLink = nav.querySelector(
            'a[href="profile.html"]'
        );

        if (!profileLink) {
            profileLink = document.createElement("a");
            profileLink.href = "profile.html";
            profileLink.textContent = "My Profile";

            const userLink = nav.querySelector("[data-user-link]");

            if (userLink) {
                nav.insertBefore(profileLink, userLink);
            } else {
                nav.appendChild(profileLink);
            }
        }

        const loginLink = nav.querySelector("[data-user-link]");

        if (loginLink) {
            loginLink.textContent = user
                ? "Hi, " + user.name
                : "Login";

            loginLink.href = user
                ? "profile.html"
                : "login.html";
        }
    });
}

function movieCard(movie) {
    const favorites = readData(STORE.favorites, []);
    const later = readData(STORE.later, []);
    const ratings = readData(STORE.ratings, {});

    const isFavorite = favorites.includes(movie.id);
    const isLater = later.includes(movie.id);
    const userRating = ratings[movie.id] || 0;

    return `
        <article class="movie-card" id="card-${movie.id}">

            <div class="poster">
                <img
                    src="${movie.poster}"
                    alt="${movie.title} poster"
                    onerror="this.remove();this.parentElement.textContent='${movie.title}'"
                >
            </div>

            <div class="movie-info">

                <h3>${movie.title}</h3>

                <p>${movie.year} • ${movie.genre}</p>

                <p class="rating">★ ${movie.rating}</p>

                <p>Your rating: ${userRating ? userRating + "/5" : "Not rated"}</p>

                <div class="actions">

                    <a class="small-btn"
                       href="details.html?movie=${encodeURIComponent(movie.id)}">
                       Details
                    </a>

                    <button class="small-btn secondary"
                        onclick="toggleItem('${movie.id}','favorites')">
                        ${isFavorite ? "♥ Saved" : "♡ Favorite"}
                    </button>

                    <button class="small-btn secondary"
                        onclick="toggleItem('${movie.id}','later')">
                        ${isLater ? "✓ Later" : "＋ Watch Later"}
                    </button>

                </div>

            </div>
        </article>
    `;
}

function toggleItem(id, type) {
    const key = type === "favorites"
        ? STORE.favorites
        : STORE.later;

    let items = readData(key, []);

    if (items.includes(id)) {
        items = items.filter(item => item !== id);
    } else {
        items.push(id);
    }

    saveData(key, items);

    renderMovies();
    renderProfile();
    renderDetails();
}

function rateMovie(id, number) {
    const ratings = readData(STORE.ratings, {});

    ratings[id] = number;

    saveData(STORE.ratings, ratings);

    renderDetails();
    renderProfile();
    renderMovies();
}

function renderMovies() {
    const grid = document.querySelector("#movieGrid");

    if (!grid) return;

    const search =
        document.querySelector("#searchInput")?.value.toLowerCase() || "";

    const genre =
        document.querySelector("#genreFilter")?.value || "All";

    const filtered = MOVIES.filter(movie => {

        const matchesSearch =
            movie.title.toLowerCase().includes(search) ||
            movie.genre.toLowerCase().includes(search);

        const matchesGenre =
            genre === "All" || movie.genre === genre;

        return matchesSearch && matchesGenre;
    });

    grid.innerHTML = filtered.length
        ? filtered.map(movieCard).join("")
        : '<div class="empty">No movies found. Try another search.</div>';
}

function surpriseMe() {
    const movie =
        MOVIES[Math.floor(Math.random() * MOVIES.length)];

    const search = document.querySelector("#searchInput");
    const genre = document.querySelector("#genreFilter");

    if (search) search.value = "";
    if (genre) genre.value = "All";

    renderMovies();

    const card = document.querySelector("#card-" + movie.id);

    if (card) {
        card.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        card.style.outline = "3px solid var(--accent)";

        setTimeout(() => {
            card.style.outline = "";
        }, 1800);
    }
}

function renderDetails() {
    const box = document.querySelector("#detailContent");

    if (!box) return;

    const id =
        new URLSearchParams(location.search).get("movie");

    const movie = MOVIES.find(item =>
        item.id === id ||
        item.title.toLowerCase() === String(id).toLowerCase()
    );

    if (!movie) {
        box.innerHTML = `
            <div class="empty">
                Movie not found.
                <a href="movies.html">Return to Movies</a>
            </div>
        `;
        return;
    }

    let recent = readData(STORE.recent, []);

    recent = recent.filter(item => item !== movie.id);
    recent.unshift(movie.id);

    saveData(STORE.recent, recent.slice(0, 10));

    const ratings = readData(STORE.ratings, {});
    const userRating = ratings[movie.id] || 0;

    box.innerHTML = `
        <div class="detail-layout">

            <div class="poster">
                <img src="${movie.poster}" alt="${movie.title} poster"
                onerror="this.remove();this.parentElement.textContent='${movie.title}'">
            </div>

            <div>

                <h1 class="section-title">${movie.title}</h1>

                <p class="muted">
                    ${movie.year} • ${movie.genre}
                </p>

                <div class="stat-grid">

                    <div class="stat">
                        <strong>${movie.rating}</strong>
                        Movie Rating
                    </div>

                    <div class="stat">
                        <strong>${movie.duration}</strong>
                        Duration
                    </div>

                </div>

                <h3>Story</h3>

                <p class="muted">${movie.story}</p>

                <p class="muted">
                    <b>Director:</b> ${movie.director}
                </p>

                <h3>Rate This Movie</h3>

                <p class="rating">
                    Your rating: ${userRating ? userRating + "/5" : "Not rated"}
                </p>

                <div class="actions">

                    ${[1, 2, 3, 4, 5].map(number => `
                        <button
                            class="small-btn ${userRating >= number ? "" : "secondary"}"
                            onclick="rateMovie('${movie.id}',${number})">
                            ${number} ★
                        </button>
                    `).join("")}

                </div>

                <div class="actions">

                    <button class="btn"
                        onclick="toggleItem('${movie.id}','favorites')">
                        ♡ Add / Remove Favorite
                    </button>

                    <button class="btn secondary"
                        onclick="toggleItem('${movie.id}','later')">
                        Watch Later
                    </button>

                </div>

            </div>
        </div>
    `;
}

function renderProfile() {
    const box = document.querySelector("#profileContent");

    if (!box) return;

    const user = currentUser();

    if (!user) {
        box.innerHTML = `
            <div class="empty">
                You are not logged in.
                <a href="login.html">Login here</a>.
            </div>
        `;
        return;
    }

    const favorites = readData(STORE.favorites, []);
    const later = readData(STORE.later, []);
    const recent = readData(STORE.recent, []);
    const ratings = readData(STORE.ratings, {});

    function createCards(ids) {
        const selected = ids
            .map(id => MOVIES.find(movie => movie.id === id))
            .filter(Boolean);

        return selected.length
            ? selected.map(movieCard).join("")
            : '<div class="empty">Nothing here yet.</div>';
    }

    box.innerHTML = `
        <div class="panel">

            <h1 class="section-title">
                Welcome, ${user.name}!
            </h1>

            <p class="muted">
                Your personal CineVerse space on this browser.
            </p>

            <div class="stat-grid">

                <div class="stat">
                    <strong>${favorites.length}</strong>
                    Favorites
                </div>

                <div class="stat">
                    <strong>${later.length}</strong>
                    Watch Later
                </div>

                <div class="stat">
                    <strong>${recent.length}</strong>
                    Recently Viewed
                </div>

                <div class="stat">
                    <strong>${Object.keys(ratings).length}</strong>
                    Rated Movies
                </div>

            </div>

            <p>
                <button class="btn secondary" onclick="logout()">
                    Log Out
                </button>
            </p>

        </div>

        <h2 class="section-title">My Favorites</h2>
        <div class="grid">${createCards(favorites)}</div>

        <h2 class="section-title">Watch Later</h2>
        <div class="grid">${createCards(later)}</div>

        <h2 class="section-title">Recently Viewed</h2>
        <div class="grid">${createCards(recent)}</div>
    `;
}

function logout() {
    localStorage.removeItem(STORE.user);
    location.href = "index.html";
}

function loginSubmit(event) {
    event.preventDefault();

    const name =
        document.querySelector("#userName").value.trim();

    const password =
        document.querySelector("#userPassword").value;

    const users = readData(STORE.users, {});
    const saved = users[name.toLowerCase()];

    if (!saved || saved.password !== password) {
        document.querySelector("#loginMessage").textContent =
            "Account not found or password is incorrect. Create a demo account first.";
        return;
    }

    saveData(STORE.user, {
        name: saved.name
    });

    location.href = "profile.html";
}

function signupSubmit(event) {
    event.preventDefault();

    const name =
        document.querySelector("#userName").value.trim();

    const password =
        document.querySelector("#userPassword").value;

    const message =
        document.querySelector("#loginMessage");

    if (name.length < 2 || password.length < 4) {
        message.textContent =
            "Use a name with at least 2 characters and a demo password with at least 4 characters.";
        return;
    }

    const users = readData(STORE.users, {});
    const key = name.toLowerCase();

    if (users[key]) {
        message.textContent =
            "This username already exists on this browser.";
        return;
    }

    users[key] = {
        name: name,
        password: password
    };

    saveData(STORE.users, users);

    saveData(STORE.user, {
        name: name
    });

    location.href = "profile.html";
}

function renderUpcoming() {
    const grid = document.querySelector("#upcomingGrid");

    if (!grid) return;

    grid.innerHTML = UPCOMING.map(movie => `
        <article class="movie-card">

            <div class="poster">
                Coming Soon
            </div>

            <div class="movie-info">

                <h3>${movie.title}</h3>

                <p>${movie.genre}</p>

                <p class="muted">${movie.date}</p>

            </div>

        </article>
    `).join("");
}

document.addEventListener("DOMContentLoaded", function () {

    applyTheme();
    updateHeader();

    renderMovies();
    renderDetails();
    renderProfile();
    renderUpcoming();

    document.querySelector("#themeToggle")
        ?.addEventListener("click", toggleTheme);

    document.querySelector("#searchInput")
        ?.addEventListener("input", renderMovies);

    document.querySelector("#genreFilter")
        ?.addEventListener("change", renderMovies);

    document.querySelector("#loginForm")
        ?.addEventListener("submit", loginSubmit);

    document.querySelector("#signupForm")
        ?.addEventListener("submit", signupSubmit);

});

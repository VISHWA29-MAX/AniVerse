// API URL
let api = "https://api.tenrai.org/v1";

// Store anime data
let anime = [];
let watchlist = [];

// HTML elements
let animeList = document.getElementById("animeList");
let myWatchlist = document.getElementById("myWatchlist");
let search = document.getElementById("search");
let genre = document.getElementById("genre");


// Load anime from API
function loadAnime() {

    animeList.innerHTML = "Loading anime...";

    fetch(api + "/top/anime?limit=25&sfw-strict")

    .then(response => {
        if (!response.ok) {
            throw new Error("API error");
        }
        return response.json();
    })

    .then(data => {

        anime = data.data;

        displayAnime(anime, animeList);

    })

    .catch(error => {

        animeList.innerHTML = "Unable to load anime. Please try again.";

        console.log(error);

    });

}


// Display anime
function displayAnime(list, container) {

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "No anime found!";
        return;
    }

    list.forEach(function(item) {

        container.innerHTML += `

            <div class="card">

                <img src="${item.images.jpg.image_url}">

                <h3>${item.title}</h3>

                <p>⭐ ${item.score || "N/A"}</p>

                <button onclick="showDetails(${item.mal_id})">
                    Details
                </button>

                <button onclick="addWatchlist(${item.mal_id})">
                    ♡ Save
                </button>

            </div>

        `;

    });

}


// Search anime
function searchAnime() {

    let value = search.value.toLowerCase();

    let result = anime.filter(function(item) {

        return item.title.toLowerCase().includes(value);

    });

    displayAnime(result, animeList);

}


// Filter anime by genre
function filterAnime() {

    let selectedGenre = genre.value;

    if (selectedGenre === "All") {
        loadAnime();
        return;
    }

    let genreIds = {
        "Action": 1,
        "Adventure": 2,
        "Comedy": 4,
        "Drama": 8,
        "Fantasy": 10,
        "Horror": 14,
        "Romance": 22
    };

    animeList.innerHTML = "Loading anime...";

    fetch(api + "/anime?genres=" + genreIds[selectedGenre] + "&limit=25&sfw-strict")

    .then(response => {
        if (!response.ok) {
            throw new Error("API error");
        }
        return response.json();
    })

    .then(data => {

        anime = data.data;

        displayAnime(anime, animeList);

    })

    .catch(error => {

        animeList.innerHTML = "Unable to load anime!";

        console.log(error);

    });

}


// Show anime details
function showDetails(id) {

    let selected = anime.find(function(item) {
        return item.mal_id === id;
    });

    if (!selected) return;

    alert(
        "Anime: " + selected.title +
        "\nRating: " + selected.score +
        "\nEpisodes: " + selected.episodes +
        "\nGenre: " +
        selected.genres.map(g => g.name).join(", ") +
        "\n\n" + (selected.synopsis || "No description available.")
    );

}


// Add anime to watchlist
function addWatchlist(id) {

    let selected = anime.find(function(item) {
        return item.mal_id === id;
    });

    let exists = watchlist.some(function(item) {
        return item.mal_id === id;
    });

    if (!selected) return;

    if (!exists) {

        watchlist.push(selected);

        displayAnime(watchlist, myWatchlist);

    }
    else {

        alert("Already added to watchlist!");

    }

}


// Event listeners
search.addEventListener("input", searchAnime);

genre.addEventListener("change", filterAnime);


// Start website
loadAnime();
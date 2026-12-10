
import { searchRepositories } from "./api.js";

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const languageFilter = document.getElementById("languageFilter");
const sortFilter = document.getElementById("sortFilter");

const repositoryList = document.getElementById("repositoryList");
const favoritesList = document.getElementById("favoritesList");
const statusMessage = document.getElementById("statusMessage");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");

let currentRepositories = [];

let favorites = JSON.parse(
    localStorage.getItem("devExplorerFavorites") || "[]"
);

function saveFavorites() {
    localStorage.setItem(
        "devExplorerFavorites",
        JSON.stringify(favorites)
    );
}

function createRepositoryCard(repo) {
    const card = document.createElement("article");
    card.className = "repository-card";

    const title = document.createElement("h3");
    const link = document.createElement("a");

    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.full_name;

    title.appendChild(link);

    const description = document.createElement("p");
    description.textContent =
        repo.description || "No description available.";

    const owner = document.createElement("p");
    owner.textContent = `Owner: ${repo.owner.login}`;

    const stars = document.createElement("p");
    stars.textContent = `⭐ Stars: ${repo.stargazers_count}`;

    const language = document.createElement("p");
    language.textContent =
        `Language: ${repo.language || "Not specified"}`;

    const forks = document.createElement("p");
    forks.textContent = `Forks: ${repo.forks_count}`;

    const button = document.createElement("button");
    button.className = "favorite-button";

    const alreadyFavorite = favorites.some(
        item => item.id === repo.id
    );

    button.textContent = alreadyFavorite
        ? "Remove Favourite"
        : "Add to Favourites";

    button.addEventListener("click", () => {
        const index = favorites.findIndex(
            item => item.id === repo.id
        );

        if (index === -1) {
            favorites.push(repo);
        } else {
            favorites.splice(index, 1);
        }

        saveFavorites();
        displayRepositories(currentRepositories);
        displayFavorites();
    });

    card.append(
        title,
        description,
        owner,
        stars,
        language,
        forks,
        button
    );

    return card;
}

function displayRepositories(repositories) {
    repositoryList.replaceChildren();

    if (repositories.length === 0) {
        repositoryList.textContent = "No repositories found.";
        return;
    }

    repositories.forEach(repo => {
        repositoryList.appendChild(
            createRepositoryCard(repo)
        );
    });
}

function displayFavorites() {
    favoritesList.replaceChildren();

    if (favorites.length === 0) {
        favoritesList.textContent =
            "You have not added any favourites yet.";
        return;
    }

    favorites.forEach(repo => {
        favoritesList.appendChild(
            createRepositoryCard(repo)
        );
    });
}

searchForm.addEventListener("submit", async event => {
    event.preventDefault();

    const query = searchInput.value.trim();
    const language = languageFilter.value;
    const sort = sortFilter.value;

    if (!query) {
        errorMessage.textContent =
            "Please enter a technology to search.";
        return;
    }

    errorMessage.textContent = "";
    statusMessage.textContent = "Searching repositories...";

    repositoryList.replaceChildren();

    loading.hidden = false;
    loading.innerHTML = "";

    for (let i = 0; i < 6; i++) {
        const skeleton = document.createElement("div");
        skeleton.className = "skeleton";
        loading.appendChild(skeleton);
    }

    try {
        currentRepositories = await searchRepositories(
            query,
            language,
            sort
        );

        displayRepositories(currentRepositories);

        statusMessage.textContent =
            `${currentRepositories.length} repositories found.`;

    } catch (error) {
        errorMessage.textContent =
            "Could not load repositories. Please try again later.";

        statusMessage.textContent = "Search failed.";
        console.error(error);

    } finally {
        loading.hidden = true;
    }
});

displayFavorites();

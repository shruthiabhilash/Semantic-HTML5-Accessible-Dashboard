
export async function searchRepositories(query, language, sort) {
    let searchQuery = query.trim();

    if (language) {
        searchQuery += ` language:${language}`;
    }

    const params = new URLSearchParams({
        q: searchQuery,
        sort: sort,
        order: "desc",
        per_page: "20"
    });

    const response = await fetch(
        `https://api.github.com/search/repositories?${params}`,
        {
            headers: {
                Accept: "application/vnd.github+json"
            }
        }
    );

    if (!response.ok) {
        throw new Error("Unable to fetch repositories. Please try again.");
    }

    const data = await response.json();

    return data.items;
}

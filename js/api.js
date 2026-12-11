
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

    try {
        throw new Error("Test error: Unable to connect to GitHub.");
        const response = await fetch(
            `https://api.github.com/search/repositories?${params}`,
            {
                headers: {
                    Accept: "application/vnd.github+json"
                }
            }
        );

        if (response.status === 403 || response.status === 429) {
            throw new Error(
                "GitHub API rate limit reached. Please wait a minute and try again."
            );
        }

        if (!response.ok) {
            throw new Error(
                `GitHub API error: ${response.status}`
            );
        }

        const data = await response.json();

        return data.items;

    } catch (error) {
        throw error;
    }
}


const BASE_URL = "https://api.github.com";

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2026-03-10",
};

async function request(path, options = {}) {
  const controller = new AbortController();
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    signal: controller.signal,
    headers: {
      ...headers,
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch GitHub repositories");
  }

  return response.json();
}

export function searchRepositories({ query, signal }) {
  console.log("Searching repositories with query:", query);
  const params = new URLSearchParams({
    q: query,
    per_page: "10",
  });

  return request(`/search/repositories?${params}`, { signal });
}

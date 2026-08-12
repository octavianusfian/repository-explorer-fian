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

export function searchRepositories({
  query,
  signal,
  language,
  page,
  perPage,
  sort,
  order,
}) {
  const searchTerms = [query.trim()];
  if (language) searchTerms.push(`language:${language}`);
  const params = new URLSearchParams({
    q: searchTerms.join(" "),
    sort,
    order,
    page: String(page),
    per_page: String(perPage),
  });

  return request(`/search/repositories?${params.toString()}`, { signal });
}

export function getRepository(owner, repo, signal) {
  return request(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    { signal },
  );
}

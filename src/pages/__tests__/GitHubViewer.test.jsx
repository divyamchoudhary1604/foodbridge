import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import GitHubViewer from "../GitHubViewer";
import { fetchGitHubProfile } from "../../services/api";

jest.mock("../../services/api", () => ({
  fetchGitHubProfile: jest.fn(),
}));

describe("GitHubViewer Page (Third-Party API & Retry Test)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders GitHub profile and repositories on API success", async () => {
    fetchGitHubProfile.mockResolvedValue({
      profile: {
        login: "gaearon",
        name: "Dan Abramov",
        avatar_url: "https://example.com/avatar.png",
        html_url: "https://github.com/gaearon",
        bio: "Working on React",
        location: "London",
        public_repos: 100,
        followers: 50000,
        following: 10,
      },
      repos: [
        {
          id: 1,
          name: "overreacted.io",
          html_url: "https://github.com/gaearon/overreacted.io",
          description: "Personal blog",
          stargazers_count: 6000,
          language: "JavaScript",
        },
      ],
    });

    render(<GitHubViewer />);

    expect(await screen.findByText("Dan Abramov")).toBeInTheDocument();
    expect(screen.getByText("overreacted.io")).toBeInTheDocument();
    expect(screen.getByText(/100 Repos/i)).toBeInTheDocument();
  });

  test("shows error message and retries when API fails", async () => {
    const user = userEvent.setup();

    fetchGitHubProfile
      .mockRejectedValueOnce(new Error("Network Error"))
      .mockResolvedValueOnce({
        profile: {
          login: "gaearon",
          name: "Dan Abramov",
          avatar_url: "https://example.com/avatar.png",
          html_url: "https://github.com/gaearon",
          public_repos: 100,
          followers: 50000,
          following: 10,
        },
        repos: [],
      });

    render(<GitHubViewer />);

    expect(await screen.findByText(/Network Error/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Retry/i }));

    await waitFor(() => {
      expect(screen.getByText("Dan Abramov")).toBeInTheDocument();
    });
  });
});

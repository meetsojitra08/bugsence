import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LandingPage } from "./LandingPage";
import * as authHook from "@/features/auth/hooks/useAuth";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("LandingPage Component", () => {
  let queryClient: QueryClient;
  const mockStartDemo = vi.fn();

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    vi.clearAllMocks();
    mockStartDemo.mockResolvedValue({ id: "demo-1", key: "ACME", name: "Acme Checkout" });

    vi.spyOn(authHook, "useAuth").mockReturnValue({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: vi.fn(),
      register: vi.fn(),
      startDemo: mockStartDemo,
      logout: vi.fn(),
      updateUser: vi.fn(),
    });
  });

  const renderLanding = () => {
    return render(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <LandingPage />
        </BrowserRouter>
      </QueryClientProvider>,
    );
  };

  it("renders the hero headline, demo CTA, and GitHub repository link", () => {
    renderLanding();

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Bug tracking built for small teams who actually ship.");
    expect(screen.getAllByRole("button", { name: /try demo workspace/i }).length).toBeGreaterThanOrEqual(
      1,
    );
    expect(screen.getByRole("link", { name: /view on github/i })).toHaveAttribute(
      "href",
      "https://github.com/meetsojitra08/bugsence",
    );
  });

  it("renders the interactive 3-stage demo and switches stages and samples", () => {
    renderLanding();

    expect(screen.getByRole("tab", { name: /1\. Paste/i })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("tab", { name: /2\. Triaged/i }));
    expect(screen.getByRole("tab", { name: /2\. Triaged/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText(/Drafted from report/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /3\. Assigned/i }));
    expect(screen.getByText(/Accepted to Todo/i)).toBeInTheDocument();

    // Switch sample input to Stripe Webhook
    fireEvent.click(screen.getByRole("button", { name: /Stripe Webhook/i }));
    expect(screen.getByText(/HMACSignatureError/i)).toBeInTheDocument();
  });

  it("switches interactive workspace preview tabs (Kanban, Analytics, Command Palette)", () => {
    renderLanding();

    expect(screen.getByRole("tab", { name: /Kanban Board/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText(/ACME-14/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Velocity Analytics/i }));
    expect(screen.getByText("Created vs. Resolved (30 days)")).toBeInTheDocument();
    expect(screen.getByText("Snapshot KPIs")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /⌘K Command Palette/i }));
    expect(screen.getByText(/Jump to Kanban Board/i)).toBeInTheDocument();
  });

  it("renders engineering architecture, self-host quickstart, and accurate test metrics", () => {
    renderLanding();

    expect(screen.getByText(/Before · Incoming report/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Trigram Duplicate Detection" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Frontend Craft" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Modular API & Auth" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /copy setup/i })).toBeInTheDocument();
    expect(screen.getByText(/220\+ tests passing/i)).toBeInTheDocument();
  });

  it("launches zero-signup demo workspace when clicking Try Demo Workspace", async () => {
    renderLanding();

    const ctaButtons = screen.getAllByRole("button", { name: /try demo workspace/i });
    fireEvent.click(ctaButtons[0]);

    await waitFor(() => {
      expect(mockStartDemo).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith("/today");
    });
  });
});

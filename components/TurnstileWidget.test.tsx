import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { TurnstileWidget, type TurnstileRef } from "./TurnstileWidget";
import { createRef } from "react";

type MockTurnstileOptions = {
  sitekey: string;
  callback?: (token: string) => void;
  "error-callback"?: (code?: string) => void;
  "expired-callback"?: () => void;
};

describe("TurnstileWidget", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    delete window.turnstile;
  });

  it("renders honest unconfigured notice when siteKey is missing", () => {
    render(<TurnstileWidget siteKey="" />);
    expect(
      screen.getByText("Cloudflare Turnstile Verification Required")
    ).toBeInTheDocument();
    expect(
      screen.getByText(/NEXT_PUBLIC_TURNSTILE_SITE_KEY/i)
    ).toBeInTheDocument();
  });

  it("renders container and registers with window.turnstile when siteKey is provided", async () => {
    let capturedOptions: MockTurnstileOptions | null = null;
    window.turnstile = {
      render: vi.fn((container, options) => {
        capturedOptions = options as MockTurnstileOptions;
        return "widget-123";
      }),
      reset: vi.fn(),
      remove: vi.fn(),
      getResponse: vi.fn(),
    };

    const ref = createRef<TurnstileRef>();
    const onTokenChange = vi.fn();

    render(
      <TurnstileWidget
        ref={ref}
        siteKey="0x4AAAAAAtestkey"
        action="project_intake"
        onTokenChange={onTokenChange}
      />
    );

    expect(screen.getByTestId("turnstile-container")).toBeInTheDocument();
    expect(window.turnstile.render).toHaveBeenCalled();
    expect(ref.current?.isConfigured).toBe(true);

    // Simulate token callback
    if (!capturedOptions) throw new Error("capturedOptions not set");
    const callback = (capturedOptions as MockTurnstileOptions).callback;
    expect(typeof callback).toBe("function");
    callback?.("cf-tok-mock-123");

    expect(onTokenChange).toHaveBeenCalledWith("cf-tok-mock-123");
    expect(ref.current?.getToken()).toBe("cf-tok-mock-123");

    // Imperative getFreshToken consumes token
    const token = await ref.current?.getFreshToken();
    expect(token).toBe("cf-tok-mock-123");
    // Next getToken is null because token was consumed
    expect(ref.current?.getToken()).toBeNull();
  });

  it("handles expired and error callbacks cleanly", async () => {
    let capturedOptions: MockTurnstileOptions | null = null;
    window.turnstile = {
      render: vi.fn((container, options) => {
        capturedOptions = options as MockTurnstileOptions;
        return "widget-123";
      }),
      reset: vi.fn(),
      remove: vi.fn(),
      getResponse: vi.fn(),
    };

    const ref = createRef<TurnstileRef>();
    render(<TurnstileWidget ref={ref} siteKey="0x4AAAAAAtestkey" />);

    // Simulate error
    if (!capturedOptions) throw new Error("capturedOptions not set");
    const errCallback = (capturedOptions as MockTurnstileOptions)["error-callback"];
    expect(typeof errCallback).toBe("function");
    errCallback?.("NETWORK_ERROR");

    await waitFor(() => {
      expect(screen.getByText(/Anti-bot check encountered an error/i)).toBeInTheDocument();
    });

    // Reset should clear error
    ref.current?.reset();
    expect(window.turnstile.reset).toHaveBeenCalledWith("widget-123");
  });

  it("retrieves token from window.turnstile.getResponse and resolves concurrent getFreshToken calls", async () => {
    let capturedOptions: MockTurnstileOptions | null = null;
    window.turnstile = {
      render: vi.fn((container, options) => {
        capturedOptions = options as MockTurnstileOptions;
        return "widget-456";
      }),
      reset: vi.fn(() => {
        // simulate async callback after reset
        setTimeout(() => {
          capturedOptions?.callback?.("cf-tok-refreshed-999");
        }, 10);
      }),
      remove: vi.fn(),
      getResponse: vi.fn().mockReturnValue("cf-tok-live-456"),
    };

    const ref = createRef<TurnstileRef>();
    render(<TurnstileWidget ref={ref} siteKey="0x4AAAAAAtestkey" />);

    // Active live token from getResponse
    expect(ref.current?.getToken()).toBe("cf-tok-live-456");

    // First call consumes live token
    const token1 = await ref.current?.getFreshToken();
    expect(token1).toBe("cf-tok-live-456");

    // Now token is consumed, concurrent calls trigger safe reset and share single refreshed token
    const [fresh1, fresh2] = await Promise.all([
      ref.current?.getFreshToken(),
      ref.current?.getFreshToken(),
    ]);
    expect(fresh1).toBe("cf-tok-refreshed-999");
    expect(fresh2).toBe("cf-tok-refreshed-999");
  });
});

"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { AlertCircle, Shield, ShieldAlert, ShieldCheck } from "lucide-react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement | string,
        options: {
          sitekey: string;
          callback?: (token: string) => void;
          "error-callback"?: (errorCode?: string) => void;
          "expired-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
          size?: "normal" | "compact" | "flexible";
          action?: string;
          cData?: string;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
      getResponse: (widgetId?: string) => string | undefined;
    };
    onTurnstileLoaded?: () => void;
  }
}

export type TurnstileRef = {
  getFreshToken: () => Promise<string>;
  reset: () => void;
  getToken: () => string | null;
  isConfigured: boolean;
};

export type TurnstileProps = {
  siteKey?: string;
  action?: string;
  onTokenChange?: (token: string | null) => void;
  onStatusChange?: (status: "idle" | "ready" | "expired" | "error" | "unconfigured") => void;
};

export const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
  process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY ||
  "";

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export const TurnstileWidget = forwardRef<TurnstileRef, TurnstileProps>(
  function TurnstileWidget(
    { siteKey = TURNSTILE_SITE_KEY, action = "public_intake", onTokenChange, onStatusChange },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);
    const tokenRef = useRef<string | null>(null);
    const tokenConsumedRef = useRef<boolean>(false);
    const pendingResolversRef = useRef<
      Array<{ resolve: (token: string) => void; reject: (err: Error) => void }>
    >([]);
    const pendingTokenPromiseRef = useRef<Promise<string> | null>(null);
    const resetTimerRef = useRef<NodeJS.Timeout | null>(null);

    const onTokenChangeRef = useRef(onTokenChange);
    onTokenChangeRef.current = onTokenChange;
    const onStatusChangeRef = useRef(onStatusChange);
    onStatusChangeRef.current = onStatusChange;

    const [status, setStatus] = useState<
      "idle" | "ready" | "expired" | "error" | "unconfigured"
    >(siteKey ? "idle" : "unconfigured");
    const [errorMessage, setErrorMessage] = useState<string>("");

    const updateStatus = useCallback(
      (
        next: "idle" | "ready" | "expired" | "error" | "unconfigured",
        err?: string
      ) => {
        setStatus(next);
        setErrorMessage(err ?? "");
        onStatusChangeRef.current?.(next);
      },
      []
    );

    const handleNewToken = useCallback(
      (tok: string) => {
        tokenRef.current = tok;
        tokenConsumedRef.current = false;
        updateStatus("ready");
        onTokenChangeRef.current?.(tok);

        if (resetTimerRef.current) {
          clearTimeout(resetTimerRef.current);
          resetTimerRef.current = null;
        }
        pendingTokenPromiseRef.current = null;

        if (pendingResolversRef.current.length > 0) {
          const waiting = pendingResolversRef.current.slice();
          pendingResolversRef.current = [];
          tokenConsumedRef.current = true;
          waiting.forEach((p) => p.resolve(tok));
        }
      },
      [updateStatus]
    );

    const handleExpired = useCallback(() => {
      tokenRef.current = null;
      tokenConsumedRef.current = false;
      updateStatus("expired", "Security verification expired. Click below or retry to refresh.");
      onTokenChangeRef.current?.(null);
    }, [updateStatus]);

    const handleError = useCallback(
      (code?: string) => {
        tokenRef.current = null;
        tokenConsumedRef.current = false;
        let msg = "Anti-bot check error.";
        if (code === "110200" || (code && code.includes("110200"))) {
          const host = typeof window !== "undefined" ? window.location.hostname : "this domain";
          msg = `Domain not authorized (${code}). Add "${host}" to the Cloudflare Turnstile dashboard allowed hostnames.`;
        } else if (code === "110100" || (code && code.includes("110100"))) {
          msg = `Invalid Turnstile site key (${code}). Verify NEXT_PUBLIC_TURNSTILE_SITE_KEY.`;
        } else if (code) {
          msg = `Anti-bot check encountered an error (${code}).`;
        }
        updateStatus("error", msg);
        onTokenChangeRef.current?.(null);

        if (resetTimerRef.current) {
          clearTimeout(resetTimerRef.current);
          resetTimerRef.current = null;
        }
        pendingTokenPromiseRef.current = null;

        if (pendingResolversRef.current.length > 0) {
          const waiting = pendingResolversRef.current.slice();
          pendingResolversRef.current = [];
          waiting.forEach((p) => p.reject(new Error(msg)));
        }
      },
      [updateStatus]
    );

    const resetWidget = useCallback(() => {
      tokenRef.current = null;
      tokenConsumedRef.current = false;
      onTokenChangeRef.current?.(null);

      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
      pendingTokenPromiseRef.current = null;
      pendingResolversRef.current = [];

      if (typeof window !== "undefined" && window.turnstile && widgetIdRef.current) {
        try {
          window.turnstile.reset(widgetIdRef.current);
          updateStatus("idle");
        } catch {
          // ignore reset error
        }
      }
    }, [updateStatus]);

    useImperativeHandle(
      ref,
      () => ({
        getToken: () => {
          if (tokenConsumedRef.current) return null;
          if (tokenRef.current) return tokenRef.current;
          if (typeof window !== "undefined" && window.turnstile && widgetIdRef.current) {
            try {
              const liveResp = window.turnstile.getResponse(widgetIdRef.current);
              if (liveResp && liveResp.length > 0) {
                tokenRef.current = liveResp;
                return liveResp;
              }
            } catch {
              // ignore
            }
          }
          return null;
        },
        isConfigured: Boolean(siteKey),
        reset: resetWidget,
        getFreshToken: async (): Promise<string> => {
          if (!siteKey) {
            throw new Error(
              "Cloudflare Turnstile site key is not configured. Missing NEXT_PUBLIC_TURNSTILE_SITE_KEY."
            );
          }

          // 1. If we already have an unused valid token, use and mark as consumed
          if (tokenRef.current && !tokenConsumedRef.current) {
            tokenConsumedRef.current = true;
            return tokenRef.current;
          }

          // 2. Check if widget already has an active live token via getResponse
          if (!tokenConsumedRef.current && typeof window !== "undefined" && window.turnstile && widgetIdRef.current) {
            try {
              const liveResp = window.turnstile.getResponse(widgetIdRef.current);
              if (liveResp && liveResp.length > 0) {
                tokenRef.current = liveResp;
                tokenConsumedRef.current = true;
                return liveResp;
              }
            } catch {
              // ignore
            }
          }

          if (status === "expired") {
            throw new Error(
              "Security verification expired. Click the security check to refresh."
            );
          }

          if (status === "error") {
            throw new Error(
              errorMessage || "Anti-bot check encountered an error. Please refresh and try again."
            );
          }

          // 3. Return existing in-flight acquisition promise if already pending
          if (pendingTokenPromiseRef.current) {
            return pendingTokenPromiseRef.current;
          }

          // 4. Need a fresh token from Turnstile (e.g. prior token was consumed):
          if (!widgetIdRef.current) {
            throw new Error(
              "Anti-bot check is initializing. Please wait a moment and try again."
            );
          }

          const promise = new Promise<string>((resolve, reject) => {
            pendingResolversRef.current.push({ resolve, reject });

            if (!resetTimerRef.current) {
              resetTimerRef.current = setTimeout(() => {
                resetTimerRef.current = null;
                pendingTokenPromiseRef.current = null;
                const waiting = pendingResolversRef.current.slice();
                pendingResolversRef.current = [];
                waiting.forEach((p) =>
                  p.reject(
                    new Error(
                      "Turnstile verification timed out while acquiring anti-bot token. Please complete the verification."
                    )
                  )
                );
              }, 20_000);
            }

            if (typeof window !== "undefined" && window.turnstile && widgetIdRef.current) {
              try {
                window.turnstile.reset(widgetIdRef.current);
              } catch {
                // ignore reset error
              }
            } else {
              reject(new Error("Turnstile widget is not ready."));
            }
          });

          pendingTokenPromiseRef.current = promise;
          return promise;
        },
      }),
      [siteKey, resetWidget, status, errorMessage]
    );

    useEffect(() => {
      if (!siteKey) {
        updateStatus("unconfigured");
        return;
      }

      let unmounted = false;

      const renderWidget = () => {
        if (unmounted || !containerRef.current || !window.turnstile) return;
        if (widgetIdRef.current) return;

        try {
          widgetIdRef.current = window.turnstile.render(containerRef.current, {
            sitekey: siteKey,
            action,
            theme: "light",
            size: "flexible",
            callback: handleNewToken,
            "expired-callback": handleExpired,
            "error-callback": handleError,
          });
        } catch (err) {
          handleError(err instanceof Error ? err.message : undefined);
        }
      };

      if (typeof window !== "undefined" && window.turnstile) {
        renderWidget();
      } else if (typeof document !== "undefined") {
        const existingScript = document.querySelector(
          `script[src*="challenges.cloudflare.com/turnstile"]`
        );
        if (!existingScript) {
          const script = document.createElement("script");
          script.src = SCRIPT_URL;
          script.async = true;
          script.defer = true;
          script.onload = () => {
            if (!unmounted) renderWidget();
          };
          script.onerror = () => {
            if (!unmounted) {
              handleError("SCRIPT_LOAD_FAILED");
            }
          };
          document.head.appendChild(script);
        } else {
          existingScript.addEventListener("load", renderWidget, { once: true });
        }
      }

      return () => {
        unmounted = true;
        if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
        if (typeof window !== "undefined" && window.turnstile && widgetIdRef.current) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // ignore cleanup errors
          }
          widgetIdRef.current = null;
        }
      };
    }, [siteKey, action, handleNewToken, handleExpired, handleError, updateStatus]);

    if (!siteKey) {
      return (
        <div
          role="region"
          aria-label="Anti-bot protection status"
          className="rounded-sm border border-line bg-soft/50 p-3.5 text-xs text-navy2"
        >
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <div>
              <p className="font-semibold text-navy">
                Cloudflare Turnstile Verification Required
              </p>
              <p className="mt-0.5 leading-relaxed text-muted">
                Public anti-bot Site Key is not configured (missing{" "}
                <code className="rounded bg-line/60 px-1 py-0.5 font-mono text-[11px] text-navy">
                  NEXT_PUBLIC_TURNSTILE_SITE_KEY
                </code>
                ). The backend enforces single-use <code className="font-mono text-[11px]">X-Bot-Token</code> verification on live submission endpoints.
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        role="region"
        aria-label="Anti-bot verification"
        className="overflow-hidden rounded-sm border border-line bg-white p-3 sm:p-3.5"
      >
        <div className="flex items-center justify-between gap-3 pb-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
            {status === "ready" ? (
              <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            ) : status === "error" || status === "expired" ? (
              <ShieldAlert className="h-4 w-4 text-rose-600" aria-hidden="true" />
            ) : (
              <Shield className="h-4 w-4 text-navy/70" aria-hidden="true" />
            )}
            <span>Anti-Bot Verification</span>
          </span>
          <span className="text-[11px] text-muted">
            {status === "ready"
              ? "Verified"
              : status === "expired"
              ? "Expired · Click to refresh"
              : status === "error"
              ? "Verification Error"
              : "Verifying…"}
          </span>
        </div>

        <div
          ref={containerRef}
          className="min-h-[65px] w-full overflow-x-auto"
          data-testid="turnstile-container"
        />

        {errorMessage && (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-rose-600" role="alert">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </p>
        )}
      </div>
    );
  }
);

import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { PageContainer } from "./PageContainer";

const linkClasses =
  "block px-3 py-2 rounded-control font-body font-medium text-sm text-primary " +
  "hover:bg-surface-muted hover:text-action-primary transition-colors duration-150 " +
  "ease-out motion-reduce:transition-none focus:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-focus focus-visible:ring-offset-1";

function NavLinks({ onNavigate }: { onNavigate: () => void }) {
  const { token } = useAuth();

  return (
    <>
      <Link to="/" className={linkClasses} onClick={onNavigate}>
        Home
      </Link>
      <Link to="/health-check" className={linkClasses} onClick={onNavigate}>
        Health Check
      </Link>

      {token ? (
        <>
          <Link to="/checkins" className={linkClasses} onClick={onNavigate}>
            Check-In
          </Link>
          <Link to="/tasks" className={linkClasses} onClick={onNavigate}>
            Tasks
          </Link>
          <Link to="/friends" className={linkClasses} onClick={onNavigate}>
            Friends
          </Link>
          <Link to="/profile" className={linkClasses} onClick={onNavigate}>
            Profile
          </Link>
        </>
      ) : (
        <>
          <Link to="/login" className={linkClasses} onClick={onNavigate}>
            Log In
          </Link>
          <Link to="/register" className={linkClasses} onClick={onNavigate}>
            Sign Up
          </Link>
        </>
      )}
    </>
  );
}

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const focusMainOnNextRouteChange = useRef(false);
  const location = useLocation();

  // Route-selection close: focus moves to the main-content landmark, not
  // back to the toggle, because the toggle no longer represents where the
  // user is after navigating away.
  function closeMenuForNavigation() {
    focusMainOnNextRouteChange.current = true;
    setMenuOpen(false);
  }

  useEffect(() => {
    if (focusMainOnNextRouteChange.current) {
      focusMainOnNextRouteChange.current = false;
      mainRef.current?.focus();
    }
  }, [location.pathname]);

  // Escape-close and toggle-close both return focus to the toggle, since
  // the user's attention never really left it.
  function closeMenuReturnFocusToToggle() {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeMenuReturnFocusToToggle();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50
          focus:bg-surface focus:text-primary focus:px-4 focus:py-2 focus:rounded-control
          focus:border focus:border-border-control focus:outline-none focus:ring-2
          focus:ring-focus focus:ring-offset-1 font-body font-medium text-sm"
      >
        Skip to main content
      </a>

      <nav className="bg-surface border-b border-border px-4 sm:px-6 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <span className="font-display text-lg font-semibold text-primary">StudyPact</span>

          {/* Desktop nav: hidden below md, so it's never in the accessibility
              tree at mobile widths at the same time as the mobile panel. */}
          <div className="hidden md:flex md:items-center md:gap-1">
            <NavLinks onNavigate={() => {}} />
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="md:hidden inline-flex items-center justify-center min-w-11 min-h-11
              rounded-control text-primary hover:bg-surface-muted transition-colors
              duration-150 ease-out motion-reduce:transition-none focus:outline-none
              focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-1"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() =>
              menuOpen ? closeMenuReturnFocusToToggle() : setMenuOpen(true)
            }
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile nav panel: only rendered in the DOM at all while open, and
            still forced hidden at md+ as a second guard, so a desktop-width
            screen reader never sees two copies of the same links. */}
        {menuOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden max-w-3xl mx-auto mt-2 pb-2 flex flex-col gap-1"
          >
            <NavLinks onNavigate={closeMenuForNavigation} />
          </div>
        )}
      </nav>

      <main id="main-content" ref={mainRef} tabIndex={-1} className="py-6 focus:outline-none">
        <PageContainer>
          <Outlet />
        </PageContainer>
      </main>
    </div>
  );
}

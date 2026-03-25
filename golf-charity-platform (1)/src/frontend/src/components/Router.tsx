import {
  type CSSProperties,
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const RouterContext = createContext<{
  location: string;
  navigate: (to: string) => void;
}>({
  location: "/",
  navigate: () => {},
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState(
    window.location.pathname + window.location.search,
  );

  useEffect(() => {
    const handler = () =>
      setLocation(window.location.pathname + window.location.search);
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }, []);

  const navigate = (to: string) => {
    window.history.pushState({}, "", to);
    setLocation(to);
    window.scrollTo(0, 0);
  };

  return (
    <RouterContext.Provider value={{ location, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useLocation() {
  return useContext(RouterContext).location;
}

export function useNavigate() {
  return useContext(RouterContext).navigate;
}

export function Link({
  to,
  children,
  className,
  style,
  onClick,
  "data-ocid": dataOcid,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  "data-ocid"?: string;
}) {
  const { navigate } = useContext(RouterContext);
  return (
    <a
      href={to}
      className={className}
      style={style}
      data-ocid={dataOcid}
      onClick={(e) => {
        if (
          (!to.startsWith("http") && !to.includes("#")) ||
          to.startsWith("/#")
        ) {
          e.preventDefault();
          if (to.startsWith("/#")) {
            const id = to.slice(2);
            window.history.pushState({}, "", to.replace("/#", "#"));
            navigate("/");
            setTimeout(() => {
              document
                .getElementById(id)
                ?.scrollIntoView({ behavior: "smooth" });
            }, 100);
          } else {
            navigate(to);
          }
          onClick?.();
        }
      }}
    >
      {children}
    </a>
  );
}

interface RouteProps {
  path: string;
  children: ReactNode;
  exact?: boolean;
}

export function Route({ path, children, exact }: RouteProps) {
  const { location } = useContext(RouterContext);
  const pathname = location.split("?")[0];
  const matches = exact
    ? pathname === path
    : pathname === path || pathname.startsWith(`${path}/`);
  return matches ? <>{children}</> : null;
}

export function Router({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

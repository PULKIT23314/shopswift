import { j as jsxRuntimeExports, L as Link } from "./index-BXrF1KbA.js";
function NotFoundPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center px-4 text-center gap-6",
      "data-ocid": "notfound.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-8xl font-black text-primary", children: "404" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: "Page Not Found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md", children: "The page you're looking for doesn't exist or has been moved." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/",
            className: "px-6 py-3 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 transition-smooth",
            "data-ocid": "notfound.home_link",
            children: "Go to Homepage"
          }
        )
      ]
    }
  );
}
export {
  NotFoundPage as default
};

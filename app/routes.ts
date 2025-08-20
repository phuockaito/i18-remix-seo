import type { RouteConfig } from "@react-router/dev/routes";
import { index, layout, route } from "@react-router/dev/routes";

export default [
    index("./routes/index.tsx"),
    layout("./routes/about-us/layout.tsx", [
        route("/gioi-thieu", "./routes/about-us/gioi-thieu.tsx"),
        route("/about-us", "./routes/about-us/index.tsx"),
    ]),
    route("api/locales/:lng/:ns", "./routes/locales.ts"),
    route("*", "./routes/not-found.tsx"),
] satisfies RouteConfig;

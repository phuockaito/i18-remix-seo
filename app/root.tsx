import "./app.css";

import { useTranslation } from "react-i18next";
import { data, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { useChangeLanguage } from "remix-i18next/react";

import type { Route } from "./+types/root";
import { getLocale, i18nextMiddleware, localeCookie } from "./middleware/i18next";

export const unstable_middleware = [i18nextMiddleware];

export async function loader({ context }: Route.LoaderArgs) {
    const locale = getLocale(context as any);
    return data({ locale }, { headers: { "Set-Cookie": await localeCookie.serialize(locale) } });
}
export const links: Route.LinksFunction = () => [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
    },
    {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Manrope:wght@200..800&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap",
    },
];

export function Layout({ children }: { children: React.ReactNode }) {
    const { i18n } = useTranslation();

    return (
        <html lang={i18n.language} dir={i18n.dir(i18n.language)}>
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <Meta />
                <Links />
            </head>
            <body>
                <div className="max-w-screen-xl mx-auto px-4 py-8">{children}</div>
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    );
}

export default function App({ loaderData }: Route.ComponentProps) {
    useChangeLanguage(loaderData.locale);
    return <Outlet />;
}

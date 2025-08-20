import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLocalizedPath } from "@/hooks/useLocalizedPath";
import { getInstance } from "@/middleware/i18next";

import type { Route } from "./+types";

export function meta({ loaderData }: Route.MetaArgs) {
    return [
        { title: loaderData?.title },
        { name: "description", content: loaderData?.description },
    ];
}

export async function loader({ context }: Route.LoaderArgs) {
    const i18n = getInstance(context as any);
    return {
        title: i18n.t("Home"),
        description: i18n.t("Home"),
    };
}

export default function Index() {
    const { t } = useTranslation();
    const localizedPath = useLocalizedPath();

    return (
        <div>
            <h1>{t("Home")}</h1>
            <Link to={localizedPath("/about-us")} className="text-blue-500">
                {t("About Us")}
            </Link>
            <LanguageSwitcher />
        </div>
    );
}

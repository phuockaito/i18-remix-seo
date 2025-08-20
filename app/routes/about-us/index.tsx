import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function AboutUs() {
    const { t } = useTranslation();

    return (
        <div>
            <h1>{t("About Us")}</h1>
            <Link to="/" className="text-blue-500">
                {t("Go to Home")}
            </Link>
            <LanguageSwitcher />
        </div>
    );
}

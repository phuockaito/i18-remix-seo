import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export default function NotFound() {
    const { t } = useTranslation();
    return (
        <div>
            <h1>{t("Not Found")}</h1>
            <Link to={`/`} className="text-blue-500">
                {t("Go to Home")}
            </Link>
        </div>
    );
}

import { useTranslation } from "react-i18next";
import type { To } from "react-router";
import { useLocation } from "react-router";

export function useLocalizedPath(): (path: string, options?: { includeSearch?: boolean }) => To {
    const { t } = useTranslation();
    const { search } = useLocation();

    return (path: string, options?: { includeSearch?: boolean }) => {
        const includeSearch = options?.includeSearch ?? true;
        const translate = t as unknown as (key: string) => string;
        const translatedPath = path === "/" ? "/" : translate(path);
        return (includeSearch ? `${translatedPath}${search}` : translatedPath) as To;
    };
}

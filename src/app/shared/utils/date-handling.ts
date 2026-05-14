import { LocalStorageService } from "../services/local-storage.service";
import { StorageKeys } from "./Constantes";

export class DateHandling {
    public static getMonthAndDayFromDiffDate(startDate: Date, endDate: Date) {
        const oneDayMs = 1000 * 60 * 60 * 24;

        const diffMs = endDate.getTime() - startDate.getTime();
        const diffDays = Math.floor(diffMs / oneDayMs);
        const years = Math.floor(diffDays / 365);
        const months = Math.floor(diffDays / 30.44) % 12;
        const days = diffDays - (years * 365) - (Math.floor(months * 30.44));

        return { years, months, days };
    }

    public static getDiffDays(startDate: Date, endDate: Date): number {
        const oneDayMs = 1000 * 60 * 60 * 24;
        const diffMs = endDate.getTime() - startDate.getTime();
        const diffDays = Math.floor(diffMs / oneDayMs);

        return diffDays;
    }

    public static getLocaleID(): any {
        const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
        return 'es-' + countryCode.toUpperCase();
    }

}
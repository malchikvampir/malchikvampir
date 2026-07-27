export type PerformanceType =
    | "киностендап"
    | "книжный стендап"
    | "проверка"
    | "обычный";

export type Role = "кор" | "мид" | "саппорт";

export interface PerformanceRow {
    id: number;

    venue: {
        name: string;
        logo: string;
    };

    date: string; // DD.MM.YYYY

    duration: string;

    performanceType: PerformanceType;

    role: Role;

    kills: number;

    deaths: number;

    plays: number;

    networth: number;

    experience: number;

    result: "победа" | "поражение";

    comment: string;
}
import { PerformanceRow } from "./types";

export const performances: PerformanceRow[] = [
    {
        id: 1,
        venue: {
            name: "StandUp Club #1",
            logo: "/venues/club1.png",
        },
        date: "02.11.2025",
        duration: "18 мин",
        performanceType: "обычный",
        role: "кор",
        kills: 14,
        deaths: 2,
        plays: 21,
        networth: 28150,
        experience: 9120,
        result: "победа",
        comment:
            "Отличный заход. Лучше всего сработал блок про доставку еды. Финал можно сделать ещё сильнее."
    },
    {
        id: 2,
        venue: {
            name: "Книжный Бар",
            logo: "/venues/book.png",
        },
        date: "29.10.2025",
        duration: "12 мин",
        performanceType: "книжный стендап",
        role: "мид",
        kills: 9,
        deaths: 6,
        plays: 14,
        networth: 17380,
        experience: 6240,
        result: "поражение",
        comment:
            "Зал оказался тихим. Стоит сократить вступление примерно на минуту."
    },
    {
        id: 3,
        venue: {
            name: "Cinema Hall",
            logo: "/venues/cinema.png",
        },
        date: "22.10.2025",
        duration: "25 мин",
        performanceType: "киностендап",
        role: "кор",
        kills: 19,
        deaths: 3,
        plays: 27,
        networth: 34700,
        experience: 9980,
        result: "победа",
        comment:
            "Практически идеальное выступление. Зал аплодировал стоя."
    },
    {
        id: 4,
        venue: {
            name: "Open Mic Factory",
            logo: "/venues/openmic.png",
        },
        date: "16.10.2025",
        duration: "8 мин",
        performanceType: "проверка",
        role: "саппорт",
        kills: 4,
        deaths: 4,
        plays: 9,
        networth: 11400,
        experience: 3900,
        result: "поражение",
        comment:
            "Тестировался новый материал. Пока работает только первая половина."
    },
    {
        id: 5,
        venue: {
            name: "Comedy Room",
            logo: "/venues/comedy.png",
        },
        date: "08.10.2025",
        duration: "20 мин",
        performanceType: "обычный",
        role: "мид",
        kills: 17,
        deaths: 1,
        plays: 24,
        networth: 30990,
        experience: 9550,
        result: "победа",
        comment:
            "Очень хорошая динамика. Добавить ещё один колбэк в финал."
    }
];
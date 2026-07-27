"use client";

import { useMemo, useState } from "react";
import type { PerformanceRow } from "./types";

type SortKey = keyof Omit<PerformanceRow, "venue" | "comment"> | "venue";

interface Props {
    data: PerformanceRow[];
}

export default function DataTable({ data }: Props) {
    const [sortBy, setSortBy] = useState<SortKey>("date");
    const [direction, setDirection] = useState<"asc" | "desc">("desc");
    const [opened, setOpened] = useState<number | null>(null);

    function parseDate(date: string) {
        const [d, m, y] = date.split(".");
        return new Date(+y, +m - 1, +d).getTime();
    }

    const sorted = useMemo(() => {
        return [...data].sort((a, b) => {
            let av: any;
            let bv: any;

            switch (sortBy) {
                case "venue":
                    av = a.venue.name;
                    bv = b.venue.name;
                    break;

                case "date":
                    av = parseDate(a.date);
                    bv = parseDate(b.date);
                    break;

                default:
                    av = a[sortBy];
                    bv = b[sortBy];
            }

            if (typeof av === "string")
                return direction === "asc"
                    ? av.localeCompare(bv)
                    : bv.localeCompare(av);

            return direction === "asc" ? av - bv : bv - av;
        });
    }, [data, sortBy, direction]);

    function sort(column: SortKey) {
        if (column === sortBy) {
            setDirection((v) => (v === "asc" ? "desc" : "asc"));
        } else {
            setSortBy(column);
            setDirection("desc");
        }
    }

    function Header({
        id,
        title,
    }: {
        id: SortKey;
        title: string;
    }) {
        return (
            <th
                onClick={() => sort(id)}
                className="cursor-pointer px-2 py-2 text-left font-medium select-none"
            >
                {title}
                {sortBy === id && (
                    <span className="ml-1 text-xs">
                        {direction === "asc" ? "▲" : "▼"}
                    </span>
                )}
            </th>
        );
    }

    return (
        <div className="overflow-hidden rounded-sm border border-zinc-800">
            <table className="w-full text-sm">
                <thead>
                    <tr>
                        <Header id="venue" title="Место" />
                        <Header id="date" title="Дата" />
                        <Header id="duration" title="Длит." />
                        <Header id="performanceType" title="Тип" />
                        <Header id="role" title="Роль" />
                        <Header id="kills" title="К" />
                        <Header id="deaths" title="П" />
                        <Header id="plays" title="УХ" />
                        <Header id="networth" title="NW" />
                        <Header id="experience" title="XP" />
                        <Header id="result" title="Итог" />
                    </tr>
                </thead>

                <tbody>
                    {sorted.map((row) => (
                        <>
                            <tr
                                key={row.id}
                                onClick={() =>
                                    setOpened((v) => (v === row.id ? null : row.id))
                                }
                                className="cursor-pointer border-t border-zinc-800 hover:bg-zinc-800/60"
                            >
                                <td className="px-2 py-1.5">
                                    {row.venue.name}
                                    {/* <img
                                        src={row.venue.logo}
                                        title={row.venue.name}
                                        alt=""
                                        className="h-7 w-7 rounded object-cover"
                                    /> */}
                                </td>

                                <td className="px-2">{row.date}</td>

                                <td className="px-2">{row.duration}</td>

                                <td className="px-2">{row.performanceType}</td>

                                <td className="px-2">{row.role}</td>

                                <td className="px-2 font-semibold text-green-400">
                                    {row.kills}
                                </td>

                                <td className="px-2 text-red-400">{row.deaths}</td>

                                <td className="px-2">{row.plays}</td>

                                <td className="px-2 font-mono">
                                    {row.networth.toLocaleString()}
                                </td>

                                <td className="px-2">
                                    {row.experience.toLocaleString()}
                                </td>

                                <td
                                    className={`px-2 font-semibold ${row.result === "победа"
                                        ? "text-green-400"
                                        : "text-red-400"
                                        }`}
                                >
                                    {row.result}
                                </td>
                            </tr>

                            {opened === row.id && (
                                <tr>
                                    <td
                                        colSpan={11}
                                        className="border-t border-zinc-800 px-2 py-2"
                                    >
                                        <div className="text-xs uppercase tracking-wide">
                                            Комментарий
                                        </div>

                                        <div className="mt-2 leading-6">
                                            {row.comment}
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
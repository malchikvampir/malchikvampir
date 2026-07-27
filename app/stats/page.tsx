import DataTable from "../../components/table/EventsDataTable";
import { performances } from "../../components/table/data";

export default function Page() {
    return (
        <main className="max-w-6xl mx-auto p-6 min-h-screen">
            <DataTable data={performances} />
        </main>
    );
}
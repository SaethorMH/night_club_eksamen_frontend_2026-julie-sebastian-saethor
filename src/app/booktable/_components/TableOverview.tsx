import TableComponent from "./TableComponent";
import { tables } from "./tables";

type Props = {
  bookedTableIds: string[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const TableOverview = ({ bookedTableIds, selectedId, onSelect }: Props) => {
  return (
    <section className="col-[content] max-w-160 place-self-center gap-4 grid grid-cols-5 grid-rows-3">
      {tables.map((t) => (
        <TableComponent
          key={t.tableId}
          table={{ ...t, isBooked: bookedTableIds.includes(t.tableId) }}
          selected={selectedId === t.tableId}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
};

export default TableOverview;

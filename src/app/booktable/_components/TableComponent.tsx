import Image from "next/image";
import { Table } from "./tables";

type Props = {
  table: Table;
  selected: boolean;
  onSelect: (id: string) => void;
};

const TableComponent = ({ table, selected, onSelect }: Props) => {
  return (
    <label
      className={`relative grid place-items-center rounded-xl p-2 transition-all duration-200
        ${table.isBooked ? "cursor-not-allowed opacity-20" : "cursor-pointer "}
        ${selected ? "border-2 border-(--pink)" : ""} `}
    >
      <input
        type="radio"
        name="table"
        value={table.tableId}
        checked={selected}
        disabled={table.isBooked}
        onChange={() => onSelect(table.tableId)}
        className="sr-only"
      />
      <Image
        src={table.svgIcon}
        alt={"Table Number: " + table.tableId}
        width={100}
        height={50}
        className={`h-auto w-full ${selected ? "brightness-200" : "opacity-60 hover:opacity-100"}`}
        unoptimized
      />
      <span
        className={`absolute ${selected ? "text-(--white)" : "text-(--gray)"}`}
      >
        {table.tableId}
      </span>
    </label>
  );
};

export default TableComponent;

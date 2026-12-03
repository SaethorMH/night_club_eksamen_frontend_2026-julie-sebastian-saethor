export interface Table {
  tableId: string;
  maxGuests: 4 | 6 | 8;
  isBooked: boolean;
  svgIcon: string;
}

export interface Reservation {
  name: string;
  email: string;
  table: string;
  guests: string;
  eventId: number;
  phone: string;
  date: string;
}

// AI genreret, prompt'et med billede af bordopsætning
export const tables: Table[] = [
  {
    tableId: "1",
    maxGuests: 4,
    isBooked: false,
    svgIcon: "/assets/icons/table1.svg",
  },
  {
    tableId: "2",
    maxGuests: 4,
    isBooked: false,
    svgIcon: "/assets/icons/table1.svg",
  },
  {
    tableId: "3",
    maxGuests: 6,
    isBooked: false,
    svgIcon: "/assets/icons/table2.svg",
  },
  {
    tableId: "4",
    maxGuests: 4,
    isBooked: false,
    svgIcon: "/assets/icons/table1.svg",
  },
  {
    tableId: "5",
    maxGuests: 8,
    isBooked: false,
    svgIcon: "/assets/icons/table3.svg",
  },

  {
    tableId: "6",
    maxGuests: 4,
    isBooked: false,
    svgIcon: "/assets/icons/table1.svg",
  },
  {
    tableId: "7",
    maxGuests: 4,
    isBooked: false,
    svgIcon: "/assets/icons/table1.svg",
  },
  {
    tableId: "8",
    maxGuests: 6,
    isBooked: false,
    svgIcon: "/assets/icons/table2.svg",
  },
  {
    tableId: "9",
    maxGuests: 4,
    isBooked: false,
    svgIcon: "/assets/icons/table1.svg",
  },
  {
    tableId: "10",
    maxGuests: 8,
    isBooked: false,
    svgIcon: "/assets/icons/table3.svg",
  },

  {
    tableId: "11",
    maxGuests: 4,
    isBooked: false,
    svgIcon: "/assets/icons/table1.svg",
  },
  {
    tableId: "12",
    maxGuests: 4,
    isBooked: false,
    svgIcon: "/assets/icons/table1.svg",
  },
  {
    tableId: "13",
    maxGuests: 6,
    isBooked: false,
    svgIcon: "/assets/icons/table2.svg",
  },
  {
    tableId: "14",
    maxGuests: 4,
    isBooked: false,
    svgIcon: "/assets/icons/table1.svg",
  },
  {
    tableId: "15",
    maxGuests: 8,
    isBooked: false,
    svgIcon: "/assets/icons/table3.svg",
  },
];

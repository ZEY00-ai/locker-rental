export const SIZES = {
  S: { label: "Kecil", fits: "Tas selempang, helm", rate: 5000 },
  M: { label: "Sedang", fits: "Ransel, tas laptop", rate: 8000 },
  L: { label: "Besar", fits: "Koper kabin", rate: 12000 },
};

export const DURATIONS = [
  { hours: 1, label: "1 jam", units: 1 },
  { hours: 3, label: "3 jam", units: 3 },
  { hours: 6, label: "6 jam", units: 6 },
  { hours: 24, label: "24 jam", units: 10 },
];

export const rupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0,
  }).format(value);
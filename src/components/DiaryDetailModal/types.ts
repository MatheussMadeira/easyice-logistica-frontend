export interface DiaryExpenseDetail {
  _id: string;
  type: "COMBUSTIVEL" | "DESPESA_GENERICA";
  amount: number;
  description?: string;
  date: string;
  km?: number;
  fuelType?: "DIESEL" | "ARLA" | "FLEX" | "GASOLINA";
  liters?: number;
  value?: number;
  gasStationName?: string;
  receiptImageUrl?: string;
  category?: "ALIMENTACAO" | "HOSPEDAGEM" | "OUTROS";
}

export interface DiaryDetail {
  diary: {
    _id: string;
    date: string;
    userId: { name: string };
    vehicleId: { plate: string; vehicleModel: string };
    routeId: { name: string };
    kmStart: number;
    kmEnd?: number;
    status: "ABERTO" | "FECHADO" | "CANCELADO";
    dailyAllowance: number;
    totalToPay: number;
    amount: number;
    description?: string;
  };
  expenses: DiaryExpenseDetail[];
}

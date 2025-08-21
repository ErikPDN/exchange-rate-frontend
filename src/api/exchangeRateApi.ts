import axios from "axios";
import type { ExchangeRate } from "../types/ExchangeRate";
import { format } from "date-fns";

const API_BASE = "http://localhost:8080";

export const getExchangeRate = async (
  from: string,
  to: string,
  date?: Date,
) => {
  const params: ExchangeRate = { from, to };

  if (date) {
    params.date = format(date, "yyyy-MM-dd")
  }

  const response = await axios.get(`${API_BASE}/exchange-rate`, { params })
  return response.data;
};

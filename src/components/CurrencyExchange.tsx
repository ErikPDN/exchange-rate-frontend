import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { getExchangeRate } from "../api/exchangeRateApi";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";
import { ArrowLeftRight, CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { format } from "date-fns";
import { Calendar } from "./ui/calendar";

const currencies = [
  { code: "USD", name: "US Dollar", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
  { code: "BRL", name: "Brazilian Real", flag: "🇧🇷" },
  { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" },
  { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
  { code: "CHF", name: "Swiss Franc", flag: "🇨🇭" },
  { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" },
  { code: "INR", name: "Indian Rupee", flag: "🇮🇳" },
];

export default function CurrencyExchange() {
  const [fromCurrency, setFromCurrency] = useState<string>("");
  const [toCurrency, setToCurrency] = useState<string>("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [rate, setRate] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGetRate = async () => {
    try {
      setIsLoading(true);
      const data = await getExchangeRate(fromCurrency, toCurrency, date);
      setIsLoading(false);
      console.log(data)
      setRate(data.rate);
    } catch (e) {
      console.error(e);
      setIsLoading(false);
      alert("Error: " + e);
    }
  };

  const swapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
    setRate(null);
  };

  const fromCurrencyData = currencies.find((c) => c.code === fromCurrency);
  const toCurrencyData = currencies.find((c) => c.code === toCurrency);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-500 to-slate-300 p-4">
      {/* Header */}

      <div className="w-full py-6 text-center">
        <h1 className="text-3xl text-slate-800 font-bold">Currency Exchange</h1>
      </div>

      {/* Main Exchange Card */}
      <div className="flex-grow flex flex-col items-center justify-center w-full gap-4">
        <Card className="flex justify-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-slate-700 text-lg">
              Exchange Rate Calculator
            </CardTitle>
          </CardHeader>

          {/* Currency Selection */}
          <CardContent className="space-y-6">
            <div className="flex items-center gap-10">
              <div className="space-y-2">
                <label className="text-sm text-slate-600">From</label>
                <Select value={fromCurrency} onValueChange={setFromCurrency}>
                  <SelectTrigger className="h-12 bg-white border-slate-200 hover:border-blue-300 transition-colors">
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency.code} value={currency.code}>
                        <div className="flex items-center gap-2">
                          <span>{currency.flag}</span>
                          <span>{currency.code}</span>
                          <span className="text-slate-500 text-sm">
                            - {currency.name}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-center md:justify-start">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={swapCurrencies}
                  className="h-10 w-10 rounded-full border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                  disabled={!fromCurrency || !toCurrency}
                >
                  <ArrowLeftRight className="h-4 w-4 text-slate-600" />
                </Button>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-600">To</label>
                <Select value={toCurrency} onValueChange={setToCurrency}>
                  <SelectTrigger className="h-12 bg-white border-slate-200 hover:border-blue-300 transition-colors">
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency.code} value={currency.code}>
                        <div className="flex items-center gap-2">
                          <span>{currency.flag}</span>
                          <span>{currency.code}</span>
                          <span className="text-slate-500 text-sm">
                            - {currency.name}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Historical Date Picker */}
            <div className="space-y-2">
              <label className="text-sm text-slate-600">Historical Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-12 justify-start text-left bg-white border-slate-200 hover:border-blue-300 transition-colors"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4 text-slate-500" />
                    {date ? (
                      format(date, "PPP")
                    ) : (
                      <span className="text-slate-500">
                        Select date for historical rates
                      </span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) =>
                      date > new Date() || date < new Date("1900-01-01")
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Get Rate Button */}
            <Button
              onClick={handleGetRate}
              disabled={!fromCurrency || !toCurrency}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            >
              {isLoading ? "Getting Rate..." : "Get Rate"}
            </Button>
          </CardContent>
        </Card>

        {/* Results Card */}
        {rate !== null && (
          <Card className="flex justify-center shadow-lg border-0 bg-white/80 backdrop-blur-sm animate-in fade-in duration-300">
            <CardContent className="p-6">
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
                  {date && <span>Rate for {format(date, "MMM dd, yyyy")}</span>}
                  {!date && <span>Current Rate</span>}
                </div>

                <div className="flex items-center justify-center gap-4 text-2xl">
                  <div className="flex items-center gap-2">
                    <span>{fromCurrencyData?.flag}</span>
                    <span className="text-slate-700">1 {fromCurrency}</span>
                  </div>
                  <span className="text-slate-400">=</span>
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600">{rate}</span>
                    <span>{toCurrencyData?.flag}</span>
                    <span className="text-slate-700">{toCurrency}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

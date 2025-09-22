// Convert length between different units
function convertLength({
  from,
  to,
  value,
}: {
  from: string;
  to: string;
  value: number;
}): number | string {
  const conversionRates: { [key: string]: { [key: string]: number } } = {
    meters: { meters: 1, kilometers: 0.001, miles: 0.000621371, feet: 3.28084 },
    kilometers: { meters: 1000, kilometers: 1, miles: 0.621371, feet: 3280.84 },
    miles: { meters: 1609.34, kilometers: 1.60934, miles: 1, feet: 5280 },
    feet: {
      meters: 0.3048,
      kilometers: 0.0003048,
      miles: 0.000189394,
      feet: 1,
    },
  };

  if (conversionRates[from] && conversionRates[from][to]) {
    return value * conversionRates[from][to];
  } else {
    throw new Error(`Invalid length conversion from ${from} to ${to}`);
  }
}

// Convert weight between different units
function convertWeight({
  from,
  to,
  value,
}: {
  from: string;
  to: string;
  value: number;
}): number | string {
  const conversionRates: { [key: string]: { [key: string]: number } } = {
    kilograms: { kilograms: 1, grams: 1000, pounds: 2.20462, ounces: 35.274 },
    grams: { kilograms: 0.001, grams: 1, pounds: 0.00220462, ounces: 0.035274 },
    pounds: { kilograms: 0.453592, grams: 453.592, pounds: 1, ounces: 16 },
    ounces: { kilograms: 0.0283495, grams: 28.3495, pounds: 0.0625, ounces: 1 },
  };

  if (conversionRates[from] && conversionRates[from][to]) {
    return value * conversionRates[from][to];
  } else {
    throw new Error(`Invalid weight conversion from ${from} to ${to}`);
  }
}

// Convert temperature between different units
function convertTemperature({
  from,
  to,
  value,
}: {
  from: string;
  to: string;
  value: number;
}): number | string {
  if (from === "celsius" && to === "fahrenheit") {
    return (value * 9) / 5 + 32;
  } else if (from === "fahrenheit" && to === "celsius") {
    return ((value - 32) * 5) / 9;
  } else if (from === "celsius" && to === "kelvin") {
    return value + 273.15;
  } else if (from === "kelvin" && to === "celsius") {
    return value - 273.15;
  } else if (from === "fahrenheit" && to === "kelvin") {
    return ((value - 32) * 5) / 9 + 273.15;
  } else if (from === "kelvin" && to === "fahrenheit") {
    return ((value - 273.15) * 9) / 5 + 32;
  } else {
    throw new Error(`Invalid temperature conversion from ${from} to ${to}`);
  }
}

// Main function to handle conversions
export function convertToOtherUnit(
  type: string,
  values: { from: string; to: string; value: number }
): number | string {
  switch (type) {
    case "length":
      return convertLength(values);
    case "weight":
      return convertWeight(values);
    case "temperature":
      return convertTemperature(values);
    default:
      return `Invalid conversion type: ${type}`;
  }
}

// PKR: base fare includes the first kg, then a per-kg charge
const rates = { Standard: { base: 200, perKg: 80 }, Express: { base: 350, perKg: 130 } }
export const calculatePrice = (weight, type) =>
  weight > 0 ? rates[type].base + Math.ceil(Math.max(weight - 1, 0)) * rates[type].perKg : 0

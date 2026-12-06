// "4242424242424242" -> "4242 4242 4242 4242" while typing (max 19 digits).
export function formatCardNumber(value) {
  return value.replace(/\D/g, '').slice(0, 19).replace(/(\d{4})(?=\d)/g, '$1 ')
}

// Card form values -> the shape the API expects. Browser autofill may give a 2-digit year.
export function toCardPayload(card) {
  const year = Number(card.expYear)

  return {
    number: card.number.replace(/\s/g, ''),
    expMonth: Number(card.expMonth),
    expYear: year < 100 ? 2000 + year : year,
    cvc: card.cvc.trim(),
    holderName: card.holderName.trim() || undefined,
  }
}

// A card that always succeeds with the API's test payment gateway.
export function testCard(holderName = '') {
  return {
    number: '4242 4242 4242 4242',
    expMonth: '12',
    expYear: String(new Date().getFullYear() + 3),
    cvc: '123',
    holderName,
  }
}

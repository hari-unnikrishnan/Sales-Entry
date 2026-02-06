export async function saveVoucher(payload) {
  return fetch("/api/sales", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

export async function fetchItemByCode(itemCode) {
  return fetch(`/api/items/${itemCode}`)
    .then(response => response.json());
}

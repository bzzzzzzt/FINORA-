
const VALID_TYPES = ["income", "expense"];

export function validateTransaction(data) {
  const errors = [];

 // Validasi struktur data
  if (
    data === null ||
    typeof data !== "object" ||
    Array.isArray(data)
  ) {
    return {
      valid: false,
      errors: ["Format data transaksi tidak valid."]
    };
  }
  
  // Validasi jenis transaksi
  if (!VALID_TYPES.includes(data.type)) {
    errors.push("Jenis transaksi tidak valid.");
  }

  // Validasi nama transaksi
if (
  typeof data.description !== "string" ||
  data.description.trim().length === 0
) {
  errors.push("Nama transaksi wajib diisi.");
}

// TAMBAHKAN DI SINI
if (data.description.length > 100) {
  errors.push("Nama transaksi maksimal 100 karakter.");
}

  // Validasi nominal
  if (
    !Number.isSafeInteger(data.amount) ||
    data.amount <= 0
  ) {
    errors.push("Nominal harus berupa bilangan bulat positif.");
  }

  // Validasi kategori
if (
  typeof data.category !== "string" ||
  data.category.trim().length === 0
) {
  errors.push("Kategori wajib diisi.");
}

// TAMBAHKAN DI SINI
if (data.category.length > 50) {
  errors.push("Kategori maksimal 50 karakter.");
}

  // Validasi tanggal
  if (
    typeof data.date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date)
  ) {
    errors.push("Format tanggal tidak valid.");
  } else {
    const [year, month, day] = data.date.split("-").map(Number);
    const parsedDate = new Date(year, month - 1, day);

    if (
      parsedDate.getFullYear() !== year ||
      parsedDate.getMonth() !== month - 1 ||
      parsedDate.getDate() !== day
    ) {
      errors.push("Tanggal tidak valid.");
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

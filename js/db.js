
const DB_NAME = "FINORA_DB";
const DB_VERSION = 1;
const STORE = "transactions";

// Membuka koneksi database
export function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(STORE)) {
        database.createObjectStore(STORE, {
          keyPath: "id",
          autoIncrement: true
        });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
}

// Mengambil seluruh transaksi
export function getAllTransactions(db) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, "readonly");
    const request = transaction.objectStore(STORE).getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

// Menambahkan transaksi
export function addTransaction(db, data) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, "readwrite");
    const request = transaction.objectStore(STORE).add(data);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

// Memperbarui transaksi
export function updateTransaction(db, data) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, "readwrite");
    const request = transaction.objectStore(STORE).put(data);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

// Menghapus transaksi
export function deleteTransaction(db, id) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, "readwrite");
    const request = transaction.objectStore(STORE).delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

// Mengganti seluruh data transaksi
export function replaceAllTransactions(db, items) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, "readwrite");
    const store = transaction.objectStore(STORE);

    store.clear();

    items.forEach(item => {
      store.put(item);
    });

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

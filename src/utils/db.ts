const DB_NAME = 'Kaksha11PDFStore';
const STORE_NAME = 'pdfs';

export function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = (event: any) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = (event: any) => resolve(event.target.result);
    request.onerror = (event: any) => reject(event.target.error);
  });
}

export async function savePDF(subjectId: string, file: File): Promise<string> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const record = { file, name: file.name, type: file.type };
    const request = store.put(record, subjectId);
    request.onsuccess = () => {
      const url = URL.createObjectURL(file);
      resolve(url);
    };
    request.onerror = (e) => reject(e);
  });
}

export async function getPDF(subjectId: string): Promise<{ name: string; url: string } | null> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(subjectId);
      request.onsuccess = (event: any) => {
        const record = event.target.result;
        if (record && record.file) {
          const url = URL.createObjectURL(record.file);
          resolve({ name: record.name, url });
        } else {
          resolve(null);
        }
      };
      request.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

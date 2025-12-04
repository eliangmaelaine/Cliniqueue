import CryptoJS from "crypto-js";

const SECRET_KEY = process.env.REACT_APP_CRYPTO_KEY as string;

class SecureStorage {
  private encryptKey(key: string) {
    return CryptoJS.SHA256(key + SECRET_KEY).toString();
  }

  set(key: string, value: any) {
    try {
      const encryptedKey = this.encryptKey(key);
      const stringValue = JSON.stringify(value);

      const encryptedValue = CryptoJS.AES.encrypt(
        stringValue,
        SECRET_KEY
      ).toString();

      localStorage.setItem(encryptedKey, encryptedValue);
    } catch (err) {
      console.error("SecureStorage SET error:", err);
    }
  }

  get(key: string) {
    try {
      const encryptedKey = this.encryptKey(key);
      const encryptedData = localStorage.getItem(encryptedKey);

      if (!encryptedData) return null;

      const bytes = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
      const decrypted = bytes.toString(CryptoJS.enc.Utf8);

      return JSON.parse(decrypted);
    } catch (err) {
      console.error("SecureStorage GET error:", err);
      return null;
    }
  }

  remove(key: string) {
    const encryptedKey = this.encryptKey(key);
    localStorage.removeItem(encryptedKey);
  }

  clear() {
    localStorage.clear();
  }
}

export const secureStorage = new SecureStorage();

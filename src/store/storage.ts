import createWebStorage from "redux-persist/lib/storage/createWebStorage";

/**
 * redux-persist storage that is safe under Next.js SSR.
 *
 * On the server there is no `window`, so we use a no-op storage. On the client
 * we use real localStorage (same place Admin could use; Admin uses session).
 */
function createNoopStorage() {
  return {
    getItem(): Promise<null> {
      return Promise.resolve(null);
    },
    setItem(_key: string, value: string): Promise<string> {
      void _key;
      return Promise.resolve(value);
    },
    removeItem(): Promise<void> {
      return Promise.resolve();
    },
  };
}

const storage = typeof window !== "undefined" ? createWebStorage("local") : createNoopStorage();

export default storage;

class LocalStorage {
  /*
  * @param: {string} key
  * @param: {any} value
  * @return: {void}
  */
  static set(key, value) {
    // Always stringify to ensure consistent retrieval
    localStorage.setItem(key, JSON.stringify(value));
  }

  /*
  * @param: {string} key
  * @return: {any}
  */
  static get(key) {
    const item = localStorage.getItem(key);
    if (item === null) {
      return null;
    }
    try {
      return JSON.parse(item);
    } catch (e) {
      // If parsing fails, return as string
      return item;
    }
  }

  /*
  * @param: {string} key
  * @return: {void}
  */
  static delete(key) {
    localStorage.removeItem(key);
  }

  static deleteAll() {
    localStorage.clear();
  }
}
export default LocalStorage;

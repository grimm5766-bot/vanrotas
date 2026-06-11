/**
 * @import { AppData } from "./models.js"
 */

/** @type {Readonly<AppData>} */
const EMPTY_APP_DATA = Object.freeze({
  profile: null,
  passengerRoute: null,
  driverTrip: null,
  passengerPayment: null,
  passengers: Object.freeze([]),
  vehicles: Object.freeze([]),
  payments: Object.freeze([]),
  adminMetrics: Object.freeze([]),
  adminSettings: null,
});

/**
 * Ponto único de acesso aos dados da interface.
 * Uma futura integração pode substituir esta implementação sem alterar as páginas.
 */
export const dataService = {
  /**
   * @returns {Promise<AppData>}
   */
  async getAppData() {
    return EMPTY_APP_DATA;
  },
};

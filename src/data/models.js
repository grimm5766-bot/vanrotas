/**
 * Modelos de domínio usados pela camada de apresentação.
 * Eles documentam o contrato que uma API ou banco poderá preencher no futuro.
 */

/**
 * @typedef {"passageiro" | "motorista" | "admin"} UserRole
 */

/**
 * @typedef {"confirmado" | "pendente" | "ausente"} PassengerStatus
 */

/**
 * @typedef {Object} Passenger
 * @property {string} id
 * @property {string} name
 * @property {number | null} stopOrder
 * @property {string | null} estimatedTime
 * @property {PassengerStatus | null} status
 */

/**
 * @typedef {Object} RouteStop
 * @property {string} id
 * @property {string} label
 * @property {string | null} estimatedTime
 * @property {string | null} status
 */

/**
 * @typedef {Object} Route
 * @property {string} id
 * @property {string} name
 * @property {boolean} isActive
 * @property {string | null} cutoffTime
 * @property {RouteStop[]} stops
 */

/**
 * @typedef {Object} Vehicle
 * @property {string} id
 * @property {string | null} plate
 * @property {string | null} driverName
 * @property {string | null} routeName
 * @property {string | null} status
 * @property {number | null} occupancy
 * @property {number | null} capacity
 * @property {string | null} updatedAt
 */

/**
 * @typedef {Object} Payment
 * @property {string} id
 * @property {string | null} passengerName
 * @property {number | null} amount
 * @property {string | null} status
 * @property {string | null} dueDate
 * @property {string | null} method
 */

/**
 * @typedef {Object} UserProfile
 * @property {string} id
 * @property {string | null} name
 * @property {string | null} guardianName
 * @property {string | null} routeName
 * @property {string | null} status
 */

/**
 * @typedef {Object} Trip
 * @property {string} id
 * @property {boolean} isActive
 * @property {string | null} routeName
 * @property {RouteStop | null} nextStop
 */

/**
 * @typedef {Object} AdminMetric
 * @property {string} id
 * @property {string} label
 * @property {number | null} value
 * @property {string | null} helper
 * @property {"blue" | "green" | "red"} tone
 */

/**
 * @typedef {Object} AdminSettings
 * @property {string} id
 * @property {string | null} name
 * @property {string | null} confirmationCutoff
 * @property {string | null} reminderTime
 */

/**
 * @typedef {Object} AppData
 * @property {UserProfile | null} profile
 * @property {Route | null} passengerRoute
 * @property {Trip | null} driverTrip
 * @property {Payment | null} passengerPayment
 * @property {Passenger[]} passengers
 * @property {Vehicle[]} vehicles
 * @property {Payment[]} payments
 * @property {AdminMetric[]} adminMetrics
 * @property {AdminSettings | null} adminSettings
 */

export {};

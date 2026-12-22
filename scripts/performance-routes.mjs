/** @param {string} value */
export function getAuditRoutes(value) {
  const routes = [...new Set(value.split(',').map((route) => route.trim()))];
  if (
    routes.some((route) => !/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/u.test(route))
  ) {
    throw new Error(
      '--routes deve contenere percorsi locali separati da virgole.',
    );
  }
  return routes;
}

/** @param {string} route @param {number} sample */
export function getReportName(route, sample) {
  return `${encodeURIComponent(route)}-${String(sample)}`;
}

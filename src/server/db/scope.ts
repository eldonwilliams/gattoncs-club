export function hasScope(scopes: string[], scope: string): boolean {
  let scopeComponents = scope.split(".");
  // scope.inner.*
  let matchedScopes = scopes.filter((currentScope) => {
    let matchAll = false;
    return currentScope
      .split(".")
      .map((currentScopeComponent, i) => {
        if (matchAll) return true;
        if (currentScopeComponent === "*") {
          matchAll = true;
          return true;
        }
        if (currentScopeComponent === scopeComponents[i] ) {
          return true;
        }
        return false;
      })
      .reduce((pv, cv) => pv && cv, true);
  });
  return matchedScopes.length > 0;
}

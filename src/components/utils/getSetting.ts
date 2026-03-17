export function getSetting(key: string, fallback: any) {
    return window.calculationToolsNestSettings[key] !== undefined 
        ? window.calculationToolsNestSettings[key] 
        : fallback;
}
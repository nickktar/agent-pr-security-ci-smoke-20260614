export function safeEcho(input) {
  return String(input).slice(0, 100);
}

console.log(safeEcho('sandbox ok'));

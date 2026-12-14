/**
 * 返回问候语，例如 greet('Ada') 得到 'Hello, Ada!'。
 *
 * 名字会原样嵌入问候语中，不做转义或裁剪。
 *
 * @param {string} name 要问候的名字。
 * @returns {string} 形如 `Hello, <name>!` 的问候语。
 * @example greet('Ada'); // 'Hello, Ada!'
 */
export function greet(name) {
  return `Hello, ${name}!`;
}

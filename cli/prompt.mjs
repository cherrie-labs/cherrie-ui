// 터미널 질문. 입력이 터미널이 아니면 묻지 않고 null 을 돌려줘 호출한 쪽이 기본값이나 실패를 고르게 한다.
import readline from "node:readline/promises";

export const canAsk = (io) => Boolean(io.stdin?.isTTY);

async function ask(question, io) {
  const rl = readline.createInterface({ input: io.stdin, output: io.stderr });
  try {
    return (await rl.question(question)).trim();
  } finally {
    rl.close();
  }
}

/** y/n 질문. 물을 수 없으면 null */
export async function confirm(question, io, def = false) {
  if (!canAsk(io)) return null;
  const hint = def ? "[Y/n]" : "[y/N]";
  const answer = (await ask(`${question} ${hint} `, io)).toLowerCase();
  if (answer === "") return def;
  return answer === "y" || answer === "yes" || answer === "예";
}

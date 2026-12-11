// 소비자 시험: @cherrie-labs/ui/headless 를 쓰는 대표 코드. check-consumer.mjs 가 npm pack 결과를 깐 자리에서 tsc 로 검사한다.
// 「쓰지 않은 오류 기대 지시문」(TS2578)이 나면 그 자리 타입이 any 로 샌 것이다(반례 확인).
import { dialog, drawer, menu, combobox, specs, createMachine, flag, ariaBool, ref, bundle } from "@cherrie-labs/ui/headless";
import type { ComponentSpec, Effect, Machine, MachineInit, PropBundle, Ref } from "@cherrie-labs/ui/headless";

const init: MachineInit = { name: "dialog", options: {}, ids: {}, items: {} };
const machine: Machine = dialog.create(init);
machine.send({ type: "open" });
const effects: Effect[] = machine.takeEffects();
const root: PropBundle | null = machine.props("root");
const all: ComponentSpec[] = [dialog, drawer, menu, combobox, ...specs];
const item: Ref = ref("item", "a");
const props: PropBundle = bundle({ role: "dialog", "aria-modal": true }, { click: (e) => e.preventDefault() });
const on: boolean = flag(1);
const pressed: "true" | "false" = ariaBool(0);

type Toggle = { open: boolean };
const toggle = createMachine<Toggle>({
  initial: { open: false },
  transition: (s, e) => (e.type === "toggle" ? { open: !s.open } : s),
  props: (s) => bundle({ "data-open": flag(s.open) })
});
const state: Toggle = toggle.getState();
const first = machine.takeRequests()[0];
const requested: unknown = first?.value;

// @ts-expect-error 부위 참조의 열쇠는 문자열이다
ref("item", 1);
// @ts-expect-error 기계 정의에는 initial 이 있어야 한다
createMachine<Toggle>({ transition: (s: Toggle) => s, props: () => null });
// @ts-expect-error 효과 종류는 정해진 이름뿐이다
const wrong: Effect = { type: "explode", target: item };

export { root, all, effects, props, on, pressed, state, requested, wrong };

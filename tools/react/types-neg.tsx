// .d.ts 반례: 잘못 쓴 코드는 tsc 가 막아야 한다. 막지 않으면 「쓰이지 않은 @ts-expect-error」로 tsc 가 실패한다.
//   test-react.mjs --only types 가 types-check.tsx 와 함께 돌린다
import * as React from 'react';
import { Dialog, Menu, Combobox, Button, Stack, Text, Table, StatusDot, Heading, TextField, Divider, List, TreeList, MultiSelect, Timestamp, Composer, DataTable } from '../../src/react/index.js';
import * as Pub from '../../src/react/index.js';
import type { ApiOf } from '../../src/react/index.js';

export const bad = () => {
  const dlgApi = React.useRef<ApiOf<typeof Dialog> | null>(null);

  const input = React.useRef<HTMLInputElement>(null);
  return (
    <>
      {/* @ts-expect-error 없는 크기 */}
      <Dialog.Content size="xl" />
      {/* @ts-expect-error value 는 글자(또는 null). 숫자는 안 된다 */}
      <Combobox value={1} />
      {/* @ts-expect-error open 은 참·거짓 */}
      <Dialog open="yes" />
      {/* @ts-expect-error onOpenChange 는 참·거짓을 받는다 */}
      <Dialog onOpenChange={(v: number) => v} />
      {/* @ts-expect-error 없는 tone */}
      <Menu.Item tone="warning" />
      {/* @ts-expect-error 명령형 API 의 이름은 코어 명세에서 읽는다(없는 이름은 막힌다) */}
      <button onClick={() => dlgApi.current?.opne()} />
      {/* @ts-expect-error 다른 부품의 API 를 받는 ref 는 맞지 않는다(Dialog API 에는 setOptions 가 없다) */}
      <Combobox apiRef={dlgApi} />
      {/* @ts-expect-error 오타(없는 옵션) */}
      <Dialog opne />
      {/* @ts-expect-error ref 요소는 부위 태그(<dialog>)의 것 */}
      <Dialog.Overlay ref={input} />
      {/* @ts-expect-error 시트 꼴은 공급자 하나가 정한다(<Dialog sheet>). Overlay 에는 sheet 가 없다 */}
      <Dialog.Overlay sheet />
      {/* @ts-expect-error sheet 는 참·거짓이다 */}
      <Dialog sheet="no" />
      {/* @ts-expect-error name 은 글자(폼 이름)다 */}
      <MultiSelect name />
      {/* @ts-expect-error Combobox name 도 글자다 */}
      <Combobox name={true} />
      {/* @ts-expect-error List 는 고른 것이 없으면 null 을 알린다. string 만 받는 처리기는 안 된다 */}
      <List onValueChange={(v: string) => v} />
      {/* @ts-expect-error TreeList value 도 null 을 알린다 */}
      <TreeList onValueChange={(v: string) => v} />
      {/* @ts-expect-error expanded 는 글자 목록 */}
      <TreeList expanded="p" />
      {/* @ts-expect-error 만들어 넣는 부위는 공개 부위가 아니다 */}
      <Combobox.Listbox />
      {/* @ts-expect-error 없는 단추 모양 */}
      <Button variant="fancy" />
      {/* @ts-expect-error 참·거짓 변형에 글자 */}
      <Button block="yes" />
      {/* @ts-expect-error 없는 간격 */}
      <Stack gap={5} />
      {/* @ts-expect-error clamp 는 2·3 만 */}
      <Text clamp={4} />
      {/* @ts-expect-error 칸 변형은 부위마다 다르다(Table 에는 column 이 없다) */}
      <Table column="num" />
      {/* @ts-expect-error ref 요소는 부위 태그(<button>)의 것 */}
      <Button ref={input} />
      {/* @ts-expect-error 없는 tone */}
      <StatusDot tone="purple" />
      {/* @ts-expect-error 단추 변형 이름은 iconOnly 다(네이티브 icon 속성이 아니다) */}
      <Button icon />
      {/* @ts-expect-error 제목 글자 크기 변형은 size 다 */}
      <Heading level="1" />
      {/* @ts-expect-error 입력 칸의 size 는 크기 변형이라 숫자(네이티브 size)를 받지 않는다 */}
      <TextField size={20} />
      {/* @ts-expect-error 구분선 방향은 orientation 이다 */}
      <Divider vertical />
      {/* @ts-expect-error disabled 는 참·거짓이다(마크업의 aria-disabled 글자가 아니다) */}
      <Composer disabled="true" />
      {/* @ts-expect-error now 는 Date 나 글자다 */}
      <Timestamp now={1765324800000} />
      {/* @ts-expect-error 그리기 없는 Chart 는 공개하지 않는다(대응표 unpublished) */}
      <Pub.Chart />
      {/* @ts-expect-error 그리기 없는 Mermaid 도 공개하지 않는다 */}
      <Pub.Mermaid />
      {/* @ts-expect-error DataTable 쪽당 개수는 제어 값 pageSize·defaultPageSize 하나다(옵션 prop size 는 없다) */}
      <DataTable size={10} />
      {/* @ts-expect-error DataTable 고른 행은 행 key(글자) 배열이다 */}
      <DataTable selected={[1, 2]} />
      {/* @ts-expect-error DataTable 쪽은 수다 */}
      <DataTable page="2" />
      {/* 양성: onSelectedChange 가 넘기는 배열은 string[] 이다(useState<string[]> 의 setState 를 그대로 준다). 받는 prop 은 읽기 전용 배열도 받는다 */}
      <DataTable selected={['a'] as readonly string[]} onSelectedChange={(keys: string[]) => keys.length} />
      {/* @ts-expect-error onSelectedChange 가 넘기는 것은 글자 배열이다 */}
      <DataTable onSelectedChange={(keys: number[]) => keys.length} />
      {/* @ts-expect-error DataTable 쪽당 개수는 수다 */}
      <DataTable pageSize="10" />
      {/* @ts-expect-error onSearchChange 는 검색어(글자)를 넘긴다 */}
      <DataTable onSearchChange={(q: number) => q} />
    </>
  );
};

"""「React로 쓰기」 자료(react_doc.py) 시험. python3 examples/sample-site/system/test_react_doc.py

  - 선언 읽기: 제네릭 없는 공급자, 인자 하나인 StaticPart, 부위 없는 공급자를 견딘다
  - 폴더 잇기: @cherrie-labs/ui/react 가 내보내는 부품이 모두 컴포넌트 폴더에 이어진다(빠지면 build 가 멈춘다)
  - 부위 구조 코드: 뿌리가 하나이고 표·svg·목록의 부모·자식이 유효하다
  - 설명: 구현 파일 경로가 든 문장은 공개 쪽에 싣지 않는다
  - 타입: 만든 코드 전부를 `return ( … )` 에 넣어 tsc 로 본다(tools/react 의 tsconfig 와 타입). tools/react 의존이 없으면 건너뛴다.
    CI(환경 변수 CI)에서는 건너뛰지 않고 실패한다
"""
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(ROOT / "scripts"))
import react_doc as rd  # noqa: E402

TSC = ROOT / "tools" / "react" / "node_modules" / ".bin" / "tsc"


class Declarations(unittest.TestCase):
    def test_tolerates_bare_shapes(self):
        text = ('export declare const Bare: ((props: ProviderProps) => React.ReactElement) & {\n  useApi(): null;\n  Headless: HeadlessComponent;\n};\n\n'
                'export declare const One: StaticPart<"div"> & {\n  Item: StaticPart<"span">;\n};\n\n'
                'export declare const Lone: StaticPart<"hr", { children?: never }>;\n')
        d = rd.declarations(text)
        self.assertEqual(d["Bare"]["provider"], {"props": [], "api": []})
        self.assertEqual(d["Bare"]["parts"], [])
        self.assertEqual(d["One"]["props"], [])
        self.assertEqual(d["One"]["parts"], [("Item", "span", [], False)])
        self.assertTrue(d["Lone"]["childless"])

    def test_provider_props_and_api(self):
        d = rd.declarations()["Dialog"]
        self.assertEqual(d["provider"]["api"], ["open", "close"])
        control, options = rd.control_values(d["provider"]["props"])
        self.assertEqual(control, [{"value": "open", "default": "defaultOpen", "change": "onOpenChange"}])
        self.assertTrue(any(o.startswith("alert?:") for o in options))


class NamedExports(unittest.TestCase):
    def test_part_exports_are_not_components(self):
        """부위의 이름 붙은 내보내기(DialogTrigger)는 부품으로 읽지 않는다"""
        decls = rd.declarations()
        self.assertIn("Dialog", decls)
        self.assertNotIn("DialogTrigger", decls)
        self.assertIn("DialogTrigger", (rd.DTS.parent / "Dialog.d.ts").read_text())

    def test_server_note_names_the_export(self):
        """「React로 쓰기」 절이 예 앞에서 "use client" 와 이름 붙은 내보내기를 알린다. 부위가 없는 부품에는 싣지 않는다"""
        built = rd.build()
        text = "\n".join(rd.markdown("Dialog", built["Dialog"], "헤드리스 층"))
        self.assertIn('"use client"', text)
        self.assertIn("`<Dialog.Trigger>` → `<DialogTrigger>`", text)
        self.assertIn("`@cherrie-labs/ui/react/dialog`", text)
        paths = rd.entry_paths()
        self.assertEqual(paths["DataTableRoot"], "@cherrie-labs/ui/react/data-table")
        self.assertEqual(paths["OtpInput"], "@cherrie-labs/ui/react/otp-input")
        self.assertEqual(paths["AvatarGroup"], "@cherrie-labs/ui/react/avatar")
        self.assertLess(text.index('"use client"'), text.index("```jsx"))
        self.assertEqual(rd.server_note([{"parts": [{"name": "Spinner"}]}], "헤드리스 층"), "")

    def test_doc_example_markers_stay_out_of_public_pages(self):
        """문서 예 시험의 표지 줄은 공개 쪽으로 옮길 때 빠진다. 코드 블록은 남는다"""
        from public_scope import clean_md
        out = clean_md("글\n\n<!-- doc-example: using-dialog -->\n```jsx\n<Dialog />\n```\n")
        self.assertNotIn("doc-example", out)
        self.assertIn("<Dialog />", out)


class Build(unittest.TestCase):
    def test_every_export_has_a_page(self):
        built = rd.build()
        names = {i["name"] for items in built.values() for i in items}
        self.assertEqual(names, set(rd.declarations()))
        for folder in built:
            self.assertTrue((ROOT / "components" / folder / "README.md").exists(), folder)
        home = {i["name"]: f for f, items in built.items() for i in items}
        self.assertEqual(home["Sidebar"], "SidebarNav")
        self.assertEqual(home["Upload"], "FileUpload")

    def test_examples_are_single_rooted(self):
        for items in rd.build().values():
            for item in items:
                self.assertTrue(item["examples"], item["name"])
                for code in item["examples"]:
                    lines = code.split("\n")
                    self.assertFalse(lines[0].startswith(" "), code)
                    self.assertEqual([l for l in lines[1:-1] if not l.startswith(" ")], [], f"{item['name']}: 뿌리가 둘 이상이다\n{code}")

    def test_table_family_is_valid_dom(self):
        flat = {i["name"]: i for items in rd.build().values() for i in items}
        table = flat["Table"]["examples"][0]
        self.assertTrue(table.startswith("<Table.Wrap>\n  <Table>\n    <Table.Head>\n      <Table.Row>\n        <Table.HeaderCell>"), table)
        self.assertIn("<Table.Body>\n      <Table.Row>\n        <Table.Cell>", table)
        self.assertIn("<svg>\n              <Table.SortUp />", table)
        self.assertIn("<DataTable.Table>\n        <thead>\n          <tr>\n            <DataTable.ColumnHeader>", flat["DataTable"]["examples"][0])
        self.assertTrue(flat["TextField"]["examples"][0].startswith("<TextField.Field>"))
        # 부모가 정해진 요소가 엉뚱한 부모 아래에 있으면 잡는다
        bad = rd.Node("div", "div", [rd.Node("X.Row", "tr")])
        self.assertTrue(rd.dom_problems(bad))
        self.assertEqual(rd.dom_problems(rd.fix_dom(bad)), [])

    def test_notes_drop_implementation_paths(self):
        self.assertEqual(rd.public_note("검사는 폼의 표지가 따로 한다(field.js). 여러 줄은 as 로 바꾼다."), "여러 줄은 as 로 바꾼다.")
        self.assertEqual(rd.public_note("바닐라에서는 src/js/00-core.js 가 단다"), "")
        for items in rd.build().values():
            for item in items:
                for row in item["parts"]:
                    self.assertIsNone(rd.INTERNAL.search(row["note"]), f"{row['name']}: {row['note']}")


class Types(unittest.TestCase):
    def test_examples_pass_tsc(self):
        if not TSC.exists():
            if os.environ.get("CI"):
                self.fail("tools/react 의 의존이 없다. npm ci --prefix tools/react")
            self.skipTest("tools/react 의 의존이 없어 tsc 검사를 건너뛴다(npm ci --prefix tools/react)")
        items = [i for items in rd.build().values() for i in items]
        names = sorted(i["name"] for i in items)
        src = ['import * as React from "react";', f'import {{ {", ".join(names)} }} from "../../../src/react/index.js";', ""]
        count = 0
        for item in items:
            for n, code in enumerate(item["examples"]):
                body = "\n".join("    " + l for l in code.split("\n"))
                src += [f"export function {item['name']}{n}() {{", "  return (", body, "  );", "}", ""]
                count += 1
        # tools/react 안에 두어야 그 폴더의 tsconfig(타입 뿌리 · react 경로)가 그대로 먹는다. 끝나면 지운다
        with tempfile.TemporaryDirectory(dir=ROOT / "tools" / "react", prefix=".react-doc-") as d:
            (Path(d) / "examples.tsx").write_text("\n".join(src))
            (Path(d) / "tsconfig.json").write_text('{ "extends": "../tsconfig.json", "files": ["examples.tsx"] }\n')
            r = subprocess.run([str(TSC), "-p", str(Path(d) / "tsconfig.json")], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, f"부위 구조 코드 {count}개 가운데 tsc 가 막은 것:\n{r.stdout[:4000]}")


if __name__ == "__main__":
    unittest.main()

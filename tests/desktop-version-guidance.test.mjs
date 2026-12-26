import test from "node:test"
import assert from "node:assert/strict"
import { access, readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

void test("obsolete desktop-version maintenance artifacts are removed from docs", async () => {
  await assert.rejects(access(path.join(docsRoot, "scripts", ["version", "monitor"].join("-") + ".js")))
  await assert.rejects(access(path.join(docsRoot, "shared", "src", "version.ts")))
  await assert.rejects(access(path.join(docsRoot, ".github", "workflows", ["version", "monitor"].join("-") + ".yml")))
})

void test("shared index no longer re-exports the retired local version helper", async () => {
  const content = await readFile(path.join(docsRoot, "shared", "src", "index.ts"), "utf8")
  assert.doesNotMatch(content, /export\s+\*\s+from\s+['"]\.\/version['"]/)
})

void test("repository guidance points readers to the release repository for desktop versions", async () => {
  const readme = await readFile(path.join(docsRoot, "README.md"), "utf8")
  const readmeCn = await readFile(path.join(docsRoot, "README_cn.md"), "utf8")

  assert.match(readme, /\[Releases \(latest and earlier versions\)\]\(https:\/\/github\.com\/HagiCode-org\/SuperDucky\.Release\/releases\)/)
  assert.match(readme, /\[Download from the Microsoft Store\]\(https:\/\/apps\.microsoft\.com\/detail\/9ndbtdkqbx30\)/)

  assert.match(readmeCn, /\[发行版\(最新版与历史版本\)\]\(https:\/\/github\.com\/HagiCode-org\/SuperDucky\.Release\/releases\)/)
  assert.match(readmeCn, /\[从 Microsoft Store 获取\]\(https:\/\/apps\.microsoft\.com\/detail\/9ndbtdkqbx30\)/)
})

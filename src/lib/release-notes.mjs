import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const LIB_DIR = path.dirname(fileURLToPath(import.meta.url))
const RELEASE_NOTES_DATA_DIR = path.resolve(process.cwd(), "src", "data", "release-notes")
const SOURCE_RELEASE_NOTES_DATA_DIR = path.resolve(LIB_DIR, "..", "data", "release-notes")
const RELEASE_NOTES_INDEX_PATH = path.join(RELEASE_NOTES_DATA_DIR, "index.json")

function resolveReleaseNotesDataDir() {
  if (fs.existsSync(RELEASE_NOTES_INDEX_PATH)) {
    return RELEASE_NOTES_DATA_DIR
  }

  return SOURCE_RELEASE_NOTES_DATA_DIR
}

function readJsonFile(filePath, fallback) {
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return fallback
  }

  return JSON.parse(fs.readFileSync(filePath, "utf8"))
}

export function loadManagedReleaseNotesIndex(indexPath = path.join(resolveReleaseNotesDataDir(), "index.json")) {
  return readJsonFile(indexPath, {
    generatedAt: null,
    source: null,
    entries: [],
  })
}

export function loadManagedReleaseNotesDetails(indexPayload, dataDir = resolveReleaseNotesDataDir()) {
  const entries = Array.isArray(indexPayload?.entries) ? indexPayload.entries : []
  const details = new Map()

  for (const entry of entries) {
    const detailPath = typeof entry?.detailPath === "string" ? entry.detailPath.trim() : ""
    if (detailPath.length === 0) {
      continue
    }

    const absolutePath = path.join(dataDir, detailPath)
    const detailPayload = readJsonFile(absolutePath, null)
    if (detailPayload) {
      details.set(entry.tag, detailPayload)
      details.set(detailPath, detailPayload)
    }
  }

  return details
}

export function getReleaseNotesLandingCopy(locale = "zh-CN") {
  const copyByLocale = {
    "zh-CN": {
      intro: "SuperDucky 各版本的更新说明，最新版本在最前面。",
      empty: "这里还没有发布任何版本更新说明。",
      repositoryLabel: "个仓库",
      commitLabel: "次提交",
    },
    en: {
      intro: "Release notes for SuperDucky, newest version first.",
      empty: "No release notes have been published here yet.",
      repositoryLabel: "repositories",
      commitLabel: "commits",
    },
    "zh-Hant": {
      intro: "SuperDucky 各版本的更新說明，最新版本在最前面。",
      empty: "這裡還沒有發布任何版本更新說明。",
      repositoryLabel: "個倉庫",
      commitLabel: "次提交",
    },
    "ja-JP": {
      intro: "SuperDucky の各バージョンのリリースノートです。新しいバージョンが先頭に表示されます。",
      empty: "ここにはまだリリースノートが公開されていません。",
      repositoryLabel: "リポジトリ",
      commitLabel: "コミット",
    },
    "ko-KR": {
      intro: "SuperDucky의 버전별 릴리스 노트입니다. 최신 버전이 맨 위에 표시됩니다.",
      empty: "여기에는 아직 게시된 릴리스 노트가 없습니다.",
      repositoryLabel: "저장소",
      commitLabel: "커밋",
    },
    "de-DE": {
      intro: "Release-Notes zu SuperDucky, die neueste Version zuerst.",
      empty: "Hier wurden noch keine Release-Notes veröffentlicht.",
      repositoryLabel: "Repos",
      commitLabel: "Commits",
    },
    "fr-FR": {
      intro: "Notes de version de SuperDucky, la plus récente en premier.",
      empty: "Aucune note de version n’a encore été publiée ici.",
      repositoryLabel: "dépôts",
      commitLabel: "commits",
    },
    "es-ES": {
      intro: "Notas de versión de SuperDucky, con la más reciente primero.",
      empty: "Aquí todavía no se ha publicado ninguna nota de versión.",
      repositoryLabel: "repositorios",
      commitLabel: "commits",
    },
    "pt-BR": {
      intro: "Notas de versão do SuperDucky, da mais recente para a mais antiga.",
      empty: "Ainda não há notas de versão publicadas aqui.",
      repositoryLabel: "repositórios",
      commitLabel: "commits",
    },
    "ru-RU": {
      intro: "Заметки о выпусках SuperDucky, начиная с самой новой версии.",
      empty: "Здесь пока не опубликовано ни одной заметки о выпуске.",
      repositoryLabel: "репозиториев",
      commitLabel: "коммитов",
    },
  }

  return copyByLocale[locale] ?? copyByLocale.en
}

function resolveReleaseNotesLandingPath(locale = "zh-CN") {
  if (locale === "zh-CN") {
    return "/release-notes/"
  }

  if (locale === "en" || locale === "en-US") {
    return "/en-US/release-notes/"
  }

  return `/${locale}/release-notes/`
}

// The synchronized summary and body are single-language (English) for every route. The locale only
// selects the landing URL and the page chrome from getReleaseNotesLandingCopy.
export function getReleaseNotesLandingEntries(indexPayload, locale = "zh-CN", detailEntries = new Map()) {
  const entries = Array.isArray(indexPayload?.entries) ? indexPayload.entries : []
  const landingPath = resolveReleaseNotesLandingPath(locale)

  return entries.map((entry) => {
    const repositoryCount = Array.isArray(entry.repositoryRanges) ? entry.repositoryRanges.length : 0
    const totalCommitCount = typeof entry.totalCommitCount === "number" ? entry.totalCommitCount : 0
    const detailEntry = detailEntries.get(entry.tag) ?? detailEntries.get(entry.detailPath ?? "") ?? null

    return {
      tag: entry.displayTag ?? entry.tag,
      anchorId: entry.anchorId ?? "",
      anchorHref: entry.anchorId ? `${landingPath}#${entry.anchorId}` : landingPath,
      releaseDate: typeof entry.releaseDate === "string" && entry.releaseDate.length > 0 ? entry.releaseDate : null,
      summary: typeof entry.summary === "string" ? entry.summary : "",
      bodyHtml: typeof detailEntry?.bodyHtml === "string" ? detailEntry.bodyHtml : "",
      repositoryCount,
      totalCommitCount,
    }
  })
}

export function getReleaseNotesTocItems(indexPayload, locale = "zh-CN") {
  return getReleaseNotesLandingEntries(indexPayload, locale)
    .map((entry) => ({
      text: entry.tag,
      slug: entry.anchorId,
      href: entry.anchorHref,
    }))
    .filter((entry) => entry.slug)
}

export function getManagedReleaseNotesLanding(locale = "zh-CN") {
  const indexPayload = loadManagedReleaseNotesIndex()
  const detailEntries = loadManagedReleaseNotesDetails(indexPayload)

  return {
    copy: getReleaseNotesLandingCopy(locale),
    entries: getReleaseNotesLandingEntries(indexPayload, locale, detailEntries),
  }
}

export function getManagedReleaseNotesToc(locale = "zh-CN") {
  const indexPayload = loadManagedReleaseNotesIndex()
  return getReleaseNotesTocItems(indexPayload, locale)
}

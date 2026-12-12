import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const sourceScript = fileURLToPath(
	new URL("./verify-public-content.mjs", import.meta.url),
);
const workflowSource = fs.readFileSync(
	fileURLToPath(new URL("../.github/workflows/verify.yml", import.meta.url)),
	"utf8",
);

assert.match(workflowSource, /Validate the real Blog content sync contract/);
assert.match(workflowSource, /BLOG_REPO_DISPATCH_TOKEN/);
assert.match(workflowSource, /createDispatchEvent/);
assert.match(workflowSource, /blog-content-updated/);
assert.match(workflowSource, /posts\/sayori-diary\/\*/);
assert.doesNotMatch(workflowSource, /sayori-home/);
assert.doesNotMatch(workflowSource, /(?:ghp_|github_pat_)[A-Za-z0-9_]+/);

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "public-content-verify-"));

try {
	const root = path.join(tmpRoot, "sayori-articles");
	const scriptPath = path.join(root, "scripts", "verify-public-content.mjs");
	write(scriptPath, fs.readFileSync(sourceScript, "utf8"));
	createValidFixture(root);

	const valid = run(scriptPath);
	assert.equal(valid.status, 0, valid.stderr || valid.stdout);

	const catalogPath = path.join(root, "home", "games.json");
	const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
	delete catalog.locales.ja.games.retrace;
	catalog.games[0].repo = "../other";
	writeJson(catalogPath, catalog);
	const badCatalog = run(scriptPath);
	assert.equal(badCatalog.status, 1);
	assert.match(badCatalog.stderr, /invalid repo: retrace/);
	assert.match(badCatalog.stderr, /missing ja summary: retrace/);
	createValidFixture(root);

	fs.rmSync(path.join(root, "anime", "assets", "watching", "cover.webp"));
	const missingCover = run(scriptPath);
	assert.equal(missingCover.status, 1);
	assert.match(missingCover.stderr, /missing local asset: anime\/assets\/watching\/cover\.webp/);
	write(path.join(root, "anime", "assets", "watching", "cover.webp"), "asset");

	fs.rmSync(path.join(root, "home"), { recursive: true, force: true });
	const missingDirectory = run(scriptPath);
	assert.equal(missingDirectory.status, 1);
	assert.match(missingDirectory.stderr, /required directory missing: home/);
	createValidFixture(root);

	const missingFrontmatterPath = path.join(root, "posts", "missing-frontmatter.md");
	write(missingFrontmatterPath, "Published without metadata.\n");
	const missingFrontmatter = run(scriptPath);
	assert.equal(missingFrontmatter.status, 1);
	assert.match(missingFrontmatter.stderr, /content requires frontmatter: posts\/missing-frontmatter\.md/);
	fs.rmSync(missingFrontmatterPath);

	const duplicateSlugPath = path.join(root, "posts", "bom-post.md");
	write(duplicateSlugPath, "---\ntitle: Duplicate Slug\ndraft: false\n---\n");
	write(path.join(root, "posts", "bom-post.en.md"), "---\ntitle: Duplicate Slug\ndraft: false\nlang: en\n---\n\nPublished.\n");
	const duplicateSlug = run(scriptPath);
	assert.equal(duplicateSlug.status, 1);
	assert.match(duplicateSlug.stderr, /duplicate public slug bom-post/);
	fs.rmSync(path.join(root, "posts", "bom-post.en.md"));
	const missingTranslation = run(scriptPath);
	assert.equal(missingTranslation.status, 1);
	assert.match(missingTranslation.stderr, /missing English translation: posts\/bom-post\.md/);
} finally {
	fs.rmSync(tmpRoot, { recursive: true, force: true });
}

function createValidFixture(root) {
	for (const directory of [
		"posts", "essays", "friends", "home", "site", "anime/watching",
		"anime/completed", "anime/planned", "anime/assets/watching", "anime/assets/completed",
		"anime/assets/planned", "assets/profile",
		"assets/banner/desktop", "assets/banner/mobile", "assets/music/cover", "assets/sponsor",
	]) {
		fs.mkdirSync(path.join(root, directory), { recursive: true });
	}

	const langs = ["zh", "en", "ja", "fr", "ko", "es", "de", "pt-br"];
	const labels = Object.fromEntries("title intro all puzzle chase story source windows touch code lead".split(" ").map(key => [key, key]));
	writeJson(path.join(root, "home", "games.json"), {
		games: [{ id: "retrace", name: "Retrace", genre: "puzzle" }],
		locales: Object.fromEntries(langs.map(lang => [lang, { ...labels, games: { retrace: "Echo" } }])),
	});
	for (const lang of langs) {
		writeJson(path.join(root, "home", `surface.${lang}.json`), {
			meta: {}, surface: {}, profile: {}, services: {}, external: "https://example.invalid/",
		});
		writeJson(path.join(root, "home", `about.${lang}.json`), {
			meta: {}, letter: {}, faq: {}, contact: {},
		});
		writeJson(path.join(root, "home", `truth.${lang}.json`), {
			responses: {}, eggs: {}, fallback: [], greeting: "hello",
		});
	}

	writeJson(path.join(root, "site", "profile.json"), {
		name: "Test", avatar: "avatar.webp", links: [{ url: "https://example.invalid/" }],
	});
	writeJson(path.join(root, "site", "banner.json"), {
		desktop: ["1.webp"], mobile: ["1.webp"],
	});
	writeJson(path.join(root, "site", "navigation.json"), { links: [] });
	writeJson(path.join(root, "site", "announcement.json"), {});
	writeJson(path.join(root, "site", "sponsor.json"), { supporters: [] });
	writeJson(path.join(root, "site", "music.json"), {
		tracks: [{ title: "Song", cover: "cover/song.webp" }],
	});
	write(path.join(root, "site", "sponsor.md"), "---\ntitle: Sponsor\n---\n");

	write(path.join(root, "assets", "profile", "avatar.webp"), "asset");
	write(path.join(root, "assets", "banner", "desktop", "1.webp"), "asset");
	write(path.join(root, "assets", "banner", "mobile", "1.webp"), "asset");
	write(path.join(root, "assets", "music", "cover", "song.webp"), "asset");
	write(path.join(root, "assets", "sponsor", "code.png"), "asset");
	write(path.join(root, "anime", "assets", "watching", "cover.webp"), "asset");
	write(
		path.join(root, "anime", "watching", "show.md"),
		"---\ntitle: Show\nstatus: watching\ncover: cover.webp\n---\n",
	);
	write(
		path.join(root, "posts", "bom-post", "bom-post.md"),
		"\uFEFF---\ntitle: BOM Post\ndraft: false\n---\n\nPublished.\n",
	);
	write(
		path.join(root, "posts", "bom-post", "bom-post.en.md"),
		"---\ntitle: BOM Post\ndraft: false\nlang: en\n---\n\nPublished.\n",
	);
}

function run(scriptPath) {
	return spawnSync(process.execPath, [scriptPath], { encoding: "utf8" });
}

function writeJson(filePath, value) {
	write(filePath, `${JSON.stringify(value)}\n`);
}

function write(filePath, value) {
	fs.mkdirSync(path.dirname(filePath), { recursive: true });
	fs.writeFileSync(filePath, value, "utf8");
}

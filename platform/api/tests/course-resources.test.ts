import test from "node:test";
import assert from "node:assert/strict";
import { courseResourcePacks } from "../prisma/course-resource-packs.js";

test("course resource register covers published courses and provisional Bible Studies packs", () => {
  assert.equal(courseResourcePacks.length, 75);
  assert.equal(courseResourcePacks.filter(pack => pack.coursePublished).length, 68);
  assert.equal(courseResourcePacks.filter(pack => !pack.coursePublished).length, 7);
  const slugs = courseResourcePacks.map(pack => pack.courseSlug);
  assert.equal(new Set(slugs).size, slugs.length, "course slugs must be unique");
  for (const pack of courseResourcePacks) {
    assert.ok(pack.courseSlug && pack.courseTitle && pack.discipline);
    assert.ok(pack.year >= 1 && pack.year <= 7);
    assert.equal(pack.resources.length, 3, `${pack.courseSlug} must have three baseline resources`);
    const urls = pack.resources.map(resource => resource.url);
    assert.equal(new Set(urls).size, urls.length, `${pack.courseSlug} contains duplicate resource URLs`);
    for (const resource of pack.resources) {
      assert.ok(resource.title.length >= 3);
      assert.ok(resource.description.length >= 20);
      assert.equal(new URL(resource.url).protocol, "https:");
      assert.ok(resource.kind && resource.access && resource.note);
      assert.doesNotMatch(resource.title + resource.description, /placeholder|lorem ipsum|todo/i);
    }
  }
});

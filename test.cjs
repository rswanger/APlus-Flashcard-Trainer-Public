const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const path = require("node:path");
const root = __dirname;
const manifest = JSON.parse(fs.readFileSync(path.join(root, "decks/manifest.json"), "utf8"));
const cards = manifest.flatMap(m => JSON.parse(fs.readFileSync(path.join(root, "decks", m.file), "utf8")));
const original = JSON.parse(JSON.stringify(cards));
assert.equal(cards.length, 235);
assert.equal(new Set(cards.map(c => c.id)).size, 235);
assert.deepEqual(cards.sort((a,b)=>a.id.localeCompare(b.id)),original.sort((a,b)=>a.id.localeCompare(b.id)));

class El {
    constructor(tagName = "DIV") {
        this.tagName = tagName;
        this.style = {};
        this.dataset = {};
        this.children = [];
        this.value = "";
        this.classList = { toggle() {} };
    }
    replaceChildren() { this.children = []; }
    append(...v) { this.children.push(...v); }
    addEventListener() {}
    setAttribute() {}
    click() { this.onclick?.(); }
}

async function testRuntime(protocol) {
    const els = new Map();
    const $ = id => {
        if (!els.has(id)) els.set(id, new El());
        return els.get(id);
    };
    const stored = new Map();
    const first = cards.find(c => c.module === 5);
    const priorState = { [first.id]: { streak: 3, attempts: 4, correct: 3 } };
    stored.set("a-plus-trainer-v1", JSON.stringify({
        cards: original, progress: priorState, selected: [5], mode: "mastery", types: ["Term","Fact"]
    }));
    const modes = ["mastery","practice","mastered"].map(mode => {
        const e = new El("BUTTON");
        e.dataset.mode = mode;
        return e;
    });
    const ctx = vm.createContext({
        console, window: {}, location: {protocol},
        fetch: async url => ({
            ok: true,
            json: async () => JSON.parse(fs.readFileSync(path.join(root, url), "utf8"))
        }),
        document: {
            getElementById: $, createElement: tag=>new El(tag.toUpperCase()),
            querySelectorAll: () => modes, addEventListener() {}
        },
        localStorage: {
            getItem: k => stored.get(k) || null,
            setItem: (k,v) => stored.set(k,v)
        },
        confirm: ()=>true, alert: msg=>{throw Error(msg);}, setTimeout
    });
    vm.runInContext(fs.readFileSync(path.join(root, "decks.generated.js"), "utf8"), ctx);
    await vm.runInContext(fs.readFileSync(path.join(root, "app.js"), "utf8"), ctx);
    assert.equal($("total").textContent, 117);
    assert.deepEqual(JSON.parse(stored.get("a-plus-trainer-v1")).progress, priorState);
    // Actual UI button handlers, not injected state.
    const question = $("prompt").textContent;
    $("reveal").click();
    assert.equal($("answer").hidden, false);
    $("right").click();
    assert.equal($("prompt").textContent, question);
    assert.equal($("next").hidden, false);
    assert.equal($("right").hidden, true);
    const afterGrade = stored.get("a-plus-trainer-v1");
    $("right").click();
    assert.equal(stored.get("a-plus-trainer-v1"), afterGrade, "Double grading prevented");
    $("next").click();
    assert.notEqual($("prompt").textContent, question);
    assert.equal($("next").hidden, true);
    let attempts = 0;
    while ($("learning").textContent > 0 && attempts++ < 600) {
        $("reveal").click();
        $("right").click();
        $("next").click();
    }
    assert.equal($("masterCount").textContent, 117);
    assert.equal($("learning").textContent, 0);
    modes[2].click();
    $("reveal").click();
    $("wrong").click();
    assert.equal($("masterCount").textContent, 116);
    assert.equal($("learning").textContent, 1);
    assert($("streak").children.some(e=>e.textContent==="0/5"));
    console.log("PASS", protocol, "prior v2 progress, grade then Next, no double grading, all 117 Module 5 mastered, miss returns to learning");
}
(async()=>{
    await testRuntime("file:");
    await testRuntime("https:");
    console.log("PASS 235 unique built-in card IDs.");
})().catch(e=>{console.error(e);process.exitCode=1;});

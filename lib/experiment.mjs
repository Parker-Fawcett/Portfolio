// Archived response pairs in original order, excluding 55 database-dependent cases.
// https://github.com/Parker-Fawcett/rebuild-dossier/blob/d5af0cf0b9c8d37539fb1e5127c7f044eeef0508/evidence/fidelity-oracle/golden-original-54d7e65.json
// https://github.com/Parker-Fawcett/rebuild-dossier/blob/d5af0cf0b9c8d37539fb1e5127c7f044eeef0508/evidence/baselines/constant-200/stub-fidelity-results.json
const pairs = [[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[200,"array",200,[]],[200,"array",200,[]],[200,"array",200,[]],[400,["error"],200,[]],[400,["error"],200,[]],[400,["error"],200,[]],[400,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[200,["message","status","timestamp"],200,[]],[200,["message","status","timestamp"],200,[]],[200,["message","status","timestamp"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[200,"array",200,[]],[200,"array",200,[]],[200,"array",200,[]],[200,["available","error"],200,[]],[200,["available","error"],200,[]],[200,["available","error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]]]

const rules = {
    server: ([, , actual]) => actual < 500,
    status: ([expected, , actual]) => actual === expected,
    body: ([expected, keys, actual, result]) =>
      actual === expected && JSON.stringify(keys) === JSON.stringify(result)
  }

// Score at build time so the homepage needs only a small set of pass/fail flags.
const results = Object.values(rules).map(rule => pairs.map(rule))
export const preview = `
<section class="study" id="replay" tabindex="-1" aria-labelledby="study-heading">
  <div class="study-copy">
    <p class="kicker">Rebuild Dossier &nbsp; / &nbsp; Experiment</p>
    <h2 id="study-heading"><a href="/writing/the-do-nothing-app-that-passed-every-test/">What did the tests miss?</a></h2>
    <p>The original app rejected unauthorized requests. Mine said “OK” to everyone. Try three rules on the same 77 replies.</p>
    <a class="read-study" href="/writing/the-do-nothing-app-that-passed-every-test/#experiment">Explore the evidence <span aria-hidden="true">→</span></a>
  </div>
  <div class="replay">
    <div class="check-grid" aria-hidden="true">${pairs.map((_, i) => `<i style="--delay:${(i % 11 + Math.floor(i / 11)) * 12}ms"></i>`).join('')}</div>
    <output aria-live="polite">77 of 77 avoided a server error</output>
    <div class="rule-picker" role="group" aria-label="Choose a scoring rule" hidden>
      <button type="button" aria-pressed="true">No crash</button>
      <button type="button" aria-pressed="false">Status</button>
      <button type="button" aria-pressed="false">Status + shape</button>
    </div>
    <p class="rule-caption">A wrong answer can still pass. Try Status.</p>
    <noscript>12 matched the status. None also matched the response shape.</noscript>
  </div>
</section>
<script>
{
  const replay = document.querySelector('.replay')
  const grid = replay.querySelectorAll('i')
  const choices = replay.querySelectorAll('button')
  const masks = ${JSON.stringify(results.map(row => row.map(Number)))}
  const labels = ['avoided a server error', 'matched the status code', 'matched status and shape']
  const notes = ['A wrong answer can still pass. Try Status.', 'The original app rejected 65 requests. Mine accepted them all.', 'Even the 12 matching replies had the wrong data structure.']
  choices.forEach((button, index) => button.addEventListener('click', () => {
    const mask = masks[index]
    choices.forEach(item => item.setAttribute('aria-pressed', String(item === button)))
    grid.forEach((cell, i) => cell.classList.toggle('miss', !mask[i]))
    replay.querySelector('output').textContent = mask.filter(Boolean).length + ' of ' + mask.length + ' ' + labels[index]
    replay.querySelector('.rule-caption').textContent = notes[index]
  }))
  replay.querySelector('.rule-picker').hidden = false
}
</script>`

export const experiment = `
<section class="experiment" id="experiment" aria-labelledby="experiment-title">
  <h2 id="experiment-title">Can a program that always says “OK” pass?</h2>
  <p>I wrote a program that answers every request with <code>200 OK</code> and an empty object. Change the rule below to score it against 77 recorded responses from one app.</p>
  <form hidden>
    <label for="check-rule">What should the test check?</label>
    <select id="check-rule">
      <option value="server">No server error</option>
      <option value="status">Match HTTP status</option>
      <option value="body">Match status and shape</option>
    </select>
    <output for="check-rule" aria-live="polite"></output>
    <progress max="77" value="77" aria-label="Responses passing this rule"></progress>
    <p class="explanation"></p>
  </form>
  <noscript>All 77 responses avoided a server error. Only 12 matched the original status. None also matched the response shape.</noscript>
  <p class="experiment-source">This replay uses three scoring rules on the same data. “Shape” means the top-level fields or a list. I ran the 32 generated test files separately. <a href="https://github.com/Parker-Fawcett/rebuild-dossier/tree/d5af0cf0b9c8d37539fb1e5127c7f044eeef0508/evidence/baselines/constant-200">See the code and logs ↗</a></p>
</section>
<script>
{
  const form = document.querySelector('#experiment form')
  const select = form.querySelector('select')
  const scores = ${JSON.stringify(Object.fromEntries(Object.entries(rules).map(([name, rule]) => [name, pairs.filter(rule).length])))}
  const examples = {
    server: 'Even when the original app rejected a request, “OK” passed this check. Try requiring the same status.',
    status: 'The original app rejected 54 requests as unauthorized and 11 as invalid. The program said “OK” to all of them.',
    body: 'Even when both returned 200, the replies differed. For example, the wishlist returned a list. My program returned an empty object.'
  }
  function score() {
    const count = scores[select.value]
    form.querySelector('output').textContent = count + ' of ' + ${pairs.length} + ' passed'
    form.querySelector('progress').value = count
    form.querySelector('.explanation').textContent = examples[select.value]
  }
  select.addEventListener('change', score)
  score()
  form.hidden = false
}
</script>`

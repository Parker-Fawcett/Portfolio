// Archived response pairs in original order, excluding 55 database-dependent cases.
// https://github.com/Parker-Fawcett/rebuild-dossier/blob/d5af0cf0b9c8d37539fb1e5127c7f044eeef0508/evidence/fidelity-oracle/golden-original-54d7e65.json
// https://github.com/Parker-Fawcett/rebuild-dossier/blob/d5af0cf0b9c8d37539fb1e5127c7f044eeef0508/evidence/baselines/constant-200/stub-fidelity-results.json
const pairs = [[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[200,"array",200,[]],[200,"array",200,[]],[200,"array",200,[]],[400,["error"],200,[]],[400,["error"],200,[]],[400,["error"],200,[]],[400,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[200,["message","status","timestamp"],200,[]],[200,["message","status","timestamp"],200,[]],[200,["message","status","timestamp"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[200,"array",200,[]],[200,"array",200,[]],[200,"array",200,[]],[200,["available","error"],200,[]],[200,["available","error"],200,[]],[200,["available","error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[400,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]],[401,["error"],200,[]]]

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
  const records = ${JSON.stringify(pairs)}
  const select = form.querySelector('select')
  const rules = {
    server: ([, , actual]) => actual < 500,
    status: ([expected, , actual]) => actual === expected,
    body: ([expected, keys, actual, result]) =>
      actual === expected && JSON.stringify(keys) === JSON.stringify(result)
  }
  const examples = {
    server: 'Even when the original app rejected a request, “OK” passed this check. Try requiring the same status.',
    status: 'The original app rejected 54 requests as unauthorized and 11 as invalid. The program said “OK” to all of them.',
    body: 'Even when both returned 200, the replies differed. For example, the wishlist returned a list. My program returned an empty object.'
  }
  function score() {
    const count = records.filter(rules[select.value]).length
    form.querySelector('output').textContent = count + ' of ' + records.length + ' passed'
    form.querySelector('progress').value = count
    form.querySelector('.explanation').textContent = examples[select.value]
  }
  select.addEventListener('change', score)
  score()
  form.hidden = false
}
</script>`

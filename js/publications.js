(function () {
  var form = document.querySelector("#pub-tools");
  var input = document.querySelector("#q");
  var year = document.querySelector("#year");
  var items = Array.prototype.slice.call(document.querySelectorAll(".paper"));
  var count = document.querySelector("#count");
  var empty = document.querySelector("#empty");
  if (!form || !input || !year) return;
  form.addEventListener("submit", function (event) { event.preventDefault(); });
  function apply() {
    var query = input.value.trim().toLowerCase();
    var selected = year.value;
    var shown = 0;
    items.forEach(function (item) {
      var yearOk = selected === "all" || item.getAttribute("data-year") === selected;
      var text = item.getAttribute("data-search") || "";
      var textOk = !query || text.indexOf(query) !== -1;
      var visible = yearOk && textOk;
      item.hidden = !visible;
      item.classList.toggle("is-hidden", !visible);
      if (visible) shown += 1;
    });
    if (count) {
      count.textContent = shown === items.length
        ? items.length + " papers"
        : shown + " of " + items.length + " papers";
    }
    if (empty) empty.hidden = shown !== 0;
  }
  input.addEventListener("input", apply);
  year.addEventListener("change", apply);
})();

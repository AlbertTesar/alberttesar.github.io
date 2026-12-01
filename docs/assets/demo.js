(function () {
  "use strict";
  var form = document.getElementById("payment-demo");
  if (!form) return;
  var select = document.getElementById("token");
  var amount = document.getElementById("amount");
  var result = document.getElementById("result");
  var scenarios = [];

  fetch("data/test-cards.json")
    .then(function (response) {
      if (!response.ok) throw new Error("JSON unavailable");
      return response.json();
    })
    .then(function (data) {
      scenarios = data.scenarios;
      select.replaceChildren();
      scenarios.forEach(function (scenario) {
        var option = document.createElement("option");
        option.value = scenario.id;
        option.textContent = scenario.label + " · " + scenario.token;
        select.appendChild(option);
      });
    })
    .catch(function () {
      select.replaceChildren(new Option("Не удалось загрузить JSON", ""));
      select.disabled = true;
    });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var value = Number(amount.value);
    var scenario = scenarios.find(function (item) {
      return item.id === select.value;
    });
    if (!scenario || !Number.isFinite(value) || value <= 0) return;
    var message = document.createElement("p");
    message.textContent = "HTTP " + scenario.http_status + " · " + scenario.status +
      " · " + value.toFixed(2) + " RUB · " + scenario.description;
    result.replaceChildren(message);
  });
}());
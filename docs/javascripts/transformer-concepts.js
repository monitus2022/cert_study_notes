(function () {
  "use strict";

  function softmax(values) {
    var max = Math.max.apply(null, values);
    var exps = values.map(function (value) {
      return Math.exp(value - max);
    });
    var sum = exps.reduce(function (a, b) {
      return a + b;
    }, 0);
    return exps.map(function (value) {
      return value / sum;
    });
  }

  function initTemperatureLab(root) {
    if (root.dataset.ready === "true") {
      return;
    }
    root.dataset.ready = "true";

    var tokens = ["mat", "floor", "sofa", "roof", "banana"];
    var logits = [3.2, 2.1, 1.4, 0.2, -1.1];

    var range = root.querySelector("[data-temp-range]");
    var value = root.querySelector("[data-temp-value]");
    var bars = root.querySelector("[data-temp-bars]");
    var note = root.querySelector("[data-temp-note]");
    if (!range || !value || !bars || !note) {
      return;
    }

    var rows = tokens.map(function (token) {
      var row = document.createElement("div");
      row.className = "temp-row";

      var label = document.createElement("span");
      label.className = "temp-token";
      label.textContent = token;

      var track = document.createElement("span");
      track.className = "temp-track";
      var fill = document.createElement("span");
      fill.className = "temp-fill";
      track.appendChild(fill);

      var pct = document.createElement("span");
      pct.className = "temp-pct";

      row.appendChild(label);
      row.appendChild(track);
      row.appendChild(pct);
      bars.appendChild(row);

      return { row: row, fill: fill, pct: pct };
    });

    function render() {
      var temperature = Number(range.value);
      var probabilities = softmax(
        logits.map(function (logit) {
          return logit / temperature;
        })
      );

      var summary = tokens.map(function (token, index) {
        var percentage = probabilities[index] * 100;
        rows[index].fill.style.width = percentage.toFixed(2) + "%";
        rows[index].pct.textContent = percentage.toFixed(1) + "%";
        rows[index].row.setAttribute(
          "aria-label",
          token + ": " + percentage.toFixed(1) + " percent"
        );
        return token + " " + percentage.toFixed(1) + " percent";
      });

      value.textContent = temperature.toFixed(1);
      range.setAttribute(
        "aria-valuetext",
        "Temperature " + temperature.toFixed(1) + ". " + summary.join(", ") + "."
      );
      bars.setAttribute(
        "aria-label",
        "Next-token probability bar chart at temperature " +
          temperature.toFixed(1) +
          ": " +
          summary.join(", ") +
          "."
      );

      if (temperature < 0.95) {
        note.textContent =
          "Below 1.0, the distribution is sharper: the most likely token takes a larger share, so sampling is more deterministic.";
      } else if (temperature > 1.05) {
        note.textContent =
          "Above 1.0, the distribution is flatter: less likely tokens receive more probability, so sampling is more random.";
      } else {
        note.textContent =
          "At 1.0, the softmax uses the model's logits directly. Lower values sharpen; higher values flatten.";
      }
    }

    range.addEventListener("input", render);
    render();
  }

  function init() {
    document.querySelectorAll("[data-temperature-lab]").forEach(initTemperatureLab);
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

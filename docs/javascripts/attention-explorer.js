(function () {
  "use strict";

  function softmax(values) {
    var max = Math.max.apply(null, values);
    var exps = values.map(function (v) {
      return Math.exp(v - max);
    });
    var sum = exps.reduce(function (a, b) {
      return a + b;
    }, 0);
    return exps.map(function (v) {
      return v / sum;
    });
  }

  function initAttentionExplorer(root) {
    if (root.dataset.ready === "true") {
      return;
    }
    root.dataset.ready = "true";

    var tokens = ["The", "cat", "sat", "on", "the", "mat", "because", "it", "was", "tired"];
    var heads = [
      {
        label: "Head 1 · local neighbours",
        description: "Each token puts most of its weight on itself and nearby tokens.",
        score: function (i, j) {
          return 0.2 + 2.4 * Math.exp(-Math.abs(i - j) / 1.5);
        }
      },
      {
        label: "Head 2 · coreference",
        description: "The pronoun “it” looks strongly at “cat”; “tired” looks back at “it”.",
        score: function (i, j) {
          var s = 0.1;
          if (i === 7 && j === 1) s += 4.0;
          if (i === 7 && j === 5) s += 0.9;
          if (i === 8 && j === 7) s += 2.2;
          if (i === 9 && j === 7) s += 2.8;
          if (i === 9 && j === 8) s += 0.8;
          return s;
        }
      },
      {
        label: "Head 3 · subject–verb links",
        description: "“sat” looks at “cat”; “was” looks at “it” and “tired”.",
        score: function (i, j) {
          var s = 0.1;
          if (i === 2 && j === 1) s += 3.0;
          if (i === 2 && j === 3) s += 0.8;
          if (i === 7 && j === 1) s += 1.4;
          if (i === 8 && j === 7) s += 2.4;
          if (i === 8 && j === 9) s += 2.8;
          if (i === 9 && j === 8) s += 1.8;
          if (i === 5 && j === 2) s += 1.2;
          return s;
        }
      },
      {
        label: "Head 4 · broad context",
        description: "Weights are flatter: the token mixes information from many positions.",
        score: function (i, j) {
          return 0.6 + 0.5 * Math.sin((i + 1) * (j + 2) * 0.7) + 0.3 * Math.cos((i - j) * 0.5);
        }
      }
    ];

    var matrices = heads.map(function (head) {
      return tokens.map(function (_token, i) {
        return softmax(
          tokens.map(function (_other, j) {
            return head.score(i, j);
          })
        );
      });
    });

    var selectedHead = 0;
    var selectedQuery = 7;
    var selectedKey = argmax(matrices[selectedHead][selectedQuery]);
    var hoverText = "";

    var controls = document.createElement("div");
    controls.className = "attn-controls";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "Choose an illustrative attention head");

    var hint = document.createElement("p");
    hint.className = "attn-hint";

    var gridWrap = document.createElement("div");
    gridWrap.className = "attn-grid-wrap";
    var grid = document.createElement("div");
    grid.className = "attn-grid";
    gridWrap.appendChild(grid);

    var readout = document.createElement("p");
    readout.className = "attn-readout";

    var barsTitle = document.createElement("p");
    barsTitle.className = "attn-bars-title";

    var bars = document.createElement("div");
    bars.className = "attn-bars";

    var note = document.createElement("p");
    note.className = "attn-note";
    note.textContent =
      "Illustrative, hand-crafted weights for the sentence “The cat sat on the mat because it was tired.” They are not extracted from the paper’s trained model.";

    var headButtons = heads.map(function (head, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = head.label;
      button.setAttribute("aria-pressed", index === selectedHead ? "true" : "false");
      button.addEventListener("click", function () {
        selectedHead = index;
        selectedKey = argmax(matrices[selectedHead][selectedQuery]);
        updateHeadButtons();
        renderGrid();
        updateSelection();
      });
      controls.appendChild(button);
      return button;
    });

    function updateHeadButtons() {
      headButtons.forEach(function (button, index) {
        button.setAttribute("aria-pressed", index === selectedHead ? "true" : "false");
      });
      hint.textContent = heads[selectedHead].description;
    }

    function renderGrid() {
      grid.innerHTML = "";
      var matrix = matrices[selectedHead];
      grid.style.setProperty("--cols", String(tokens.length + 1));

      var corner = document.createElement("div");
      corner.className = "attn-corner";
      corner.textContent = "query ↓ / key →";
      grid.appendChild(corner);

      tokens.forEach(function (token, j) {
        var colLabel = document.createElement("div");
        colLabel.className = "attn-col-label";
        colLabel.textContent = token;
        grid.appendChild(colLabel);
      });

      for (var i = 0; i < tokens.length; i += 1) {
        var rowLabel = document.createElement("button");
        rowLabel.type = "button";
        rowLabel.className = "attn-row-label";
        rowLabel.textContent = tokens[i];
        rowLabel.title = "Inspect query token “" + tokens[i] + "”";
        (function (rowIndex) {
          rowLabel.addEventListener("click", function () {
            selectedQuery = rowIndex;
            selectedKey = argmax(matrices[selectedHead][rowIndex]);
            updateSelection();
          });
        })(i);
        grid.appendChild(rowLabel);

        for (var j = 0; j < tokens.length; j += 1) {
          var weight = matrix[i][j];
          var cell = document.createElement("button");
          cell.type = "button";
          cell.className = "attn-cell" + (weight >= 0.35 ? " is-strong" : "");
          cell.style.setProperty("--w", weight.toFixed(4));
          cell.textContent = weight >= 0.01 ? weight.toFixed(2) : "";
          cell.dataset.i = String(i);
          cell.dataset.j = String(j);
          cell.title =
            tokens[i] + " → " + tokens[j] + ": " + weight.toFixed(3) + " attention weight";
          cell.setAttribute(
            "aria-label",
            "Query " +
              tokens[i] +
              " attends to " +
              tokens[j] +
              " with weight " +
              weight.toFixed(3)
          );
          (function (rowIndex, colIndex) {
            cell.addEventListener("click", function () {
              selectedQuery = rowIndex;
              selectedKey = colIndex;
              updateSelection();
            });
            cell.addEventListener("mouseenter", function () {
              hoverText =
                tokens[rowIndex] +
                " → " +
                tokens[colIndex] +
                ": " +
                matrices[selectedHead][rowIndex][colIndex].toFixed(3) +
                " attention weight";
              updateReadout();
            });
            cell.addEventListener("focus", function () {
              hoverText =
                tokens[rowIndex] +
                " → " +
                tokens[colIndex] +
                ": " +
                matrices[selectedHead][rowIndex][colIndex].toFixed(3) +
                " attention weight";
              updateReadout();
            });
            cell.addEventListener("mouseleave", function () {
              hoverText = "";
              updateReadout();
            });
            cell.addEventListener("blur", function () {
              hoverText = "";
              updateReadout();
            });
          })(i, j);
          grid.appendChild(cell);
        }
      }
      updateSelection();
    }

    function argmax(values) {
      var best = 0;
      for (var i = 1; i < values.length; i += 1) {
        if (values[i] > values[best]) {
          best = i;
        }
      }
      return best;
    }

    function updateSelection() {
      var matrix = matrices[selectedHead];
      var cells = grid.querySelectorAll(".attn-cell");
      cells.forEach(function (cell) {
        var i = Number(cell.dataset.i);
        var j = Number(cell.dataset.j);
        cell.classList.toggle("is-query", i === selectedQuery);
        cell.classList.toggle("is-key", j === selectedKey);
        cell.classList.toggle("is-focus", i === selectedQuery && j === selectedKey);
      });

      var rowLabels = grid.querySelectorAll(".attn-row-label");
      rowLabels.forEach(function (label, index) {
        label.classList.toggle("is-active", index === selectedQuery);
      });

      barsTitle.textContent =
        "Selected query “" + tokens[selectedQuery] + "” — how it splits 100% of its attention";
      bars.innerHTML = "";
      var weights = matrix[selectedQuery];
      var order = tokens
        .map(function (_token, index) {
          return index;
        })
        .sort(function (a, b) {
          return weights[b] - weights[a];
        });

      order.forEach(function (keyIndex) {
        var weight = weights[keyIndex];
        var row = document.createElement("div");
        row.className = "attn-bar-row";

        var label = document.createElement("span");
        label.className = "attn-bar-label";
        label.textContent = tokens[keyIndex];

        var track = document.createElement("span");
        track.className = "attn-bar-track";
        var fill = document.createElement("span");
        fill.className = "attn-bar-fill";
        fill.style.width = (weight * 100).toFixed(1) + "%";
        track.appendChild(fill);

        var value = document.createElement("span");
        value.className = "attn-bar-value";
        value.textContent = (weight * 100).toFixed(1) + "%";

        row.appendChild(label);
        row.appendChild(track);
        row.appendChild(value);
        bars.appendChild(row);
      });
      updateReadout();
    }

    function updateReadout() {
      if (hoverText) {
        readout.textContent = hoverText;
      } else {
        readout.textContent =
          "Selected: " +
          tokens[selectedQuery] +
          " → " +
          tokens[selectedKey] +
          " (" +
          matrices[selectedHead][selectedQuery][selectedKey].toFixed(3) +
          "). Click any cell or row label to inspect a different token.";
      }
    }

    root.appendChild(controls);
    root.appendChild(hint);
    root.appendChild(gridWrap);
    root.appendChild(barsTitle);
    root.appendChild(bars);
    root.appendChild(readout);
    root.appendChild(note);

    updateHeadButtons();
    renderGrid();
  }

  function initPositionalEncoding(root) {
    if (root.dataset.ready === "true") {
      return;
    }
    root.dataset.ready = "true";

    var canvas = root.querySelector("canvas");
    var readout = root.querySelector("[data-pe-readout]");
    if (!canvas || !canvas.getContext) {
      return;
    }
    var ctx = canvas.getContext("2d");
    var dModel = 512;
    var positions = 40;
    var dims = 32;
    var margin = { left: 54, right: 14, top: 10, bottom: 34 };
    var plotW = canvas.width - margin.left - margin.right;
    var plotH = canvas.height - margin.top - margin.bottom;
    var cellW = plotW / positions;
    var cellH = plotH / dims;
    var hover = null;

    function angle(pos, d) {
      var pair = Math.floor(d / 2);
      return pos / Math.pow(10000, (2 * pair) / dModel);
    }

    function peValue(pos, d) {
      var a = angle(pos, d);
      return d % 2 === 0 ? Math.sin(a) : Math.cos(a);
    }

    function cssColor(varName, fallback) {
      var value = getComputedStyle(root).getPropertyValue(varName);
      return value && value.trim() ? value.trim() : fallback;
    }

    function draw() {
      var fg = cssColor("--md-default-fg-color", "#555555");
      var muted = cssColor("--md-default-fg-color--light", "#888888");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (var pos = 0; pos < positions; pos += 1) {
        for (var d = 0; d < dims; d += 1) {
          var v = peValue(pos, d);
          var alpha = Math.min(0.9, Math.abs(v) * 0.9);
          ctx.fillStyle =
            v >= 0
              ? "rgba(216, 27, 96, " + alpha.toFixed(3) + ")"
              : "rgba(30, 136, 229, " + alpha.toFixed(3) + ")";
          ctx.fillRect(
            margin.left + pos * cellW,
            margin.top + d * cellH,
            cellW + 0.5,
            cellH + 0.5
          );
        }
      }

      if (hover) {
        ctx.strokeStyle = fg;
        ctx.lineWidth = 2;
        ctx.strokeRect(
          margin.left + hover.pos * cellW,
          margin.top + hover.d * cellH,
          cellW,
          cellH
        );
      }

      ctx.strokeStyle = muted;
      ctx.lineWidth = 1;
      ctx.strokeRect(margin.left, margin.top, plotW, plotH);

      ctx.fillStyle = muted;
      ctx.font = "11px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      [0, 10, 20, 30, 39].forEach(function (pos) {
        ctx.fillText(
          String(pos),
          margin.left + (pos + 0.5) * cellW,
          margin.top + plotH + 6
        );
      });
      ctx.fillText(
        "position pos",
        margin.left + plotW / 2,
        margin.top + plotH + 20
      );

      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      [0, 8, 16, 24, 31].forEach(function (d) {
        ctx.fillText(
          String(d),
          margin.left - 7,
          margin.top + (d + 0.5) * cellH
        );
      });
      ctx.save();
      ctx.translate(14, margin.top + plotH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "center";
      ctx.fillText("dimension d (first 32 of 512)", 0, 0);
      ctx.restore();
    }

    function updateHover(event) {
      var rect = canvas.getBoundingClientRect();
      var scaleX = canvas.width / rect.width;
      var scaleY = canvas.height / rect.height;
      var x = (event.clientX - rect.left) * scaleX;
      var y = (event.clientY - rect.top) * scaleY;
      if (
        x < margin.left ||
        x >= margin.left + plotW ||
        y < margin.top ||
        y >= margin.top + plotH
      ) {
        if (hover) {
          hover = null;
          draw();
          readout.textContent = "Hover over the grid to inspect PE(pos, d).";
        }
        return;
      }
      var pos = Math.floor((x - margin.left) / cellW);
      var d = Math.floor((y - margin.top) / cellH);
      if (!hover || hover.pos !== pos || hover.d !== d) {
        hover = { pos: pos, d: d };
        var v = peValue(pos, d);
        var fn = d % 2 === 0 ? "sin" : "cos";
        var a = angle(pos, d);
        readout.textContent =
          "pos = " +
          pos +
          ", d = " +
          d +
          ": PE(" +
          pos +
          ", " +
          d +
          ") = " +
          fn +
          "(" +
          a.toFixed(3) +
          ") = " +
          v.toFixed(3);
        draw();
      }
    }

    canvas.addEventListener("mousemove", updateHover);
    canvas.addEventListener("mouseleave", function () {
      hover = null;
      draw();
      readout.textContent = "Hover over the grid to inspect PE(pos, d).";
    });

    try {
      var observer = new MutationObserver(draw);
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["data-md-color-scheme"]
      });
    } catch (_error) {
      // Older browsers: initial theme still renders; theme toggle just keeps old label colours.
    }

    readout.textContent = "Hover over the grid to inspect PE(pos, d).";
    draw();
  }

  function init() {
    document.querySelectorAll("[data-attention-explorer]").forEach(initAttentionExplorer);
    document.querySelectorAll("[data-pe-explorer]").forEach(initPositionalEncoding);
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var VIEW = 400;
  var CENTER = VIEW / 2;
  var UNIT = 36;
  var DEFAULTS = { u1: 2, u2: 1, w1: -1, w2: 2 };
  var PRESETS = {
    default: DEFAULTS,
    parallel: { u1: 2, u2: 1, w1: 1, w2: 0.5 },
    opposite: { u1: 2, u2: 1, w1: -2, w2: -1 }
  };

  function svgEl(name, attrs) {
    var node = document.createElementNS(NS, name);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        node.setAttribute(key, attrs[key]);
      });
    }
    return node;
  }

  function fmt1(value) {
    var rounded = Math.round(value * 10) / 10;
    if (Object.is(rounded, -0)) {
      rounded = 0;
    }
    return rounded.toFixed(1);
  }

  function fmt2(value) {
    var rounded = Math.round(value * 100) / 100;
    if (Object.is(rounded, -0)) {
      rounded = 0;
    }
    return rounded.toFixed(2);
  }

  function screen(point) {
    return [CENTER + point[0] * UNIT, CENTER - point[1] * UNIT];
  }

  function addLine(parent, from, to, className, marker) {
    var p1 = screen(from);
    var p2 = screen(to);
    var node = svgEl("line", {
      x1: p1[0],
      y1: p1[1],
      x2: p2[0],
      y2: p2[1],
      "class": className
    });
    if (marker) {
      node.setAttribute("marker-end", "url(#" + marker + ")");
    }
    parent.appendChild(node);
    return node;
  }

  function addLabel(parent, point, text, className) {
    var p = screen(point);
    var offsetX = point[0] >= 0 ? 8 : -8;
    var offsetY = point[1] >= 0 ? -8 : 17;
    var label = svgEl("text", {
      x: p[0] + offsetX,
      y: p[1] + offsetY,
      "text-anchor": point[0] >= 0 ? "start" : "end",
      "class": "la-label " + className
    });
    label.textContent = text;
    parent.appendChild(label);
  }

  function addMarker(defs, id, className) {
    var marker = svgEl("marker", {
      id: id,
      markerWidth: "7",
      markerHeight: "7",
      refX: "6",
      refY: "3.5",
      orient: "auto",
      markerUnits: "strokeWidth"
    });
    var path = svgEl("path", {
      d: "M0,0 L7,3.5 L0,7 z",
      "class": className
    });
    marker.appendChild(path);
    defs.appendChild(marker);
  }

  function initExplorer(root) {
    if (root.dataset.ready === "true") {
      return;
    }
    root.dataset.ready = "true";

    var svg = root.querySelector("[data-vec-svg]");
    var readout = root.querySelector("[data-vec-readout]");
    var note = root.querySelector("[data-vec-note]");
    var inputs = {};
    var outputs = {};
    ["u1", "u2", "w1", "w2"].forEach(function (key) {
      inputs[key] = root.querySelector('[data-vec-input="' + key + '"]');
      outputs[key] = root.querySelector('[data-vec-output="' + key + '"]');
    });
    var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-vec-preset]"));

    if (!svg || !readout || !note || !inputs.u1 || !inputs.u2 || !inputs.w1 || !inputs.w2) {
      return;
    }

    function setPressed(name) {
      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", button.dataset.vecPreset === name ? "true" : "false");
      });
    }

    function setValues(values) {
      inputs.u1.value = values.u1;
      inputs.u2.value = values.u2;
      inputs.w1.value = values.w1;
      inputs.w2.value = values.w2;
      render();
    }

    function readValues() {
      return {
        u1: Number(inputs.u1.value),
        u2: Number(inputs.u2.value),
        w1: Number(inputs.w1.value),
        w2: Number(inputs.w2.value)
      };
    }

    function render() {
      var v = readValues();
      var u = [v.u1, v.u2];
      var w = [v.w1, v.w2];
      var sum = [v.u1 + v.w1, v.u2 + v.w2];
      var dot = v.u1 * v.w1 + v.u2 * v.w2;
      var cross = v.u1 * v.w2 - v.u2 * v.w1;
      var normU = Math.hypot(v.u1, v.u2);

      ["u1", "u2", "w1", "w2"].forEach(function (key) {
        if (outputs[key]) {
          outputs[key].textContent = fmt1(v[key]);
        }
      });

      while (svg.firstChild) {
        svg.removeChild(svg.firstChild);
      }

      var defs = svgEl("defs");
      addMarker(defs, "vec-arrow-u", "la-marker-e1");
      addMarker(defs, "vec-arrow-w", "la-marker-e2");
      addMarker(defs, "vec-arrow-sum", "la-marker-v");
      svg.appendChild(defs);

      var grid = svgEl("g");
      for (var s = -4; s <= 4; s++) {
        addLine(grid, [-4, s], [4, s], "la-grid-orig");
        addLine(grid, [s, -4], [s, 4], "la-grid-orig");
      }
      svg.appendChild(grid);

      var axes = svgEl("g");
      addLine(axes, [-5, 0], [5, 0], "la-axis");
      addLine(axes, [0, -5], [0, 5], "la-axis");
      svg.appendChild(axes);

      var guides = svgEl("g");
      addLine(guides, u, sum, "la-basis-orig");
      addLine(guides, w, sum, "la-basis-orig");
      svg.appendChild(guides);

      var vectors = svgEl("g");
      if (Math.hypot(u[0], u[1]) > 0.05) {
        addLine(vectors, [0, 0], u, "la-vector-e1", "vec-arrow-u");
        addLabel(vectors, u, "u", "la-label-e1");
      }
      if (Math.hypot(w[0], w[1]) > 0.05) {
        addLine(vectors, [0, 0], w, "la-vector-e2", "vec-arrow-w");
        addLabel(vectors, w, "w", "la-label-e2");
      }
      if (Math.hypot(sum[0], sum[1]) > 0.05) {
        addLine(vectors, [0, 0], sum, "la-vector-v", "vec-arrow-sum");
        addLabel(vectors, sum, "u + w", "la-label-v");
      }
      svg.appendChild(vectors);

      readout.textContent =
        "u = (" + fmt1(v.u1) + ", " + fmt1(v.u2) + ")  ·  " +
        "w = (" + fmt1(v.w1) + ", " + fmt1(v.w2) + ")  ·  " +
        "u + w = (" + fmt1(sum[0]) + ", " + fmt1(sum[1]) + ")  ·  " +
        "u · w = " + fmt2(dot) + "  ·  " +
        "‖u‖ = " + fmt2(normU);

      svg.setAttribute(
        "aria-label",
        "Vector diagram: u equals (" + fmt1(v.u1) + ", " + fmt1(v.u2) +
          "), w equals (" + fmt1(v.w1) + ", " + fmt1(v.w2) +
          "), and u plus w equals (" + fmt1(sum[0]) + ", " + fmt1(sum[1]) + ")."
      );

      if (Math.abs(sum[0]) < 1e-9 && Math.abs(sum[1]) < 1e-9) {
        note.textContent = "w = −u, so the sum is the zero vector.";
      } else if (Math.abs(dot) < 1e-9) {
        note.textContent = "u · w = 0, so the two vectors are perpendicular.";
      } else if (Math.abs(cross) < 1e-9) {
        note.textContent = "The vectors are parallel, so together they span only a line.";
      } else {
        note.textContent = "The dashed guides show tip-to-tail addition: start at u, then add w.";
      }
    }

    inputs.u1.addEventListener("input", function () { setPressed(""); render(); });
    inputs.u2.addEventListener("input", function () { setPressed(""); render(); });
    inputs.w1.addEventListener("input", function () { setPressed(""); render(); });
    inputs.w2.addEventListener("input", function () { setPressed(""); render(); });

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var preset = PRESETS[button.dataset.vecPreset];
        if (!preset) {
          return;
        }
        setPressed(button.dataset.vecPreset);
        setValues(preset);
      });
    });

    setPressed("default");
    render();
  }

  function initAll() {
    Array.prototype.forEach.call(
      document.querySelectorAll("[data-vector-explorer]"),
      initExplorer
    );
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(initAll);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();

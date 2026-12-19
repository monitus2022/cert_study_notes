(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var VIEW = 400;
  var CENTER = VIEW / 2;
  var UNIT = 24;
  var SAMPLE = [1.5, 1];
  var PRESETS = {
    identity: { a: 1, b: 0, c: 0, d: 1 },
    scale: { a: 1.5, b: 0, c: 0, d: 1.5 },
    rotate: { a: 0, b: -1, c: 1, d: 0 },
    shear: { a: 1, b: 1, c: 0, d: 1 },
    eigen: { a: 2, b: 1, c: 1, d: 2 },
    singular: { a: 1, b: 2, c: 1, d: 2 }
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

  function transform(m, point) {
    return [m.a * point[0] + m.b * point[1], m.c * point[0] + m.d * point[1]];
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

    var svg = root.querySelector("[data-la-svg]");
    var readout = root.querySelector("[data-la-readout]");
    var note = root.querySelector("[data-la-note]");
    var inputs = {};
    var outputs = {};
    ["a", "b", "c", "d"].forEach(function (key) {
      inputs[key] = root.querySelector('[data-la-input="' + key + '"]');
      outputs[key] = root.querySelector('[data-la-output="' + key + '"]');
    });
    var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-la-preset]"));

    if (!svg || !readout || !note || !inputs.a || !inputs.b || !inputs.c || !inputs.d) {
      return;
    }

    function setPressed(name) {
      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", button.dataset.laPreset === name ? "true" : "false");
      });
    }

    function readMatrix() {
      return {
        a: Number(inputs.a.value),
        b: Number(inputs.b.value),
        c: Number(inputs.c.value),
        d: Number(inputs.d.value)
      };
    }

    function render() {
      var m = readMatrix();
      var det = m.a * m.d - m.b * m.c;
      var ae1 = [m.a, m.c];
      var ae2 = [m.b, m.d];
      var av = transform(m, SAMPLE);

      ["a", "b", "c", "d"].forEach(function (key) {
        if (outputs[key]) {
          outputs[key].textContent = fmt1(m[key]);
        }
      });

      while (svg.firstChild) {
        svg.removeChild(svg.firstChild);
      }

      var defs = svgEl("defs");
      addMarker(defs, "la-arrow-e1", "la-marker-e1");
      addMarker(defs, "la-arrow-e2", "la-marker-e2");
      addMarker(defs, "la-arrow-v", "la-marker-v");
      svg.appendChild(defs);

      var gridOrig = svgEl("g", { "class": "la-grid-orig" });
      for (var s = -4; s <= 4; s++) {
        addLine(gridOrig, [-4, s], [4, s], "la-grid-orig");
        addLine(gridOrig, [s, -4], [s, 4], "la-grid-orig");
      }
      svg.appendChild(gridOrig);

      var gridTrans = svgEl("g", { "class": "la-grid-trans" });
      for (var t = -6; t <= 6; t++) {
        var v1 = transform(m, [t, -6]);
        var v2 = transform(m, [t, 6]);
        var h1 = transform(m, [-6, t]);
        var h2 = transform(m, [6, t]);
        addLine(gridTrans, v1, v2, "la-grid-trans");
        addLine(gridTrans, h1, h2, "la-grid-trans");
      }
      svg.appendChild(gridTrans);

      var axes = svgEl("g", { "class": "la-axis" });
      addLine(axes, [-8, 0], [8, 0], "la-axis");
      addLine(axes, [0, -8], [0, 8], "la-axis");
      svg.appendChild(axes);

      var originalBasis = svgEl("g", { "class": "la-basis-orig" });
      addLine(originalBasis, [0, 0], [1, 0], "la-basis-orig");
      addLine(originalBasis, [0, 0], [0, 1], "la-basis-orig");
      svg.appendChild(originalBasis);

      var vectors = svgEl("g");

      if (Math.hypot(av[0], av[1]) > 0.05) {
        addLine(vectors, [0, 0], av, "la-vector-v", "la-arrow-v");
        addLabel(vectors, av, "Av", "la-label-v");
      }

      if (Math.hypot(ae1[0], ae1[1]) > 0.05) {
        addLine(vectors, [0, 0], ae1, "la-vector-e1", "la-arrow-e1");
        addLabel(vectors, ae1, "Ae\u2081", "la-label-e1");
      }
      if (Math.hypot(ae2[0], ae2[1]) > 0.05) {
        addLine(vectors, [0, 0], ae2, "la-vector-e2", "la-arrow-e2");
        addLabel(vectors, ae2, "Ae\u2082", "la-label-e2");
      }
      svg.appendChild(vectors);

      var summary =
        "A = [[" + fmt1(m.a) + ", " + fmt1(m.b) + "], [" + fmt1(m.c) + ", " + fmt1(m.d) + "]], " +
        "det(A) = " + fmt2(det) + ", " +
        "Ae1 = (" + fmt1(ae1[0]) + ", " + fmt1(ae1[1]) + "), " +
        "Ae2 = (" + fmt1(ae2[0]) + ", " + fmt1(ae2[1]) + "), " +
        "Av = (" + fmt1(av[0]) + ", " + fmt1(av[1]) + ").";
      readout.textContent =
        "A = [[" + fmt1(m.a) + ", " + fmt1(m.b) + "], [" + fmt1(m.c) + ", " + fmt1(m.d) + "]]  ·  " +
        "det(A) = " + fmt2(det) + "  ·  " +
        "Ae\u2081 = (" + fmt1(ae1[0]) + ", " + fmt1(ae1[1]) + ")  ·  " +
        "Ae\u2082 = (" + fmt1(ae2[0]) + ", " + fmt1(ae2[1]) + ")  ·  " +
        "Av = (" + fmt1(av[0]) + ", " + fmt1(av[1]) + ")";

      if (Math.abs(det) < 1e-9) {
        note.textContent =
          "Singular: det(A) = 0, so area collapses to zero, distinct inputs map to the same output, and the matrix has no inverse.";
      } else if (Math.abs(det) < 0.05) {
        note.textContent =
          "Nearly singular: area is almost collapsed, so small changes can make the matrix behave like it has no inverse.";
      } else if (det < 0) {
        note.textContent =
          "Negative determinant: area scales by " + fmt2(Math.abs(det)) + " and orientation flips.";
      } else {
        note.textContent =
          "Positive determinant: area scales by " + fmt2(det) + " and orientation is preserved.";
      }

      svg.setAttribute("aria-label", "Illustrative 2D linear transformation. " + summary);
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var preset = PRESETS[button.dataset.laPreset];
        if (!preset) {
          return;
        }
        ["a", "b", "c", "d"].forEach(function (key) {
          inputs[key].value = preset[key];
        });
        setPressed(button.dataset.laPreset);
        render();
      });
    });

    ["a", "b", "c", "d"].forEach(function (key) {
      inputs[key].addEventListener("input", function () {
        setPressed(null);
        render();
      });
    });

    render();
  }

  function init() {
    document.querySelectorAll("[data-linear-explorer]").forEach(initExplorer);
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

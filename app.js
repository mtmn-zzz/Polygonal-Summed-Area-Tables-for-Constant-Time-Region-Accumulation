(() => {
  "use strict";
  const data = window.projectContent;
  document.documentElement.lang = data.lang;
  document.title = data.pageTitle;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function anchor(item, className) {
    const a = element("a", className);
    a.href = item.url;
    a.setAttribute("aria-label", item.label);
    return a;
  }
  function picture(src, label) {
    const img = element("img");
    img.src = src;
    img.alt = label;
    return img;
  }
  function logo(item) {
    const a = anchor(item);
    const img = picture(item.src, item.label);
    img.style.width = item.width;
    img.style.paddingRight = "15px";
    a.append(img);
    return a;
  }
  function movie(item, loop = false) {
    const video = element("video");
    video.controls = true;
    video.playsInline = true;
    video.defaultMuted = loop;
    video.muted = loop;
    video.autoplay = loop;
    video.loop = loop;
    video.src = item.src;
    if (item.poster) video.poster = item.poster;
    video.setAttribute("aria-label", item.label);
    return video;
  }
  function pair(item) {
    const box = element("div", "bal-container-small");
    const after = element("div", "bal-after");
    after.append(picture(item.right, item.rightLabel), element("div", "bal-afterPosition afterLabel", item.rightLabel));
    const before = element("div", "bal-before");
    before.append(picture(item.left, item.leftLabel), element("div", "bal-beforePosition beforeLabel", item.leftLabel));
    const handle = element("div", "bal-handle");
    handle.append(element("span", "handle-left-arrow"), element("span", "handle-right-arrow"));
    const slider = element("input", "compare-control");
    slider.type = "range";
    slider.value = "50";
    slider.setAttribute("aria-label", item.leftLabel + " / " + item.rightLabel);
    function update(value) {
      slider.value = String(value);
      box.style.setProperty("--split", slider.value + "%");
    }
    function move(event) {
      const rect = box.getBoundingClientRect();
      update(100 * (event.clientX - rect.left) / rect.width);
    }
    slider.addEventListener("input", () => update(slider.value));
    box.addEventListener("pointermove", e => {
      if (e.pointerType === "mouse" || box.hasPointerCapture(e.pointerId)) move(e);
    });
    box.addEventListener("pointerdown", e => {
      e.preventDefault();
      slider.focus({preventScroll:true});
      box.setPointerCapture(e.pointerId);
      move(e);
    });
    box.append(after, before, handle, slider);
    return box;
  }

  const render = {
    authors(node, items) {
      for (const item of items) {
        const span = element("span", "author-block");
        const name = item.url ? anchor(item) : element("span");
        name.textContent = item.label;
        span.append(name, element("sup", "", item.mark));
        node.append(span);
      }
    },
    affiliations(node, items) {
      for (const item of items) {
        const span = element("span", "author-block");
        span.append(element("sup", "", item.mark), item.label);
        node.append(span);
      }
    },
    logos(node, items) {
      for (const item of items) node.append(element("sup", "", item.mark), " ", logo(item), " ");
    },
    groupLogo(node, item) { if (item) node.append(logo(item)); },
    resources(node, rows) {
      for (const row of rows) {
        const line = element("div");
        for (const item of row) {
          const wrapper = element("span", "link-block");
          const a = anchor(item, "external-link button is-normal is-rounded is-dark");
          const icon = element("span", "icon");
          icon.append(element("i", item.icon));
          a.append(icon, element("span", "", item.label));
          wrapper.append(a);
          line.append(wrapper, " ");
        }
        node.append(line);
      }
    },
    videos(node, items) {
      for (const item of items) {
        const slide = element("div", "item");
        slide.append(movie(item, true));
        node.append(slide);
      }
    },
    mainVideo(node, item) {
      if (item.type === "file") { node.append(movie(item)); return; }
      const frame = element("iframe");
      frame.src = item.src;
      frame.title = item.label;
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      frame.allowFullscreen = true;
      node.append(frame);
    },
    charts(node, items) {
      for (const item of items) {
        const col = element("div", "column");
        col.append(picture(item.src, item.label));
        node.append(col);
      }
    },
    comparisons(node, items) {
      for (const group of [items.slice(0, Math.ceil(items.length/2)), items.slice(Math.ceil(items.length/2))]) {
        const col = element("div");
        for (const item of group) col.append(pair(item));
        if (group.length) node.append(col);
      }
    },
    citation(node, value) { node.textContent = value; },
    references(node, items) { for (const item of items) node.append(element("p", "", item)); },
    footerLinks(node, items) {
      for (const item of items) {
        const a = anchor(item, "icon-link");
        a.append(element("i", item.icon));
        node.append(a, " ");
      }
    }
  };
  for (const node of document.querySelectorAll("[data-slot]")) {
    const key = node.dataset.slot;
    if (render[key]) render[key](node, data[key]);
    else node.innerHTML = data[key]; // Rich text from the local author's configuration.
  }


  const showcase = document.querySelector("#comparison-showcase");
  if (showcase) {
    const slides = [...showcase.querySelectorAll(".comparison-slide")];
    const position = showcase.querySelector(".comparison-showcase-position");
    let current = 0;
    function step(direction) {
      slides[current].hidden = true;
      current = (current + direction + slides.length) % slides.length;
      slides[current].hidden = false;
      position.textContent = (current + 1) + " / " + slides.length;
    }
    showcase.querySelector(".comparison-previous").addEventListener("click", () => step(-1));
    showcase.querySelector(".comparison-next").addEventListener("click", () => step(1));
  }

  if (data.videos.length > 1) {
    bulmaCarousel.attach(".carousel", {slidesToScroll:1, slidesToShow:Math.min(3,data.videos.length), loop:true, infinite:true, autoplay:false});
  }
})();


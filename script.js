/* Interactive Step & SVG Code Explorer + Clipboard Helpers */
(function () {
  const frames = window.FRAMES_DATA || [];
  let currentStep = 0;
  let currentCam = 'ego';

  const stepPillsEl = document.getElementById('step-pills');
  const rgbImgEl = document.getElementById('exp-rgb-img');
  const renderImgEl = document.getElementById('exp-render-img');
  const svgCodeEl = document.getElementById('exp-svg-code');
  const codeMetaEl = document.getElementById('exp-code-meta');
  const callIdEl = document.getElementById('exp-call-id');
  const toolNameEl = document.getElementById('exp-tool-name');
  const toolArgsEl = document.getElementById('exp-tool-args');
  const copySvgBtn = document.getElementById('copy-svg-btn');
  const copyBibBtn = document.getElementById('copy-bibtex-btn');
  const camBtns = document.querySelectorAll('.cam-btn');

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightSvg(raw) {
    const escaped = escapeHtml(raw);
    return escaped.replace(
      /(&lt;\/?[A-Za-z0-9:_-]+)([\s\S]*?)(\/?&gt;)/g,
      function (_, open, attrs, close) {
        const styledAttrs = attrs.replace(
          /([A-Za-z0-9:_-]+)=("[^"]*"|'[^']*')/g,
          '<span class="tok-attr">$1</span>=<span class="tok-val">$2</span>'
        );
        return '<span class="tok-tag">' + open + '</span>' + styledAttrs + '<span class="tok-tag">' + close + '</span>';
      }
    );
  }

  function renderExplorer() {
    if (!frames.length) return;
    const item = frames[currentStep];
    const view = item.views[currentCam];

    rgbImgEl.src = 'assets/frames/' + view.rgb;
    renderImgEl.src = 'assets/frames/' + view.render;
    svgCodeEl.innerHTML = highlightSvg(view.svg_code || '');

    const kb = (view.svg_chars / 1024).toFixed(1);
    codeMetaEl.textContent = view.svg_lines + ' lines · ' + kb + ' KB';

    callIdEl.textContent = 'Call #' + (item.exchange + 1) + ' / ' + item.total_exchanges;
    toolNameEl.textContent = item.tool_name || 'action';
    toolArgsEl.textContent = item.tool_args || '';

    document.querySelectorAll('.step-btn').forEach(function (btn, idx) {
      btn.classList.toggle('active', idx === currentStep);
    });
    camBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.cam === currentCam);
    });
  }

  // Build step buttons
  if (stepPillsEl && frames.length) {
    frames.forEach(function (item, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-btn' + (idx === 0 ? ' active' : '');
      btn.textContent = (idx + 1) + '. ' + item.label;
      btn.addEventListener('click', function () {
        currentStep = idx;
        renderExplorer();
      });
      stepPillsEl.appendChild(btn);
    });
  }

  camBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentCam = btn.dataset.cam;
      renderExplorer();
    });
  });

  function copyText(text, btnEl, defaultLabel) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        btnEl.textContent = 'Copied';
        setTimeout(function () { btnEl.textContent = defaultLabel; }, 1600);
      });
    }
  }

  if (copySvgBtn) {
    copySvgBtn.addEventListener('click', function () {
      if (!frames.length) return;
      const code = frames[currentStep].views[currentCam].svg_code || '';
      copyText(code, copySvgBtn, 'Copy SVG');
    });
  }

  if (copyBibBtn) {
    copyBibBtn.addEventListener('click', function () {
      const bib = document.getElementById('bibtex-code').textContent;
      copyText(bib, copyBibBtn, 'Copy');
    });
  }

  renderExplorer();

  // Ensure all rollout videos autoplay, loop, and apply accelerated playback rate
  document.querySelectorAll('#rollouts video').forEach(function (vid) {
    vid.muted = true;
    vid.loop = true;
    const rate = parseFloat(vid.dataset.playbackRate);
    const syncAndPlay = function () {
      if (rate) {
        try { vid.playbackRate = rate; } catch (e) {}
      }
      if (vid.paused) {
        vid.play().catch(function () {});
      }
    };
    vid.addEventListener('loadedmetadata', syncAndPlay);
    vid.addEventListener('canplay', syncAndPlay);
    vid.addEventListener('play', function () {
      if (rate) {
        try { vid.playbackRate = rate; } catch (e) {}
      }
    });
    if (vid.readyState >= 1) {
      syncAndPlay();
    }
  });
})();

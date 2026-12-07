# Robot Manipulation without Visual Tokens

> *What if robots could read the world as code?*

Project website for **Robot Manipulation without Visual Tokens**  
Qikang Zhang, Haoyi Zhang, Wenhan Tang, Heteng Zhang, Tianzhuo Xu, Junjie Hu†

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser (or open `index.html` directly).

## Publishing to GitHub Pages

This repository is currently **private** and not publicly accessible. All deployment configuration (`.nojekyll` and `.github/workflows/pages.yml`) is pre-configured.

When ready to publish:
1. Go to **Settings → General → Danger Zone → Change visibility → Public**.
2. Go to **Settings → Pages → Build and deployment**:
   - Select **Deploy from a branch** → Branch `main` / `/ (root)` → **Save** (recommended, instant static deploy), **or**
   - Select **GitHub Actions** and trigger the `Deploy Static Site to GitHub Pages` workflow.
3. The site will be live at:  
   `https://zhangcxlvii.github.io/robot-manipulation-without-visual-tokens/`

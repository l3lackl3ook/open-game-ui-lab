"""Optional visual checks on a QA machine with an existing Playwright + Chromium setup."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SIZES = (360, 768, 1280)
THEMES = ("cozy", "scifi", "pixel", "dark", "pastel", "minimal", "rally", "farm", "frost", "port")


def run(folder):
    folder = folder.resolve()
    if folder.is_relative_to(ROOT):
        raise ValueError("Keep local screenshots outside the repository")
    folder.mkdir(parents=True, exist_ok=False)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        page = browser.new_page(reduced_motion="reduce", offline=True)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto((ROOT / "index.html").as_uri())
        for width in SIZES:
            page.set_viewport_size({"width": width, "height": 900})
            for locale in ("th", "en"):
                if page.locator("html").get_attribute("lang") != locale:
                    page.locator("#lang").click()
                for large in (False, True):
                    toggle = page.locator("#scale")
                    if toggle.get_attribute("aria-pressed") != str(large).lower():
                        toggle.click()
                    for theme in THEMES:
                        page.locator(f'[data-theme-id="{theme}"]').click()
                        page.evaluate("document.fonts.ready.then(() => true)")
                        key = f"{width}-{locale}-{int(large)}-{theme}"
                        overflow = page.evaluate("""() => [
                            document.documentElement, ...document.querySelectorAll(
                            '#scene, .art-btn, .slot, .fixture, .panel, .menu, #swatches')
                        ].filter(node => node.scrollWidth > node.clientWidth + 1)
                         .map(node => node.id || node.className || node.tagName)""")
                        if overflow:
                            errors.append(f"{key} overflow {overflow}")
                        if theme == "cozy" or (width == 360 and locale == "th" and large):
                            page.locator("#demo").screenshot(path=folder / (key + ".png"))
                    if locale == "th" and large:
                        page.locator(".fixture").screenshot(path=folder / f"type-{width}.png")
        browser.close()
    if errors:
        raise AssertionError(errors)
    print("PASS 120 layout probes. Review the captures for clipping, marks and focus.")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Provide a new output directory outside the repository")
    run(Path(sys.argv[1]))

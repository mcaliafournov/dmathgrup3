import base64
from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(page_title="Discrete Math Group 3", layout="wide")

base_dir = Path(__file__).resolve().parent


def image_to_data_uri(image_path: Path) -> str:
  suffix = image_path.suffix.lower()
  mime_map = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".webp": "image/webp",
  }
  mime = mime_map.get(suffix, "image/jpeg")
  encoded = base64.b64encode(image_path.read_bytes()).decode("utf-8")
  return f"data:{mime};base64,{encoded}"


# 1. Baca HTML & CSS
html_content = (base_dir / "index.html").read_text(encoding="utf-8")
css_path = base_dir / "css" / "styles.css"
css_content = css_path.read_text(encoding="utf-8") if css_path.exists() else ""

# 2. Gabungkan semua file JS sesuai urutan eksekusi
js_files = [
    "js/data.js",
    "js/graph.js",
    "js/routeFinder.js",
    "js/visualizations.js",
    "js/app.js",
]
js_parts = []
for rel_path in js_files:
  file_path = base_dir / rel_path
  if file_path.exists():
    js_parts.append(file_path.read_text(encoding="utf-8"))
js_combined = "\n".join(js_parts)

# 3. Ubah referensi gambar desain dan foto profil menjadi base64 data URI
for asset_dir_name in ("ui-design", "foto-profile"):
  asset_dir = base_dir / asset_dir_name
  if asset_dir.exists():
    for img_file in asset_dir.iterdir():
      if img_file.is_file() and img_file.suffix.lower() in {
          ".jpg",
          ".jpeg",
          ".png",
          ".webp",
      }:
        data_uri = image_to_data_uri(img_file)
        rel_variants = [
            f"{asset_dir_name}/{img_file.name}",
            f"./{asset_dir_name}/{img_file.name}",
            img_file.name,
        ]
        for variant in rel_variants:
          html_content = html_content.replace(variant, data_uri)
          css_content = css_content.replace(variant, data_uri)
          js_combined = js_combined.replace(variant, data_uri)

# 4. Sisipkan CSS dan JS ke HTML
if css_content:
  if "</head>" in html_content:
    html_content = html_content.replace(
        "</head>", f"<style>\n{css_content}\n</style>\n</head>"
    )
  else:
    html_content = f"<style>\n{css_content}\n</style>\n" + html_content

if js_combined.strip():
  if "</body>" in html_content:
    html_content = html_content.replace(
        "</body>", f"<script>\n{js_combined}\n</script>\n</body>"
    )
  else:
    html_content = html_content + f"\n<script>\n{js_combined}\n</script>"

st.markdown(
    """
    <style>
      [data-testid="stHeader"] { display: none; }
      [data-testid="stToolbar"] { display: none; }
      [data-testid="stMainBlockContainer"] {
        max-width: 100%;
        padding: 0;
      }
      .block-container {
        padding: 0;
        max-width: 100%;
      }
      iframe {
        border: 0;
      }
    </style>
    """,
    unsafe_allow_html=True,
)

# 5. Tampilkan di Streamlit
components.html(html_content, height=1000, scrolling=True)
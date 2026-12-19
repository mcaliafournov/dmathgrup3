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
# FIX: 1) Gladys ada di root, bukan di ui-design, jadi root juga dicek
#      2) Link raw GitHub yang kemarin kita pasang juga ikut diganti jadi base64
#      3) Nama lama kayak foto/maria.jpg juga ikut diganti
REPO = "mcaliafournov/dmathgrup3"
BRANCH = "main"

# Kumpulin semua file foto yang beneran ada
# key = nama file kecil, misal "maria.jpeg" -> data_uri
photo_by_name = {}

# a) Foto di folder ui-design & foto-profile
for asset_dir_name in ("ui-design", "foto-profile", ""):
    asset_dir = base_dir / asset_dir_name
    if asset_dir.exists():
        for img_file in asset_dir.iterdir():
            if img_file.is_file() and img_file.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}:
                photo_by_name[img_file.name.lower()] = image_to_data_uri(img_file)

# b) Foto di root (buat Gladys yang ke-upload di luar)
for img_file in base_dir.iterdir():
    if img_file.is_file() and img_file.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}:
        # Jangan nimpa yang udah ada di ui-design kalau namanya sama
        photo_by_name.setdefault(img_file.name.lower(), image_to_data_uri(img_file))

# c) Mapping nama asli -> file yang beneran ada
# Jadi walau di js/data.js nulisnya "foto/maria.jpg" atau "gladys.jpg",
# tetap ketemu foto yang bener
NAME_ALIAS = {
    "maria.jpeg": "maria.jpeg",
    "maria.jpg": "maria.jpeg",
    "maria calia.jpeg": "maria.jpeg",
    "maria calia.jpg": "maria.jpeg",
    "bintang.jpeg": "bintang.jpeg",
    "bintang.jpg": "bintang.jpeg",
    "bintang prabu.jpeg": "bintang.jpeg",
    "bintang prabu.jpg": "bintang.jpeg",
    "gladys.jpeg": "gladys.jpeg",
    "gladys.jpg": "gladys.jpeg",
    "gladys gricelya.jpeg": "gladys.jpeg",
    "gladys gricelya.jpg": "gladys.jpeg",
}

def replace_all(content: str) -> str:
    # Ganti semua varian penulisan foto jadi base64
    for alias_name, real_name in NAME_ALIAS.items():
        if real_name not in photo_by_name:
            continue
        data_uri = photo_by_name[real_name]
        variants = [
            alias_name,
            f"foto/{alias_name}",
            f"./foto/{alias_name}",
            f"ui-design/{alias_name}",
            f"./ui-design/{alias_name}",
            f"foto-profile/{alias_name}",
            f"./foto-profile/{alias_name}",
            # Link raw GitHub yang kemarin sempat dipasang
            f"https://raw.githubusercontent.com/{REPO}/{BRANCH}/{alias_name}",
            f"https://raw.githubusercontent.com/{REPO}/{BRANCH}/ui-design/{alias_name}",
            f"https://raw.githubusercontent.com/{REPO}/{BRANCH}/foto/{alias_name}",
            f"https://raw.githubusercontent.com/{REPO}/{BRANCH}/foto-profile/{alias_name}",
        ]
        for variant in variants:
            if variant in content:
                content = content.replace(variant, data_uri)
    # Ganti juga semua file lain yang ada di ui-design / foto-profile / root
    # biar gambar desain lain tetap muncul
    for fname, data_uri in photo_by_name.items():
        for variant in [fname, f"ui-design/{fname}", f"./ui-design/{fname}", f"foto-profile/{fname}"]:
            if variant in content:
                content = content.replace(variant, data_uri)
    return content

html_content = replace_all(html_content)
css_content = replace_all(css_content)
js_combined = replace_all(js_combined)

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


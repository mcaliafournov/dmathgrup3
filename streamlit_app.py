import streamlit as st
from pathlib import Path
import streamlit.components.v1 as components

st.set_page_config(page_title="DMath", layout="wide")

# baca file html
html = Path("index.html").read_text(encoding="utf-8")

# ganti link css jadi inline biar kebaca di streamlit
try:
    css = Path("css/styles.css").read_text(encoding="utf-8")
    html = html.replace('<link rel="stylesheet" href="css/styles.css">', f"<style>{css}</style>")
except:
    pass

# ganti link js jadi inline
for js_file in ["js/data.js", "js/engine.js", "js/auth.js", "js/app.js"]:
    try:
        js = Path(js_file).read_text(encoding="utf-8")
        html = html.replace(f'<script src="{js_file}"></script>', f"<script>{js}</script>")
    except:
        pass

components.html(html, height=900, scrolling=True)
import streamlit as st
from pathlib import Path
import streamlit.components.v1 as components
import re

st.set_page_config(page_title="DMath", layout="wide")

html = Path("index.html").read_text(encoding="utf-8")

# 1. CSS - cari tag link apapun yang ke .css
def ganti_css(m):
    href = m.group(1)
    try:
        css = Path(href).read_text(encoding="utf-8")
        return f"<style>{css}</style>"
    except:
        return ""

html = re.sub(r'<link[^>]href="([^"]+\.css)"[^>]>', ganti_css, html)

# 2. JS - cari semua script src apapun bentuknya
def ganti_js(m):
    src = m.group(1).replace("./", "")
    try:
        js = Path(src).read_text(encoding="utf-8")
        return f"<script>{js}</script>"
    except:
        return f"<!-- gagal load {src} -->"

html = re.sub(r'<script[^>]src="([^"]+\.js)"[^>]></script>', ganti_js, html)

components.html(html, height=900, scrolling=True)

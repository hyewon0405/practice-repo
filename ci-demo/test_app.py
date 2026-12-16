from pathlib import Path

from app import add, multiply, subtract


def test_add():
    assert add(2, 3) == 5


def test_subtract():
    assert subtract(5, 3) == 2


def test_multiply():
    assert multiply(3, 4) == 12


def test_build_artifact():
    html = Path("dist/index.html").read_text(
        encoding="utf-8"
    )
    assert "2 + 3 = 5" in html

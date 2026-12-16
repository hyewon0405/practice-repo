from pathlib import Path


def add(a, b):
    return a + b


def subtract(a, b):
    return a - b


def multiply(a, b):
    return a * b


def build():
    output = Path("dist")
    output.mkdir(exist_ok=True)

    html = (
        "<html><body>"
        "<h1>Python CI/CD Project</h1>"
        f"<p>2 + 3 = {add(2, 3)}</p>"
        "<p>GitHub Actions Deployment Success!</p>"
        "</body></html>"
    )

    (output / "index.html").write_text(
        html, encoding="utf-8"
    )


if __name__ == "__main__":
    build()

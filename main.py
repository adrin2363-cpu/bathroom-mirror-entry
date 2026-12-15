from pathlib import Path
import os
import sys

LINE = "Morning, gorgeous — friendly reminder that the blue toothbrush is mine, and it would like to keep our relationship exclusive."
DATA = LINE.encode("utf-8")


def write_to(directory: Path) -> bool:
    target = directory / "entry.txt"
    try:
        directory.mkdir(parents=True, exist_ok=True)
        target.write_bytes(DATA)
        return True
    except OSError:
        try:
            if target.read_bytes() == DATA:
                return True
        except OSError:
            pass
        print(f"Unable to write {target}", file=sys.stderr)
        return False


repo_output = Path(__file__).resolve().parent / "output"
grader_output = Path(os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output")
repo_ok = write_to(repo_output)
grader_ok = write_to(grader_output)
print(len(LINE))
sys.exit(0 if repo_ok and grader_ok else 1)

import math
import secrets
import string
from pathlib import Path

SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?"


def load_common_passwords(path: str = "common_passwords.txt") -> set[str]:
    file_path = Path(path)
    if not file_path.exists():
        return {"password", "123456", "12345678", "qwerty", "admin", "letmein"}
    return {
        line.strip().lower()
        for line in file_path.read_text(encoding="utf-8").splitlines()
        if line.strip() and not line.startswith("#")
    }


def calculate_entropy(password: str) -> float:
    if not password:
        return 0.0
    pool = 0
    if any(c.islower() for c in password):
        pool += 26
    if any(c.isupper() for c in password):
        pool += 26
    if any(c.isdigit() for c in password):
        pool += 10
    if any(c in SYMBOLS or (not c.isalnum() and not c.isspace()) for c in password):
        pool += len(SYMBOLS)
    if pool == 0:
        return 0.0
    return round(len(password) * math.log2(pool), 2)


def analyze_password(password: str, common_set: set[str]) -> dict:
    entropy = calculate_entropy(password)
    is_common = password.strip().lower() in common_set
    issues = []

    if len(password) < 12:
        issues.append("Use at least 12 characters.")
    if not any(c.islower() for c in password):
        issues.append("Add lowercase letters.")
    if not any(c.isupper() for c in password):
        issues.append("Add uppercase letters.")
    if not any(c.isdigit() for c in password):
        issues.append("Add numbers.")
    if not any(not c.isalnum() for c in password):
        issues.append("Add special symbols.")
    if is_common:
        issues.append("Matches a common/leaked password.")

    if is_common or len(password) < 8:
        rating = "Weak"
    elif entropy < 60:
        rating = "Fair"
    elif entropy < 80:
        rating = "Strong"
    else:
        rating = "Very Strong"

    return {
        "length": len(password),
        "entropy_bits": entropy,
        "common_match": is_common,
        "rating": rating,
        "recommendations": issues,
    }


def generate_password(
    length: int = 16,
    use_lower: bool = True,
    use_upper: bool = True,
    use_digits: bool = True,
    use_symbols: bool = True,
) -> str:
    pools = []
    if use_lower:
        pools.append(string.ascii_lowercase)
    if use_upper:
        pools.append(string.ascii_uppercase)
    if use_digits:
        pools.append(string.digits)
    if use_symbols:
        pools.append(SYMBOLS)

    if not pools:
        raise ValueError("Select at least one character set.")
    if length < len(pools):
        length = len(pools)

    chars = [secrets.choice(pool) for pool in pools]
    combined = "".join(pools)
    chars.extend(secrets.choice(combined) for _ in range(length - len(chars)))

    secrets.SystemRandom().shuffle(chars)
    return "".join(chars)


if __name__ == "__main__":
    common = load_common_passwords()
    sample = generate_password(16)
    print("Generated:", sample)
    print("Analysis:", analyze_password(sample, common))
# Password Strength Analyzer & Secure Generator

A password security tool that measures password entropy, checks passwords against common weak password lists, and generates cryptographically secure passwords. Available as both a **web interface** (`HTML`, `CSS`, `JavaScript`) and a **Python utility** (`password_tool.py`).

## Features

- **Entropy Measurement:** Calculates password entropy to evaluate resistance against brute-force attacks.
- **Weak Password Detection:** Checks inputs against common weak password lists to flag predictable or easily guessed passwords.
- **Cryptographically Secure Generator:** Creates strong, randomized passwords tailored for better account security.
- **Dual Implementation:** Run it directly in the browser or from the command line using Python.

## Project Structure

```text
Password-Strength-Analyzer-Secure-Generator/
├── index.html        # Web interface structure
├── styles.css        # Styling and layout
├── app.js            # Client-side password analysis & generation logic
└── password_tool.py  # Python CLI/script implementation

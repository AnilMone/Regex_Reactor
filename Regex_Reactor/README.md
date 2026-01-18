# Regex Reactor
Regex Reactor is a Flask-based web application that replicates the core functionality of regex101.com.
It allows users to enter a test string and a regex pattern, and it displays all matched results with their positions.

## Features
- Input a test string and regex pattern
- Displays all matches
- Shows total match count
- Shows match start and end index
- Highlight preview of matches
- Handles invalid regex patterns safely

## Tech Stack
- Python (Flask)
- HTML, CSS, JavaScript
- Python Regex Engine (re module)

## Project Structure
Regex_Reactor/
│── app.py
│── requirements.txt
│── README.md
│── templates/
│     └── index.html
│── static/
      ├── style.css
      └── script.js

## Setup and Run

### 1) Install dependencies
pip install -r requirements.txt

### 2) Run the application
python app.py

### 3) Open in browser
http://127.0.0.1:5000

## Sample Inputs

### Email Extraction
Test String:
My email is anil@gmail.com and backup is test@yahoo.com

Regex Pattern:
\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b

### Phone Number Extraction
Test String:
Call me at 9876543210 or 9123456789

Regex Pattern:
\b[6-9]\d{9}\b

## Internship Task
This project was created as an internship assignment to clone the core regex matching functionality of regex101.com.

 
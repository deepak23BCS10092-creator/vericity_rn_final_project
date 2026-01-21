import PyPDF2
import sys

pdf_path = r"c:\rn_final_project\prd_react_native_final_project_10092.pdf"

try:
    with open(pdf_path, 'rb') as file:
        pdf_reader = PyPDF2.PdfReader(file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        print(text)
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)

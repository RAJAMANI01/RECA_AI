
from docx import Document
from io import BytesIO


def extract_text_from_docx(file_content: bytes):

    document = Document(BytesIO(file_content))

    extracted_text = ""

    for paragraph in document.paragraphs:
        extracted_text += paragraph.text + "\n"

    for table in document.tables:
        for row in table.rows:
            for cell in row.cells:
                extracted_text += cell.text + "\n"

    return extracted_text

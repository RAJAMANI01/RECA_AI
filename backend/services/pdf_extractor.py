
import fitz


def extract_text_from_pdf(file_content: bytes):

    pdf = fitz.open(
        stream=file_content,
        filetype="pdf"
    )

    extracted_text = ""

    for page in pdf:
        extracted_text += page.get_text()

    pdf.close()

    return extracted_text

import xml.etree.ElementTree as ET
import sys

def extract_text(xml_file):
    try:
        tree = ET.parse(xml_file)
        root = tree.getroot()
        
        # Define namespaces
        namespaces = {
            'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
        }
        
        text_content = []
        
        # Find all paragraphs
        for p in root.findall('.//w:p', namespaces):
            paragraph_text = []
            for r in p.findall('.//w:r', namespaces):
                for t in r.findall('.//w:t', namespaces):
                    if t.text:
                        paragraph_text.append(t.text)
            
            if paragraph_text:
                text_content.append(''.join(paragraph_text))
                
        return '\n'.join(text_content)
    except Exception as e:
        return str(e)

if __name__ == "__main__":
    file_path = r"c:/Users/user/Desktop/AntigravityCodes/portfolio-mfe/remote/resume_content/word/document.xml"
    with open("resume_text.txt", "w", encoding="utf-8") as f:
        f.write(extract_text(file_path))

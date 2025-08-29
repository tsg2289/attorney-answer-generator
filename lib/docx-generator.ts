import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx'
import { saveAs } from 'file-saver'

export interface AnswerData {
  plaintiffName: string
  defendantName: string
  generatedAnswer: string
}

export function generateWordDocument(data: AnswerData): Document {
  const { plaintiffName, defendantName, generatedAnswer } = data
  
  // Split the answer into sections
  const sections = generatedAnswer.split('\n\n')
  const paragraphs: Paragraph[] = []

  // Add title
  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: "ANSWER TO COMPLAINT",
          bold: true,
          size: 28,
        }),
      ],
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: {
        after: 400,
      },
    })
  )

  // Add case information
  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `Case: ${plaintiffName} v. ${defendantName}`,
          bold: true,
          size: 24,
        }),
      ],
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: {
        after: 300,
      },
    })
  )

  // Process each section of the answer
  sections.forEach((section, index) => {
    if (section.trim() === '') return

    // Check if this is a defense heading
    if (section.includes('AFFIRMATIVE DEFENSE') || section.includes('WHEREFORE')) {
      const lines = section.split('\n')
      lines.forEach((line, lineIndex) => {
        if (line.trim() === '') return

        if (line.includes('AFFIRMATIVE DEFENSE') || line.includes('WHEREFORE')) {
          // Defense title
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: line.trim(),
                  bold: true,
                  size: 22,
                }),
              ],
              spacing: {
                before: 200,
                after: 100,
              },
            })
          )
        } else if (line.startsWith('(') && line.endsWith(')')) {
          // Defense subtitle
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: line.trim(),
                  bold: true,
                  italics: true,
                  size: 20,
                }),
              ],
              spacing: {
                after: 100,
              },
            })
          )
        } else {
          // Regular content
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: line.trim(),
                  size: 20,
                }),
              ],
              spacing: {
                after: 100,
              },
              alignment: line.includes('1.') || line.includes('2.') || line.includes('3.') || 
                        line.includes('4.') || line.includes('5.') ? AlignmentType.LEFT : AlignmentType.JUSTIFIED,
            })
          )
        }
      })
    } else if (section.includes('AI ANALYSIS') || section.includes('NOTE:')) {
      // AI Analysis or notes section
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: section.trim(),
              size: 18,
              italics: true,
              color: "666666",
            }),
          ],
          spacing: {
            before: 300,
            after: 100,
          },
          border: {
            top: {
              color: "CCCCCC",
              size: 1,
              style: "single",
            },
          },
        })
      )
    } else {
      // Regular paragraph
      const lines = section.split('\n')
      lines.forEach(line => {
        if (line.trim() === '') return
        
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: line.trim(),
                size: 20,
              }),
            ],
            spacing: {
              after: 100,
            },
            alignment: AlignmentType.JUSTIFIED,
          })
        )
      })
    }
  })

  // Add signature section
  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `Dated: ${new Date().toLocaleDateString()}`,
          size: 20,
        }),
      ],
      spacing: {
        before: 400,
        after: 200,
      },
    })
  )

  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: "Respectfully submitted,",
          size: 20,
        }),
      ],
      spacing: {
        after: 300,
      },
    })
  )

  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: "_____________________________",
          size: 20,
        }),
      ],
      spacing: {
        after: 100,
      },
    })
  )

  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: "[Attorney's Name]",
          size: 20,
        }),
      ],
      spacing: {
        after: 100,
      },
    })
  )

  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: "[Law Firm Name]",
          size: 20,
        }),
      ],
      spacing: {
        after: 100,
      },
    })
  )

  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `Attorney for Defendant ${defendantName}`,
          size: 20,
        }),
      ],
    })
  )

  return new Document({
    sections: [
      {
        properties: {},
        children: paragraphs,
      },
    ],
  })
}

export async function downloadWordDocument(data: AnswerData): Promise<void> {
  const doc = generateWordDocument(data)
  
  try {
    const blob = await Packer.toBlob(doc)
    const fileName = `Answer_${data.defendantName.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().split('T')[0]}.docx`
    saveAs(blob, fileName)
  } catch (error) {
    console.error('Error generating Word document:', error)
    throw new Error('Failed to generate Word document')
  }
}

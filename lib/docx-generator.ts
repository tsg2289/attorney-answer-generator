import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, PageBreak, Table, TableRow, TableCell, WidthType, BorderStyle as TableBorderStyle, Footer, SimpleField, Header } from 'docx'
import { saveAs } from 'file-saver'

export interface AnswerData {
  plaintiffName: string
  defendantName: string
  generatedAnswer: string
  attorneyName?: string
  stateBarNumber?: string
  email?: string
  lawFirmName?: string
  address?: string
  phone?: string
  fax?: string
  county?: string
  caseNumber?: string
  judge?: string
  department?: string
  actionFiled?: string
  trialDate?: string
}

export function generateWordDocument(data: AnswerData): Document {
  const { 
    plaintiffName, 
    defendantName, 
    generatedAnswer,
    attorneyName = "[Attorney Name]",
    stateBarNumber = "[State Bar No.]",
    email = "[email@lawfirm.com]",
    lawFirmName = "[LAW FIRM NAME]",
    address = "[Address]",
    phone = "[Phone Number]",
    fax = "[Fax Number]",
    county = "LOS ANGELES",
    caseNumber = "[Case No.]",
    judge = "[Judge Name]",
    department = "[Dept.]",
    actionFiled = "September 3, 2020",
    trialDate = "None"
  } = data
  
  const children: (Paragraph | Table)[] = []
  let lineCount = 0

  // Helper function to add paragraph and track line count with double spacing
  const addParagraph = (paragraph: Paragraph) => {
    children.push(paragraph)
    lineCount++
    
    // Add page break after every 28 lines
    if (lineCount % 28 === 0) {
      children.push(
        new Paragraph({
          children: [new PageBreak()],
          spacing: { line: 240 }, // Ensure page break has 12-point spacing
        })
      )
    }
  }

  // Helper function to create 12-point line spaced paragraph
  const createDoubleParagraph = (textRuns: any[], options: any = {}) => {
    return new Paragraph({
      children: textRuns,
      spacing: { 
        line: 240, // Exactly 12 point line spacing
        ...options.spacing 
      },
      ...options
    })
  }

  // Helper function to add table
  const addTable = (table: Table, estimatedLines: number = 1) => {
    children.push(table)
    lineCount += estimatedLines
    
    // Add page break after every 28 lines
    if (lineCount % 28 === 0) {
      children.push(
        new Paragraph({
          children: [new PageBreak()],
        })
      )
    }
  }

  // Attorney Header Information
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: `${attorneyName.toUpperCase()}, State Bar No. ${stateBarNumber}`,
          size: 24,
        }),
    ], { spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: email,
          size: 24,
        }),
    ], { spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: lawFirmName.toUpperCase(),
          size: 24,
        }),
    ], { spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "Attorneys at Law",
          size: 24,
        }),
    ], { spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: address,
          size: 24,
        }),
    ], { spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: `Telephone: ${phone}`,
          size: 24,
        }),
    ], { spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: `Facsimile: ${fax}`,
          size: 24,
        }),
    ], { spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: `Attorneys for Defendant ${defendantName}`,
          size: 24,
        }),
    ], { spacing: { after: 400 } })
  )

  // Court Header
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "SUPERIOR COURT OF THE STATE OF CALIFORNIA",
          size: 24,
        }),
    ], { alignment: AlignmentType.CENTER, spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: `COUNTY OF ${county.toUpperCase()}`,
          size: 24,
        }),
    ], { alignment: AlignmentType.CENTER, spacing: { after: 200 } })
  )

  // Case Caption Table (Two Column Layout)
  const caseCaptionTable = new Table({
    width: {
      size: 100,
      type: WidthType.PERCENTAGE,
    },
    borders: {
      top: { style: TableBorderStyle.NONE, size: 0 },
      bottom: { style: TableBorderStyle.NONE, size: 0 },
      left: { style: TableBorderStyle.NONE, size: 0 },
      right: { style: TableBorderStyle.NONE, size: 0 },
      insideHorizontal: { style: TableBorderStyle.NONE, size: 0 },
      insideVertical: { style: TableBorderStyle.SINGLE, size: 4, color: "000000" },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: {
              size: 60,
              type: WidthType.PERCENTAGE,
            },
            borders: {
              bottom: { style: TableBorderStyle.SINGLE, size: 4, color: "000000" },
              top: { style: TableBorderStyle.NONE, size: 0 },
              left: { style: TableBorderStyle.NONE, size: 0 },
              right: { style: TableBorderStyle.NONE, size: 0 },
            },
      children: [
                createDoubleParagraph([
        new TextRun({
          text: `${plaintiffName.toUpperCase()}, an individual,`,
          size: 24,
        }),
                ], { spacing: { after: 0 } }),
                createDoubleParagraph([
                  new TextRun({
                    text: "",
                    size: 24,
                  }),
                ], { spacing: { after: 0 } }),
                createDoubleParagraph([
        new TextRun({
          text: "Plaintiffs,",
          size: 24,
        }),
                ], { spacing: { after: 100 } }),
                createDoubleParagraph([
        new TextRun({
          text: "v.",
          size: 24,
        }),
                ], { spacing: { after: 100 } }),
                createDoubleParagraph([
        new TextRun({
          text: `${defendantName.toUpperCase()}, an individual; and DOES 1 to 25, Inclusive`,
          size: 24,
        }),
                ], { spacing: { after: 0 } }),
                createDoubleParagraph([
                  new TextRun({
                    text: "",
                    size: 24,
                  }),
                ], { spacing: { after: 0 } }),
                createDoubleParagraph([
        new TextRun({
          text: "Defendants.",
          size: 24,
        }),
                ], { spacing: { after: 0 } }),
              ],
          }),
          new TableCell({
            width: {
              size: 40,
              type: WidthType.PERCENTAGE,
            },
            borders: {
              bottom: { style: TableBorderStyle.NONE, size: 0 },
              top: { style: TableBorderStyle.NONE, size: 0 },
              left: { style: TableBorderStyle.NONE, size: 0 },
              right: { style: TableBorderStyle.NONE, size: 0 },
            },
      children: [
              createDoubleParagraph([
        new TextRun({
          text: `Case No. ${caseNumber}`,
          size: 24,
        }),
              ], { spacing: { after: 100 } }),
              createDoubleParagraph([
                new TextRun({
                  text: "",
                  size: 24,
                }),
              ], { spacing: { after: 0 } }),
              createDoubleParagraph([
        new TextRun({
          text: "Assigned for All Purposes to:",
          size: 24,
        }),
              ], { spacing: { after: 0 } }),
              createDoubleParagraph([
        new TextRun({
          text: `Hon. ${judge}`,
          size: 24,
        }),
              ], { spacing: { after: 0 } }),
              createDoubleParagraph([
        new TextRun({
          text: `Dept. ${department}`,
          size: 24,
                }),
              ], { spacing: { after: 100 } }),
              createDoubleParagraph([
        new TextRun({
          text: `Action Filed: ${actionFiled}`,
          size: 24,
        }),
              ], { spacing: { after: 0 } }),
              createDoubleParagraph([
        new TextRun({
          text: `Trial Date: ${trialDate}`,
          size: 24,
        }),
              ], { spacing: { after: 0 } }),
            ],
          }),
        ],
        }),
      ],
    })

  addTable(caseCaptionTable, 8)

  // Title
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: `DEFENDANT ${defendantName.toUpperCase()}'S ANSWER TO PLAINTIFFS' COMPLAINT; DEMAND FOR JURY TRIAL`,
          bold: true,
          size: 24,
        }),
    ], { alignment: AlignmentType.CENTER, spacing: { after: 200 } })
  )

  // Filing information
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: `Action Filed: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`,
          size: 24,
        }),
    ], { spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "Trial Date: None",
          size: 24,
        }),
    ], { spacing: { after: 200 } })
  )

  // Opening Statement
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "TO PLAINTIFFS AND TO THEIR ATTORNEYS OF RECORD:",
          size: 24,
        }),
    ], { spacing: { after: 200 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: `Defendant ${defendantName} ("Defendant") answers Plaintiffs ${plaintiffName} ("Plaintiffs") Complaint as follows:`,
          size: 24,
        }),
    ], { spacing: { after: 200 }, alignment: AlignmentType.JUSTIFIED })
  )

  // Jury Demand
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "Defendant hereby demands a jury trial in the above-entitled action.",
          size: 24,
        }),
    ], { spacing: { after: 200 }, alignment: AlignmentType.JUSTIFIED })
  )

  // General Denial
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "Pursuant to the provisions of Section 431.30, subdivision (d) of the Code of Civil Procedure, Defendant generally and specifically denies each and every allegation of Plaintiffs' Complaint, and the whole thereof, including each purported cause of action contained therein, and Defendant denies that Plaintiffs have been damaged in any sum, or sums, due to the conduct or omissions of Defendant.",
          size: 24,
        }),
    ], { spacing: { after: 200 }, alignment: AlignmentType.JUSTIFIED })
  )

  // Affirmative Defenses Introduction
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "Defendant herein alleges and sets forth separately and distinctly the following affirmative defenses to each and every cause of action as alleged in Plaintiffs' Complaint as though pleaded separately to each and every such cause of action.",
          size: 24,
        }),
    ], { spacing: { after: 300 }, alignment: AlignmentType.JUSTIFIED })
  )

  // Standard Affirmative Defenses
  const affirmativeDefenses = [
    {
      number: "FIRST",
      title: "(Failure To State A Cause of Action)",
      content: "Defendant is informed and believes and thereon alleges that each and every cause of action in Plaintiffs' complaint fails to state facts sufficient to state a claim upon which relief can be granted."
    },
    {
      number: "SECOND",
      title: "(Plaintiffs' Comparative Negligence)",
      content: "Defendant is informed and believes and thereon alleges that Plaintiffs were careless and negligent in and about the matters alleged in Plaintiffs' complaint, and that said carelessness and negligence actually and/or proximately caused, or contributed to, in whole or in part, Plaintiffs' alleged damages and that said damages, if any, must be diminished in proportion to the amount of fault properly attributable to Plaintiffs."
    },
    {
      number: "THIRD",
      title: "(Third Parties' Comparative Fault)",
      content: "Defendant is informed and believes and thereon alleges that if Plaintiffs suffered or sustained any obligation or liability for any loss, damage or injury as alleged in the complaint, such loss, damage or injury was proximately caused or contributed to by the wrongful and negligent acts and conduct of parties, persons or entities other than this answering Defendant, and that such wrongful and negligent acts or conduct were an intervening or superseding cause of the loss, damage or injury of which Plaintiffs complain."
    },
    {
      number: "FOURTH",
      title: "(Assumption of the Risk)",
      content: "Defendant is informed and believes and thereon alleges that Plaintiffs are barred from asserting any claim against Defendant by reason of the fact that Plaintiffs impliedly and voluntarily assumed the risk of the matters causing the injuries and damages incurred, if any."
    },
    {
      number: "FIFTH",
      title: "(Failure To Mitigate Damages)",
      content: "Defendant is informed and believes and thereon alleges that Plaintiffs failed to take reasonable efforts to mitigate the damages that allegedly were incurred."
    },
    {
      number: "SIXTH",
      title: "(No Causation)",
      content: "Defendant is informed and believes and thereon alleges that Plaintiffs are barred from recovery against Defendant because any losses or damages purportedly sustained by Plaintiffs was not proximately caused by any act or omission of Defendant."
    },
    {
      number: "SEVENTH",
      title: "(Proportionate Liability)",
      content: "Defendant is informed and believes and thereon alleges that in the event Plaintiffs are entitled to non-economic damages including, but not limited to, pain, suffering, inconvenience, mental suffering, emotional distress, loss of society and companionship, loss of consortium, and/or injury to reputation and humiliation, Defendant shall be liable only for the amount of non-economic damages, if any, allocated to each Defendant's percentage of fault, and a separate judgment shall be rendered against Defendant for that amount pursuant to California Civil Code section 1431.2."
    },
    {
      number: "EIGHTH",
      title: "(Substantial Factor)",
      content: "Defendant is informed and believes and thereon alleges that the acts and omissions of Defendant as alleged in Plaintiffs' claims for relief were not a substantial factor of the loss or damage for which Plaintiffs seeks recovery."
    },
    {
      number: "NINTH",
      title: "(Statute of Limitations)",
      content: "Defendant is informed and believes and thereon alleges that the complaint, and each and every cause of action contained therein, is barred by the applicable statute of limitations including, but not limited to, California Code of Civil Procedure sections 335.1, 338, 338.1, 340.3, 343, and 340.8."
    },
    {
      number: "TENTH",
      title: "(Estoppel)",
      content: "Defendant is informed and believes and thereon alleges that Plaintiffs should be barred from asserting the claims based upon the equitable doctrine of estoppel."
    }
  ]

  affirmativeDefenses.forEach((defense) => {
    // Defense heading - BOLD and UNDERLINED
    addParagraph(
      new Paragraph({
        children: [
          new TextRun({
            text: `${defense.number} AFFIRMATIVE DEFENSE`,
            size: 24,
            bold: true,
            underline: {},
          }),
        ],
        spacing: { after: 0 },
        alignment: AlignmentType.CENTER,
      })
    )

    // Defense subtitle - BOLD and UNDERLINED
    addParagraph(
      new Paragraph({
        children: [
          new TextRun({
            text: `(To All Causes of Action)`,
            size: 24,
            bold: true,
            underline: {},
          }),
        ],
        spacing: { after: 0 },
        alignment: AlignmentType.CENTER,
      })
    )

    // Defense title - BOLD and UNDERLINED
    addParagraph(
      new Paragraph({
        children: [
          new TextRun({
            text: defense.title,
            size: 24,
            bold: true,
            underline: {},
          }),
        ],
        spacing: { after: 100 },
        alignment: AlignmentType.CENTER,
      })
    )

    // Defense content - Regular formatting with numbered paragraph
    addParagraph(
      new Paragraph({
        children: [
          new TextRun({
            text: `1. ${defense.content}`,
            size: 24,
          }),
        ],
        spacing: { after: 200 },
        alignment: AlignmentType.JUSTIFIED,
      })
    )
  })

  // Page break lines
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "/ / /",
          size: 24,
        }),
    ], { spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "/ / /",
          size: 24,
        }),
    ], { spacing: { after: 0 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "/ / /",
          size: 24,
        }),
    ], { spacing: { after: 200 } })
  )

  // WHEREFORE Prayer for Relief
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "WHEREFORE, Defendant prays for judgment as follows:",
          size: 24,
        }),
    ], { spacing: { after: 200 } })
  )

  const prayerItems = [
    "That Plaintiffs take nothing by way of their Complaint;",
    "That Plaintiffs' Complaint and all causes of action be dismissed with prejudice;",
    "That Defendant be awarded costs of suit incurred;",
    "That Defendant be awarded reasonable attorneys' fees, if applicable; and",
    "For such other and further relief as the Court may deem just and proper."
  ]

  prayerItems.forEach((item, index) => {
    addParagraph(
      createDoubleParagraph([
          new TextRun({
            text: `${index + 1}. ${item}`,
            size: 24,
          }),
      ], { spacing: { after: 100 } })
    )
  })

  // Date and signature
  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: `Dated: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`,
          size: 24,
        }),
    ], { spacing: { before: 200, after: 200 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: lawFirmName.toUpperCase(),
          size: 24,
        }),
    ], { spacing: { after: 300 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "By:",
          size: 24,
        }),
    ], { spacing: { after: 200 } })
  )

  addParagraph(
    createDoubleParagraph([
        new TextRun({
          text: "_____________________________",
          size: 24,
        }),
    ], { spacing: { after: 100 } })
  )

  addParagraph(
    createDoubleParagraph([
      new TextRun({
        text: attorneyName,
        size: 24,
      }),
    ], { spacing: { after: 100 } })
  )

  addParagraph(
    createDoubleParagraph([
      new TextRun({
        text: `Attorneys for Defendant ${defendantName}`,
        size: 24,
      }),
    ], { spacing: { after: 400 } })
  )

  // Proof of Service
  addParagraph(
    createDoubleParagraph([
      new TextRun({
        text: "PROOF OF SERVICE",
        bold: true,
        size: 24,
      }),
    ], { alignment: AlignmentType.CENTER, spacing: { after: 200 } })
  )

  addParagraph(
    new Paragraph({
      children: [
        new TextRun({
          text: `STATE OF CALIFORNIA, COUNTY OF ${county.toUpperCase()}`,
          size: 24,
        }),
      ],
      spacing: { after: 200 },
    })
  )

  addParagraph(
    new Paragraph({
      children: [
        new TextRun({
          text: `At the time of service, I was over 18 years of age and not a party to this action. I am employed in the County of ${county}, State of California. My business address is ${address}.`,
          size: 24,
        }),
      ],
      spacing: { after: 200 },
      alignment: AlignmentType.JUSTIFIED,
    })
  )

  addParagraph(
    new Paragraph({
      children: [
        new TextRun({
          text: `On ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}, I served true copies of the following document(s) described as DEFENDANT ${defendantName.toUpperCase()}'S ANSWER TO PLAINTIFFS' COMPLAINT; DEMAND FOR JURY TRIAL on the interested parties in this action as follows:`,
          size: 24,
        }),
      ],
      spacing: { after: 200 },
      alignment: AlignmentType.JUSTIFIED,
    })
  )

  addParagraph(
    new Paragraph({
      children: [
        new TextRun({
          text: `BY E-MAIL OR ELECTRONIC TRANSMISSION: I caused a copy of the document(s) to be sent from e-mail address ${email} to the persons at the e-mail addresses listed in the Service List. I did not receive, within a reasonable time after the transmission, any electronic message or other indication that the transmission was unsuccessful.`,
          size: 24,
        }),
      ],
      spacing: { after: 200 },
      alignment: AlignmentType.JUSTIFIED,
    })
  )

  addParagraph(
    new Paragraph({
      children: [
        new TextRun({
          text: "I declare under penalty of perjury under the laws of the State of California that the foregoing is true and correct.",
          size: 24,
        }),
      ],
      spacing: { after: 200 },
      alignment: AlignmentType.JUSTIFIED,
    })
  )

  addParagraph(
    new Paragraph({
      children: [
        new TextRun({
          text: `Executed on ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}, at ${county}, California.`,
          size: 24,
        }),
      ],
      spacing: { after: 200 },
    })
  )

  addParagraph(
    new Paragraph({
      children: [
        new TextRun({
          text: "_____________________________",
          size: 24,
        }),
      ],
      spacing: { after: 100 },
    })
  )

  addParagraph(
    new Paragraph({
      children: [
        new TextRun({
          text: "[Signature]",
          size: 24,
        }),
      ],
    })
  )



  // Create first page header with law firm info
  const createFirstPageHeader = () => {
    return new Header({
      children: [
        new Paragraph({
          children: [
            new TextRun({
              text: "Walsworth",
              size: 24,
              bold: true,
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { line: 240, before: 0, after: 0 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "ONE CITY BOULEVARD WEST, FIFTH FLOOR",
              size: 24,
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { line: 240, before: 0, after: 0 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "ORANGE, CALIFORNIA 92868-3677",
              size: 24,
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { line: 240, before: 0, after: 0 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "Tel  (714) 634-2522  •  Fax (714) 634-0686",
              size: 24,
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { line: 240, before: 0, after: 200 },
        }),
      ],
    })
  }

  // Create default header with line numbers 1-28
  const createLineNumberHeader = () => {
    const lineNumbers = Array.from({ length: 28 }, (_, i) => i + 1)
    
    return new Header({
      children: lineNumbers.map(num => 
        new Paragraph({
          children: [
            new TextRun({
              text: num.toString(),
              size: 24,
            }),
          ],
          indent: {
            left: -1080, // Position in left margin
          },
          spacing: { line: 240, before: 0, after: 0 },
        })
      ),
    })
  }

  // Create first page footer
  const createFirstPageFooter = () => {
    return new Footer({
      children: [
        new Paragraph({
          children: [],
          spacing: { line: 240, before: 0, after: 100 },
        }),
        new Paragraph({
          children: [],
          spacing: { line: 240, before: 0, after: 100 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "- ",
              size: 24,
            }),
            new SimpleField("PAGE"),
            new TextRun({
              text: " -",
              size: 24,
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { line: 240, before: 0, after: 100 },
        }),
        new Paragraph({
          children: [],
          spacing: { line: 240, before: 0, after: 100 },
        }),
        new Paragraph({
          children: [],
          spacing: { line: 240, before: 0, after: 100 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "DEFENDANT'S ANSWER TO COMPLAINT",
              size: 24,
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { line: 240, before: 0, after: 0 },
        }),
      ],
    })
  }

  // Create default footer
  const createDefaultFooter = () => {
    return new Footer({
      children: [
        new Paragraph({
          children: [],
          spacing: { line: 240, before: 0, after: 100 },
        }),
        new Paragraph({
          children: [],
          spacing: { line: 240, before: 0, after: 100 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "- ",
              size: 24,
            }),
            new SimpleField("PAGE"),
            new TextRun({
              text: " -",
              size: 24,
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { line: 240, before: 0, after: 100 },
        }),
        new Paragraph({
          children: [],
          spacing: { line: 240, before: 0, after: 100 },
        }),
        new Paragraph({
          children: [],
          spacing: { line: 240, before: 0, after: 100 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "DEFENDANT'S ANSWER TO COMPLAINT",
              size: 24,
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { line: 240, before: 0, after: 0 },
        }),
      ],
    })
  }

  return new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              left: 1440,      // 1 inch left margin in twips
              right: 1440,     // 1 inch right margin in twips
              top: 1440,       // 1 inch top margin in twips
              bottom: 1440,    // 1 inch bottom margin in twips
            },
          },
          titlePage: true, // Enable different first page
        },
        headers: {
          first: createFirstPageHeader(),
          default: createLineNumberHeader(),
          even: createLineNumberHeader(),
        },
        footers: {
          first: createFirstPageFooter(),
          default: createDefaultFooter(),
          even: createDefaultFooter(),
        },
        children: children,
      },
    ],
  })
}

export async function downloadWordDocument(data: AnswerData): Promise<void> {
  console.log('Starting Word document generation...', data)
  
  try {
    const doc = generateWordDocument(data)
    console.log('Document object created successfully')
    
    const blob = await Packer.toBlob(doc)
    console.log('Blob created successfully, size:', blob.size)
    
    const fileName = `Answer_${data.defendantName.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().split('T')[0]}.docx`
    console.log('Generated filename:', fileName)
    
    // Enhanced download method with better error handling
    if (typeof saveAs === 'function') {
      console.log('Using file-saver method')
      try {
        saveAs(blob, fileName)
        console.log('file-saver download initiated')
        return
      } catch (saveAsError) {
        console.warn('file-saver failed:', saveAsError)
      }
    }
    
    // Fallback to manual download method
    console.log('Using manual download method')
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    link.style.display = 'none'
    
    // Add to DOM, click, and remove
    document.body.appendChild(link)
    link.click()
    
    // Cleanup after a short delay
    setTimeout(() => {
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      console.log('Manual download cleanup completed')
    }, 100)
    
  } catch (error) {
    console.error('Error generating Word document:', error)
    if (error instanceof Error) {
    console.error('Error stack:', error.stack)
    throw new Error(`Failed to generate Word document: ${error.message}`)
    } else {
      throw new Error(`Failed to generate Word document: ${String(error)}`)
    }
  }
}

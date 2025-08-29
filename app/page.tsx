'use client'

import { useState } from 'react'
import { FileText, Scale, Users, Copy, Download, FileDown } from 'lucide-react'
import toast from 'react-hot-toast'
import { downloadWordDocument as generateWordDoc } from '@/lib/docx-generator'

export default function Home() {
  const [formData, setFormData] = useState({
    plaintiffName: '',
    defendantName: '',
    complaintText: ''
  })
  const [generatedAnswer, setGeneratedAnswer] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const generateAnswer = async () => {
    if (!formData.plaintiffName || !formData.defendantName || !formData.complaintText) {
      toast.error('Please fill in all required fields')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/generate-answer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to generate answer')
      }

      const data = await response.json()
      setGeneratedAnswer(data.answer)
      toast.success('Answer generated successfully!')
    } catch (error) {
      console.error('Error generating answer:', error)
      toast.error('Failed to generate answer. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedAnswer)
    toast.success('Answer copied to clipboard!')
  }

  const downloadAnswer = () => {
    const element = document.createElement('a')
    const file = new Blob([generatedAnswer], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `answer_${formData.defendantName}_${new Date().toLocaleDateString()}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    toast.success('Answer downloaded as text!')
  }

  const downloadWordDoc = async () => {
    if (!generatedAnswer) {
      toast.error('No answer to download')
      return
    }

    try {
      await generateWordDoc({
        plaintiffName: formData.plaintiffName,
        defendantName: formData.defendantName,
        generatedAnswer: generatedAnswer
      })
      toast.success('Word document downloaded!')
    } catch (error) {
      console.error('Error downloading Word document:', error)
      toast.error('Failed to download Word document')
    }
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Scale className="w-12 h-12 text-secondary mr-4" />
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Attorney Answer Generator
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Professional California Civil Answer Generator with AI-powered enhancements
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="glass-effect rounded-xl p-6 space-y-6">
            <div className="flex items-center mb-6">
              <FileText className="w-6 h-6 text-secondary mr-3" />
              <h2 className="text-2xl font-semibold text-white">Document Information</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <Users className="w-4 h-4 inline mr-2" />
                  Plaintiff Name *
                </label>
                <input
                  type="text"
                  name="plaintiffName"
                  value={formData.plaintiffName}
                  onChange={handleInputChange}
                  placeholder="e.g., John Smith"
                  className="w-full px-4 py-3 bg-surface border border-secondary/30 rounded-lg focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 text-white transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <Users className="w-4 h-4 inline mr-2" />
                  Defendant Name *
                </label>
                <input
                  type="text"
                  name="defendantName"
                  value={formData.defendantName}
                  onChange={handleInputChange}
                  placeholder="e.g., Acme Inc."
                  className="w-full px-4 py-3 bg-surface border border-secondary/30 rounded-lg focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 text-white transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <FileText className="w-4 h-4 inline mr-2" />
                  Complaint Text *
                </label>
                <textarea
                  name="complaintText"
                  value={formData.complaintText}
                  onChange={handleInputChange}
                  placeholder="Paste the full complaint text here..."
                  rows={12}
                  className="w-full px-4 py-3 bg-surface border border-secondary/30 rounded-lg focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 text-white transition-all resize-vertical"
                />
              </div>

              <button
                onClick={generateAnswer}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-secondary to-accent text-black font-semibold py-4 px-6 rounded-lg hover:from-accent hover:to-secondary transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="loading-spinner mr-3"></div>
                    Generating Answer...
                  </div>
                ) : (
                  'Generate Answer'
                )}
              </button>
            </div>
          </div>

          {/* Generated Answer */}
          <div className="glass-effect rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-white flex items-center">
                <Scale className="w-6 h-6 text-secondary mr-3" />
                Generated Answer
              </h2>
              {generatedAnswer && (
                <div className="flex space-x-2">
                  <button
                    onClick={copyToClipboard}
                    className="bg-secondary/20 hover:bg-secondary/30 text-secondary p-2 rounded-lg transition-all"
                    title="Copy to clipboard"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                  <button
                    onClick={downloadAnswer}
                    className="bg-secondary/20 hover:bg-secondary/30 text-secondary p-2 rounded-lg transition-all"
                    title="Download as text file"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                  <button
                    onClick={downloadWordDoc}
                    className="bg-accent/20 hover:bg-accent/30 text-accent p-2 rounded-lg transition-all"
                    title="Download as Word document"
                  >
                    <FileDown className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            <div className="bg-surface/50 rounded-lg p-4 min-h-[500px] max-h-[600px] overflow-y-auto">
              {generatedAnswer ? (
                <pre className="whitespace-pre-wrap text-gray-200 text-sm leading-relaxed">
                  {generatedAnswer}
                </pre>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <Scale className="w-16 h-16 mx-auto mb-4 opacity-30" />
                    <p>Generated answer will appear here...</p>
                  </div>
                </div>
              )}
            </div>

            {generatedAnswer && (
              <div className="mt-6 p-4 bg-gradient-to-r from-secondary/10 to-accent/10 rounded-lg border border-secondary/20">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                  <FileDown className="w-5 h-5 mr-2" />
                  Download Options
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={downloadWordDoc}
                    className="flex items-center px-4 py-2 bg-gradient-to-r from-accent to-secondary text-black font-semibold rounded-lg hover:from-secondary hover:to-accent transition-all transform hover:scale-105"
                  >
                    <FileDown className="w-4 h-4 mr-2" />
                    Download Word (.docx)
                  </button>
                  <button
                    onClick={downloadAnswer}
                    className="flex items-center px-4 py-2 bg-surface border border-secondary/30 text-secondary rounded-lg hover:bg-secondary/10 transition-all"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Text (.txt)
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center px-4 py-2 bg-surface border border-secondary/30 text-secondary rounded-lg hover:bg-secondary/10 transition-all"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy to Clipboard
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>© 2024 Attorney Answer Generator. Professional legal document generation.</p>
        </div>
      </div>
    </div>
  )
}

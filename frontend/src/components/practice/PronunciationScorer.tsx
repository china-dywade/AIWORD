'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'

interface PronunciationScorerProps {
  word: string
  onScore?: (score: number) => void
  className?: string
}

export function PronunciationScorer({ word, onScore, className }: PronunciationScorerProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [score, setScore] = useState<number | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' })
        await analyzePronunciation(audioBlob)
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error('录音失败:', error)
      alert('无法访问麦克风，请检查权限设置')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const analyzePronunciation = async (audioBlob: Blob) => {
    setIsAnalyzing(true)
    
    try {
      // TODO: 实际的发送音频到后端进行分析
      // 这里模拟评分结果
      setTimeout(() => {
        const mockScore = Math.floor(Math.random() * 30) + 70 // 70-100分
        setScore(mockScore)
        onScore?.(mockScore)
        setIsAnalyzing(false)
      }, 2000)
    } catch (error) {
      console.error('发音分析失败:', error)
      setIsAnalyzing(false)
      alert('发音分析失败，请重试')
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-yellow-600'
    if (score >= 70) return 'text-orange-600'
    return 'text-red-600'
  }

  const getScoreText = (score: number) => {
    if (score >= 90) return '优秀'
    if (score >= 80) return '良好'
    if (score >= 70) return '及格'
    return '需要改进'
  }

  return (
    <div className={`p-6 bg-white rounded-lg border ${className || ''}`}>
      <h3 className="text-lg font-semibold mb-4">发音练习: {word}</h3>
      
      <div className="flex flex-col items-center space-y-4">
        {!isRecording ? (
          <Button
            onClick={startRecording}
            variant="primary"
            size="lg"
            className="flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
            <span>开始录音</span>
          </Button>
        ) : (
          <Button
            onClick={stopRecording}
            variant="secondary"
            size="lg"
            className="flex items-center space-x-2 bg-red-600 text-white hover:bg-red-700"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
            </svg>
            <span>停止录音</span>
          </Button>
        )}

        {isRecording && (
          <div className="flex items-center space-x-2 text-red-600">
            <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
            <span className="text-sm">正在录音...</span>
          </div>
        )}

        {isAnalyzing && (
          <div className="flex items-center space-x-2 text-blue-600">
            <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
            <span className="text-sm">正在分析发音...</span>
          </div>
        )}

        {score !== null && !isAnalyzing && (
          <div className="text-center space-y-2">
            <div className={`text-3xl font-bold ${getScoreColor(score)}`}>
              {score}
            </div>
            <div className={`text-lg ${getScoreColor(score)}`}>
              {getScoreText(score)}
            </div>
            <div className="text-sm text-gray-600">
              发音评分 (满分100分)
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium mb-2">发音提示:</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• 清晰发音每个音节</li>
          <li>• 注意重音位置</li>
          <li>• 保持适当的语速</li>
          <li>• 录音时保持安静环境</li>
        </ul>
      </div>
    </div>
  )
}
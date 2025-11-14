'use client'

import { useState } from 'react'
import { WordCard } from '@/components/words/WordCard'
import { PronunciationScorer } from '@/components/practice/PronunciationScorer'
import { Button } from '@/components/ui/button'
import { useLearningStore } from '@/stores'

const mockWord = {
  text: 'accomplish',
  phonetic: '/əˈkʌmplɪʃ/',
  partOfSpeech: 'verb',
  definitions: [
    { meaning: 'to succeed in doing something', chinese: '完成，实现' },
    { meaning: 'to achieve or complete something successfully', chinese: '成功完成' }
  ],
  examples: [
    { sentence: 'She accomplished her goal of learning English.', chinese: '她实现了学习英语的目标。' },
    { sentence: 'The team accomplished the project ahead of schedule.', chinese: '团队提前完成了项目。' }
  ]
}

export default function Home() {
  const { currentWord, actions } = useLearningStore()
  const [showPractice, setShowPractice] = useState(false)
  const [practiceType, setPracticeType] = useState<string>('')

  const handlePractice = (type: string) => {
    setPracticeType(type)
    setShowPractice(true)
  }

  const handlePronounce = () => {
    // TODO: 实现播放音频
    console.log('播放发音:', mockWord.text)
  }

  const handleScore = (score: number) => {
    console.log('发音评分:', score)
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI单词学习</h1>
          <p className="text-gray-600">智能英语学习平台，听说读写全方位训练</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <WordCard
              word={mockWord}
              onPronounce={handlePronounce}
              onPractice={handlePractice}
              className="mb-6"
            />

            {showPractice && practiceType === 'speaking' && (
              <PronunciationScorer
                word={mockWord.text}
                onScore={handleScore}
                className="mb-6"
              />
            )}

            {showPractice && practiceType !== 'speaking' && (
              <div className="p-6 bg-white rounded-lg border mb-6">
                <h3 className="text-lg font-semibold mb-4">
                  {practiceType === 'listening' && '听力练习'}
                  {practiceType === 'reading' && '阅读练习'}
                  {practiceType === 'writing' && '写作练习'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {practiceType === 'listening' && '听音选词、听写练习等功能正在开发中...'}
                  {practiceType === 'reading' && '语境阅读、词义辨析等功能正在开发中...'}
                  {practiceType === 'writing' && '造句练习、语法纠错等功能正在开发中...'}
                </p>
                <Button onClick={() => setShowPractice(false)}>
                  返回
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-white rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">今日学习</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>学习进度</span>
                    <span>5/20</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>复习任务</span>
                    <span>12</span>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    开始复习
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">AI导师</h3>
              <p className="text-sm text-gray-600 mb-4">
                智能对话导师，提供个性化学习建议
              </p>
              <Button variant="secondary" size="sm" className="w-full">
                开始对话
              </Button>
            </div>

            <div className="p-6 bg-white rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">学习统计</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">掌握词汇</span>
                  <span className="font-medium">156</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">学习天数</span>
                  <span className="font-medium">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">平均评分</span>
                  <span className="font-medium">85</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
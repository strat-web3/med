'use client'

import { useState, useRef } from 'react'
import { Text, VStack, Box, Input, HStack } from '@chakra-ui/react'
import { Button } from '@/components/ui/button'
import ReactMarkdown from 'react-markdown'
import Spinner from '@/components/Spinner'
import { brandColors } from '@/theme'
import { useTranslation } from '@/hooks/useTranslation'

export default function Home() {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const t = useTranslation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, sessionId }),
      })

      const data = await response.json()

      if (data.sessionId) {
        setSessionId(data.sessionId)
      }

      setMessages(prev => [...prev, { role: 'assistant', content: data.output || data.response }])
    } catch (error) {
      console.error('Error:', error)
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, something went wrong.' }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Box minH="100vh" pb={32}>
      <Box px={4} py={4}>
        {messages.length === 0 ? (
          <Text
            mt={8}
            maxW="800px"
            mx="auto"
            cursor="pointer"
            onClick={() => inputRef.current?.focus()}
          >
            {t.home.welcomeMessage}
          </Text>
        ) : (
          <VStack gap={6} align="stretch" maxW="800px" mx="auto">
            {messages.map((msg, idx) => (
              <Box key={idx} maxW="100%">
                {msg.role === 'assistant' ? (
                  <Box
                    css={{
                      '& h1': {
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        marginBottom: '1rem',
                        marginTop: '1.5rem',
                      },
                      '& h2': {
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        marginBottom: '0.75rem',
                        marginTop: '1.25rem',
                      },
                      '& h3': {
                        fontSize: '1.125rem',
                        fontWeight: 'bold',
                        marginBottom: '0.5rem',
                        marginTop: '1rem',
                      },
                      '& p': { marginBottom: '0.75rem' },
                      '& ul, & ol': { marginLeft: '1rem', marginBottom: '0.75rem' },
                      '& li': { marginBottom: '0.25rem' },
                      '& strong': { fontWeight: 'bold' },
                      '& em': { fontStyle: 'italic' },
                      '& blockquote': {
                        borderLeft: '4px solid #718096',
                        paddingLeft: '1rem',
                        paddingTop: '0.5rem',
                        paddingBottom: '0.5rem',
                        marginTop: '0.75rem',
                        marginBottom: '0.75rem',
                        fontStyle: 'italic',
                      },
                      '& code': {
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        padding: '0.125rem 0.25rem',
                        borderRadius: '0.25rem',
                        fontSize: '0.875rem',
                      },
                    }}
                  >
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </Box>
                ) : (
                  <Text color={brandColors.accent}>{msg.content}</Text>
                )}
              </Box>
            ))}
            {isLoading && (
              <Box alignSelf="flex-start">
                <Spinner size="200" />
              </Box>
            )}
          </VStack>
        )}
      </Box>

      <Box
        position="fixed"
        bottom={0}
        left={0}
        right={0}
        py={4}
        bg="rgba(0, 0, 0, 0.8)"
        backdropFilter="blur(10px)"
        borderTop="1px solid"
        borderColor="whiteAlpha.200"
      >
        <form onSubmit={handleSubmit}>
          <HStack maxW="800px" mx="auto" px={4}>
            <Input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={t.home.inputPlaceholder}
              disabled={isLoading}
              size="lg"
              bg="whiteAlpha.100"
              borderColor="whiteAlpha.300"
              _hover={{ borderColor: 'whiteAlpha.400' }}
              _focus={{
                borderColor: 'blue.400',
                boxShadow: '0 0 0 1px var(--chakra-colors-blue-400)',
              }}
              pl={4}
            />
            <Button type="submit" colorPalette="blue" disabled={isLoading} size="lg">
              {t.common.send}
            </Button>
          </HStack>
        </form>
      </Box>
    </Box>
  )
}

import { Box, Button, Flex, Input, VStack } from '@chakra-ui/react';
import axios from 'axios';
import Head from 'next/head';
import React, { useState } from 'react';
import Navbar from '../common/Navbar';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = async () => {
    if (inputValue.trim() !== '') {
      const userMessage = { text: inputValue, sender: 'user' };
      setMessages((prevMessages) => [...prevMessages, userMessage]);
      const currentInputValue = inputValue;
      setInputValue('');

      try {
        const response = await axios.post('/api/chat', { message: currentInputValue });
        const botMessage = { text: response.data.response, sender: 'bot' };
        setMessages((prevMessages) => [...prevMessages, botMessage]);
      } catch (error) {
        console.error('Error sending message:', error);
        const errorMessage = { text: 'Sorry, something went wrong.', sender: 'bot' };
        setMessages((prevMessages) => [...prevMessages, errorMessage]);
      }
    }
  };

  return (
    <Box>
      <Head>
        <title>MRCP Chat</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navbar />
      <Flex h="calc(100vh - 80px)" p={4} justifyContent="center">
        <VStack spacing={4} w="100%" maxW="800px" align="stretch">
          <Box flex={1} p={4} borderWidth="1px" borderRadius="lg" overflowY="scroll">
            {/* Message display area */}
            {messages.map((message, index) => (
              <Flex key={index} justify={message.sender === 'user' ? 'flex-end' : 'flex-start'}>
                <Box
                  bg={message.sender === 'user' ? 'blue.500' : 'gray.200'}
                  color={message.sender === 'user' ? 'white' : 'black'}
                  p={2}
                  borderRadius="lg"
                  maxW="70%"
                >
                  {message.text}
                </Box>
              </Flex>
            ))}
          </Box>
          <Flex>
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your MRCP question..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <Button onClick={handleSendMessage} ml={2}>
              Send
            </Button>
          </Flex>
        </VStack>
      </Flex>
    </Box>
  );
};

export default Chat;
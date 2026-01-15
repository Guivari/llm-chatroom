'use client';
import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [messages, setMessages] = useState<Array<{type: string, content: string}>>([]);
  const [input, setInput]       = useState<string>("");
  const [loading, setLoading]   = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null)
  
  useEffect(()=>{
    chatEndRef.current?.scrollIntoView({behavior: 'smooth'})
  })

  async function handleSubmit(e) {
    e.preventDefault();
    
    const userMessage = input;
    
    if (!input.trim()) return;
    
    setInput("");
    
    // Add to messages
    setMessages(prev => [...prev, { type: 'user', content: userMessage }]);
    setLoading(true);
    
    try {
      // fetch api
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          chatUUID: '1eaa7809-ab33-4cf4-9227-7073dc018646'
        })
      });
      if (!res.ok) {
        throw new Error(`Backend responded with status: ${res.status}`);
      }

      // handle response
      const data = await res.json();
      const responseContent = data.message_content || 'No response';
      setMessages(prev => [...prev, {   // adding llm response to messages
        type: 'llm', 
        content: responseContent
      }]);
    } 
    catch (error) {
      console.error('API Error:', error);
      setMessages(prev => [...prev, { 
        type: 'error', 
        content: 'Failed to send message. Please try again.'
      }]);
    }
    setLoading(false);

  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-6xl flex-col items-center pt-8 bg-white dark:bg-black sm:items-start">

        <h1 className="max-w-m text-2xl font-semibold leading-10 tracking-tight text-black dark:text-neutral-50">
          Algobash LLM Chatroom
        </h1>
        
        <div className="w-full">
          <div className="grid grid-cols-4 grid-rows-3 gap-4 py-10 h-150">
            
            <div className="p-5 rounded-xl bg-neutral-900 col-span-1 row-span-3 text-neutral-500">
              History
            </div>

            {/* chat window */}
            <div className="p-5 rounded-xl bg-neutral-900 col-span-3 row-span-2 overflow-y-auto">
              { 
                messages.length < 1 ? (
                  <div className="inline-block w-full h-full align-middle text-neutral-500 text-center">
                    <div>
                      Start chat!

                    </div>
                  </div>
                ) : (
                messages.map((msg, idx) => 
                  <div 
                    key={idx} 
                    className={
                      `p-5 
                      ${msg.type === 'user' ? 'text-right' : msg.type === 'llm' ? 'text-left': 'text-center'}`}>
                    <div className={
                      `inline-block max-w-[90%] p-3 rounded-2xl text-left
                      ${msg.type === 'user' ? 'bg-neutral-500 text-white' : msg.type === 'llm' ? 'bg-neutral-800 text-black': 'bg-blue-900 text-white'}}`}>
                      {msg.content}
                    </div>
                  </div>
                )
              )
              }

              {/* scroll here after new message */}
              <div ref={chatEndRef} /> 
            </div>

            <div className="p-5 rounded-xl bg-neutral-900 col-span-3 col-start-2 row-start-3">
              <form 
                className='block w-full h-full'
                onSubmit={handleSubmit}>
                <input
                  type='text'
                  className="w-full h-full focus:outline-none wrap-normal resize-none" 
                  placeholder="Ask anything!" 
                  value={input} 
                  onChange={(e) => setInput(e.target.value)}
                />
              </form>
            </div>
            
          </div>
        </div>
      </main>
    </div>
  );
}
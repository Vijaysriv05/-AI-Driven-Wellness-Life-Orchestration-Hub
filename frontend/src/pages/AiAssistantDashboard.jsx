import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Bot, User, Sparkles, Mic, Paperclip, X, FileText, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import 'regenerator-runtime/runtime';
import { cn } from '../utils/cn';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

export default function AiAssistantDashboard() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am SmartLife AI, your personal life orchestrator. What should we optimize today? I support multilingual voice and file analysis.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [userContext, setUserContext] = useState(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const user = JSON.parse(localStorage.getItem('user'));
  const userEmail = user?.email;

  useEffect(() => {
    const fetchPredictiveContext = async () => {
      try {
        const res = await fetch(`http://localhost:8081/api/orchestration/predict?email=${encodeURIComponent(userEmail)}`);
        const data = await res.json();
        setUserContext(data);
      } catch (err) {
        console.error("Failed to fetch context", err);
      }
    };
    if (userEmail) fetchPredictiveContext();
  }, [userEmail]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) setInput(transcript);
  }, [transcript]);

  const handleVoiceToggle = () => {
    if (listening) {
      SpeechRecognition.stopListening();
    } else {
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true });
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if ((!input.trim() && !selectedFile) || isLoading) return;

    const userMsg = input.trim();
    const currentFile = selectedFile;
    
    setInput('');
    setSelectedFile(null);
    
    let displayMsg = userMsg;
    if (currentFile) displayMsg = `📎 [Attached: ${currentFile.name}]\n${userMsg}`;
    
    setMessages(prev => [...prev, { role: 'user', content: displayMsg }]);
    setIsLoading(true);

    try {
      // If we have a file, use the upload endpoint first (simulated)
      if (currentFile) {
         const formData = new FormData();
         formData.append('file', currentFile);
         await fetch('http://localhost:8081/api/ai/upload-file', {
           method: 'POST',
           body: formData
         });
      }

      const response = await fetch('http://localhost:8081/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: userMsg || "Analyze the uploaded file context.",
          email: userEmail,
          context: userContext // Pass the predictive context to the AI
        })
      });

      if (!response.ok) throw new Error('API_FAIL');

      // ... (rest of the handleSend logic)
      const data = await response.json();
      const choice = data.choices?.[0]?.message;
      const assistantReply = choice?.content || "Neural core processing complete.";
      const mediaUrl = choice?.mediaUrl;
      const mediaType = choice?.mediaType;

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: assistantReply,
        mediaUrl,
        mediaType 
      }]);
    } catch (error) {
       setMessages(prev => [...prev, { 
         role: 'assistant', 
         content: "⚠️ Neural Core Sync Interrupted. I detected " + (userContext?.burnoutRisk || "high") + " burnout markers in your profile. Please prioritize recovery." 
       }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-5xl mx-auto border border-border/50 bg-card rounded-3xl shadow-2xl overflow-hidden mt-6 animate-in zoom-in-95 duration-500">
      
      {/* Header (Stay same) */}
      <div className="bg-secondary/40 p-5 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg ring-4 ring-blue-500/10">
            <Sparkles size={24} />
          </div>
          <div>
            <h2 className="font-black text-xl text-foreground tracking-tight italic uppercase">SmartLife Neural Assistant</h2>
            <div className="flex items-center space-x-2 mt-0.5">
              <span className={cn(
                "w-2 h-2 rounded-full animate-pulse",
                userContext?.burnoutRisk === 'CRITICAL' ? "bg-red-500" : "bg-emerald-500"
              )}></span>
              <p className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">
                Status: {userContext?.stressPrediction || 'Analyzing'} | Risk: {userContext?.burnoutRisk || 'Optimal'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-background/30 backdrop-blur-3xl">
        <AnimatePresence mode="popLayout">
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn("flex space-x-4", msg.role === 'user' ? "flex-row-reverse space-x-reverse" : "")}
            >
              <div className={cn(
                "w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1 shadow-md",
                msg.role === 'user' ? "bg-blue-600 text-white" : "bg-card text-blue-500 border border-border/50"
              )}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              
              <div className={cn(
                "max-w-[75%] rounded-3xl px-6 py-4 text-[15px] leading-relaxed relative group shadow-xl border-t border-white/10 overflow-hidden",
                msg.role === 'user' 
                  ? "bg-blue-600 text-white rounded-tr-none font-bold ring-1 ring-white/20" 
                  : "bg-card text-foreground rounded-tl-none border border-border/50 font-medium"
              )}>
                 {msg.content}
                 
                 {msg.mediaUrl && (
                   <div className="mt-4 rounded-2xl overflow-hidden border border-border/50 shadow-inner">
                     {msg.mediaType === 'IMAGE' ? (
                       <img src={msg.mediaUrl} alt="Neural Analytics" className="w-full h-auto object-cover max-h-64 hover:scale-105 transition-transform duration-500" />
                     ) : msg.mediaType === 'VIDEO' ? (
                       <video src={msg.mediaUrl} controls className="w-full h-auto" />
                     ) : null}
                   </div>
                 )}

                 <span className={cn(
                   "absolute bottom-1 right-3 text-[9px] opacity-0 group-hover:opacity-40 transition-opacity uppercase font-black tracking-widest",
                   msg.role === 'user' ? 'text-white' : 'text-foreground'
                 )}>
                   {msg.role === 'user' ? 'delivered' : 'generated'}
                 </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <div className="flex space-x-4">
            <div className="w-10 h-10 rounded-2xl bg-card text-blue-500 border border-border/50 flex items-center justify-center flex-shrink-0 mt-1">
              <Bot size={20} />
            </div>
            <div className="bg-card text-muted-foreground rounded-3xl rounded-tl-none px-6 py-4 border border-border/50 shadow-lg flex space-x-2 items-center">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '200ms' }}></div>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '400ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Section */}
      <div className="p-6 bg-card border-t border-border/50 space-y-4">
        {selectedFile && (
           <div className="flex items-center justify-between bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-2xl animate-in slide-in-from-bottom-2">
              <div className="flex items-center space-x-2">
                <FileText size={16} className="text-blue-500" />
                <span className="text-sm font-bold text-blue-700 truncate max-w-xs">{selectedFile.name}</span>
              </div>
              <button onClick={() => setSelectedFile(null)} className="text-blue-500 hover:text-red-500 transition-colors"><X size={18} /></button>
           </div>
        )}

        <form onSubmit={handleSend} className="relative flex items-center gap-3">
          <input 
             type="file" 
             ref={fileInputRef} 
             onChange={handleFileSelect} 
             className="hidden" 
             accept=".pdf,.doc,.docx,.txt,image/*" 
          />
          
          <button 
             type="button" 
             onClick={() => fileInputRef.current?.click()}
             className="p-3.5 bg-secondary/80 text-muted-foreground hover:text-blue-500 hover:bg-white transition-all rounded-2xl border border-border shadow-sm active:scale-90"
          >
             <Paperclip size={20} />
          </button>

          <div className="relative flex-1">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading || isRecording}
              placeholder={isRecording ? "Listening to your request..." : "Ask SmartLife Neural Core..."}
              className={cn(
                  "w-full bg-secondary/70 border border-border/80 rounded-2xl pl-6 pr-14 py-4 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-background focus:border-blue-500/50 transition-all text-sm font-bold disabled:opacity-50 shadow-inner",
                  isRecording && "animate-pulse border-red-500/50 text-red-500"
              )}
            />
            <button 
              type="button" 
              onClick={handleVoiceToggle}
              className={cn(
                  "absolute right-2 top-1/2 -translate-y-1/2 p-2.5 transition-all text-muted-foreground hover:scale-110",
                  isRecording ? "text-red-500 animate-pulse scale-125" : "hover:text-primary"
              )}
            >
              <Mic size={20} />
            </button>
          </div>

          <button 
            type="submit" 
            disabled={(!input.trim() && !selectedFile) || isLoading}
            className="p-4 bg-blue-600 text-white rounded-2xl hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center flex-shrink-0"
          >
            <Send size={22} />
          </button>
        </form>
      </div>
    </div>
  );
}

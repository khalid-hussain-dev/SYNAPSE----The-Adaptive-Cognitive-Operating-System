import { Send, Sparkles, Mic, MicOff } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { modeActions } from '../data/synapseData.js';

export function CommandBar({ activeMode, onCommand }) {
  const [value, setValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setValue(transcript);
        onCommand(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [onCommand]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const submit = (command) => {
    const nextCommand = command || value.trim();
    if (!nextCommand) return;
    onCommand(nextCommand);
    setValue('');
  };

  return (
    <footer className="command-bar">
      <div className="command-input">
        <Sparkles size={19} />
        <input
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') submit();
          }}
          placeholder={`Ask Synapse to adapt the ${activeMode} workspace`}
        />
        {recognitionRef.current && (
          <button 
            type="button" 
            onClick={toggleListening} 
            aria-label="Toggle voice command"
            className={isListening ? 'listening-active' : ''}
            style={{ color: isListening ? '#ff5c8d' : 'inherit' }}
          >
            {isListening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>
        )}
        <button type="button" onClick={() => submit()} aria-label="Send command">
          <Send size={18} />
        </button>
      </div>

      <div className="quick-actions" aria-label="Quick adaptive actions">
        {modeActions.map((action) => {
          const Icon = action.icon;
          return (
            <button type="button" key={action.command} onClick={() => submit(action.command)}>
              <Icon size={16} />
              <span>{action.label}</span>
            </button>
          );
        })}
      </div>
    </footer>
  );
}

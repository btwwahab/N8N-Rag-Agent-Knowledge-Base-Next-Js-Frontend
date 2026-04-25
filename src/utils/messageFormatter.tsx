import React from 'react';

export interface FormattedTextProps {
  content: string;
  isDark: boolean;
}

export const FormattedText: React.FC<FormattedTextProps> = ({ content, isDark }) => {
  // Function to convert plain text to formatted JSX
  const formatText = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      if (!line) {
        elements.push(<br key={`br-${i}`} />);
        continue;
      }
      
      // Handle bullet points
      if (line.startsWith('* ') || line.startsWith('• ')) {
        const bulletContent = line.substring(2);
        elements.push(
          <div key={`bullet-${i}`} className="flex items-start gap-2 my-1">
            <span className={`w-1.5 h-1.5 rounded-full mt-2 ${
              isDark ? 'bg-emerald-400' : 'bg-emerald-600'
            }`}></span>
            <span className="flex-1">{formatInlineText(bulletContent)}</span>
          </div>
        );
      }
      // Handle numbered lists
      else if (/^\d+\.\s/.test(line)) {
        const match = line.match(/^(\d+)\.\s(.+)$/);
        if (match) {
          const [, number, content] = match;
          elements.push(
            <div key={`numbered-${i}`} className="flex items-start gap-2 my-1">
              <span className={`font-semibold ${
                isDark ? 'text-blue-400' : 'text-blue-600'
              }`}>{number}.</span>
              <span className="flex-1">{formatInlineText(content)}</span>
            </div>
          );
        }
      }
      // Handle headers (lines that end with :)
      else if (line.endsWith(':') && !line.includes('http')) {
        elements.push(
          <h4 key={`header-${i}`} className={`font-bold text-lg mt-4 mb-2 ${
            isDark ? 'text-blue-300' : 'text-blue-700'
          }`}>
            {formatInlineText(line.slice(0, -1))}
          </h4>
        );
      }
      // Handle regular paragraphs
      else {
        elements.push(
          <p key={`para-${i}`} className="my-2 leading-relaxed">
            {formatInlineText(line)}
          </p>
        );
      }
    }
    
    return elements;
  };
  
  // Function to handle inline formatting (bold, links, etc.)
  const formatInlineText = (text: string): React.ReactNode => {
    const parts = [];
    let currentIndex = 0;
    
    // Handle **bold** text
    const boldRegex = /\*\*(.*?)\*\*/g;
    let match;
    
    while ((match = boldRegex.exec(text)) !== null) {
      // Add text before the bold part
      if (match.index > currentIndex) {
        parts.push(text.substring(currentIndex, match.index));
      }
      
      // Add the bold part
      parts.push(
        <strong key={`bold-${match.index}`} className="font-bold">
          {match[1]}
        </strong>
      );
      
      currentIndex = match.index + match[0].length;
    }
    
    // Add remaining text
    if (currentIndex < text.length) {
      parts.push(text.substring(currentIndex));
    }
    
    // Enhanced URL regex to catch more patterns
    const urlRegex = /(https?:\/\/[^\s<>"]+|www\.[^\s<>"]+\.[a-z]{2,})/gi;
    
    // If no formatting was found, return the original text
    if (parts.length === 0) {
      // Check for URLs and make them clickable buttons
      const urlParts = text.split(urlRegex);
      
      return urlParts.map((part, index) => {
        if (urlRegex.test(part)) {
          // Ensure URL has protocol
          const fullUrl = part.startsWith('http') ? part : `https://${part}`;
          // Extract domain for display
          const domain = part.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
          
          return (
            <button
              key={`url-${index}`}
              onClick={() => window.open(fullUrl, '_blank', 'noopener,noreferrer')}
              className={`inline-flex items-center gap-2 px-3 py-1.5 mx-1 my-1 rounded-lg font-medium text-sm transition-all duration-200 transform hover:scale-105 hover:shadow-lg ${
                isDark 
                  ? 'bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 hover:border-blue-400/50' 
                  : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 hover:border-blue-300'
              }`}
              title={`Open ${fullUrl}`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-70">
                <path d="M18 13V19C18 19.5304 17.7893 20.0391 17.4142 20.4142C17.0391 20.7893 16.5304 21 16 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V8C3 7.46957 3.21071 6.96086 3.58579 6.58579C3.96086 6.21071 4.46957 6 5 6H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M15 3H21V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10 14L21 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="truncate max-w-[200px]">{domain}</span>
            </button>
          );
        }
        return part;
      });
    }
    // Process parts for URLs as well
    const processedParts = [];
    
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      
      if (typeof part === 'string') {
        // Check for URLs in string parts using enhanced regex
        const urlRegex = /(https?:\/\/[^\s<>"]+|www\.[^\s<>"]+\.[a-z]{2,})/gi;
        const urlParts = part.split(urlRegex);
        
        for (let j = 0; j < urlParts.length; j++) {
          const urlPart = urlParts[j];
          if (urlRegex.test(urlPart)) {
            // Ensure URL has protocol
            const fullUrl = urlPart.startsWith('http') ? urlPart : `https://${urlPart}`;
            // Extract domain for display
            const domain = urlPart.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
            
            processedParts.push(
              <button
                key={`url-${i}-${j}`}
                onClick={() => window.open(fullUrl, '_blank', 'noopener,noreferrer')}
                className={`inline-flex items-center gap-2 px-3 py-1.5 mx-1 my-1 rounded-lg font-medium text-sm transition-all duration-200 transform hover:scale-105 hover:shadow-lg ${
                  isDark 
                    ? 'bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 hover:border-blue-400/50' 
                    : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 hover:border-blue-300'
                }`}
                title={`Open ${fullUrl}`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-70">
                  <path d="M18 13V19C18 19.5304 17.7893 20.0391 17.4142 20.4142C17.0391 20.7893 16.5304 21 16 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V8C3 7.46957 3.21071 6.96086 3.58579 6.58579C3.96086 6.21071 4.46957 6 5 6H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M15 3H21V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10 14L21 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="truncate max-w-[200px]">{domain}</span>
              </button>
            );
          } else if (urlPart) {
            processedParts.push(urlPart);
          }
        }
      } else {
        processedParts.push(part);
      }
    }
    
    return processedParts;
  };
  
  return (
    <div className="formatted-content space-y-1">
      {formatText(content)}
    </div>
  );
};

// Alternative simple formatter for basic cases
export const SimpleFormatter: React.FC<FormattedTextProps> = ({ content, isDark }) => {
  const formatSimpleText = (text: string) => {
    return text.split('\n').map((line, index) => {
      const trimmedLine = line.trim();
      
      if (!trimmedLine) {
        return <br key={`br-${index}`} />;
      }
      
      // Simple bullet point handling
      if (trimmedLine.startsWith('* ') || trimmedLine.startsWith('• ')) {
        return (
          <div key={index} className="flex items-start gap-2 my-1">
            <span className={`text-sm mt-1 ${
              isDark ? 'text-emerald-400' : 'text-emerald-600'
            }`}>•</span>
            <span>{trimmedLine.substring(2)}</span>
          </div>
        );
      }
      
      return (
        <div key={index} className="my-1">
          {trimmedLine}
        </div>
      );
    });
  };
  
  return <div className="space-y-1">{formatSimpleText(content)}</div>;
};
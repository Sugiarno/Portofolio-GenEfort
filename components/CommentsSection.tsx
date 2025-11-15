import React, { useState } from 'react';
import { Comment } from '../types';

interface CommentsSectionProps {
  comments: Comment[];
  onAddComment: (author: string, text: string) => void;
}

const CommentCard: React.FC<{ comment: Comment }> = ({ comment }) => {
  const alignment = comment.isAI ? 'items-start' : 'items-end';
  const bgColor = comment.isAI ? 'bg-gray-800' : 'bg-cyan-900/50';
  const bubblePosition = comment.isAI ? 'rounded-br-none' : 'rounded-bl-none';
  const authorColor = comment.isAI ? 'text-cyan-400' : 'text-green-400';

  return (
    <div className={`flex flex-col ${alignment} mb-6`}>
      <div className={`max-w-lg p-4 rounded-xl ${bgColor} ${bubblePosition}`}>
        <div className="flex items-center mb-2">
          <p className={`font-semibold ${authorColor}`}>{comment.author}</p>
          <span className="text-xs text-gray-500 ml-3">
            {comment.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        {comment.isLoading ? (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
          </div>
        ) : (
          <p className="text-gray-300">{comment.text}</p>
        )}
      </div>
    </div>
  );
};

const CommentsSection: React.FC<CommentsSectionProps> = ({ comments, onAddComment }) => {
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (author.trim() && text.trim()) {
      setIsSubmitting(true);
      await onAddComment(author.trim(), text.trim());
      setAuthor('');
      setText('');
      setIsSubmitting(false);
    }
  };

  return (
    <section id="comments" className="py-20">
      <h2 className="text-4xl font-bold text-center mb-4 text-white">Visitor Comments</h2>
      <p className="text-center text-gray-400 mb-12">Leave a comment and get an instant AI-powered reply!</p>
      
      <div className="max-w-3xl mx-auto">
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 mb-8 h-96 overflow-y-auto">
          {comments
            .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
            .map(comment => <CommentCard key={comment.id} comment={comment} />)}
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex space-x-4">
            <input 
              type="text" 
              placeholder="Your Name" 
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required 
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
            />
          </div>
          <textarea 
            placeholder="Write your comment..." 
            value={text}
            onChange={(e) => setText(e.target.value)}
            required 
            rows={3}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
          />
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full px-8 py-3 bg-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Post Comment'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default CommentsSection;

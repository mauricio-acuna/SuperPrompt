'use client';

import { useState } from 'react';
import { Copy, Star, Download, Eye, Heart, Check } from 'lucide-react';

interface PromptCardProps {
  prompt: {
    id: string;
    title: string;
    description: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    rating: number;
    downloads: number;
    tags: string[];
    content: string;
    author: string;
    lastUpdated: string;
    category: string;
    featured?: boolean;
  };
}

export default function PromptCard({ prompt }: PromptCardProps) {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'Advanced':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow ${
        prompt.featured ? 'ring-2 ring-primary-500/20 bg-gradient-to-r from-primary-50/50 to-transparent dark:from-primary-900/20' : ''
      }`}
    >
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left: Prompt Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {prompt.title}
                </h3>
                {prompt.featured && (
                  <div className="flex items-center space-x-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    <Heart className="h-3 w-3 fill-current" />
                    <span>Featured</span>
                  </div>
                )}
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                {prompt.description}
              </p>
            </div>
            <div className="flex items-center space-x-1 text-yellow-500 ml-4">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm font-medium">{prompt.rating}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {prompt.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Meta Info */}
          <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400 mb-4">
            <div className="flex items-center space-x-1">
              <Download className="h-4 w-4" />
              <span>{prompt.downloads.toLocaleString()}</span>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(prompt.difficulty)}`}>
              {prompt.difficulty}
            </span>
            <span>By {prompt.author}</span>
            <span>Updated {prompt.lastUpdated}</span>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleCopy}
              className="btn-primary"
              disabled={copied}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Prompt
                </>
              )}
            </button>
            <button 
              onClick={() => setShowPreview(!showPreview)}
              className="btn-outline"
            >
              <Eye className="h-4 w-4 mr-2" />
              {showPreview ? 'Hide Preview' : 'Preview'}
            </button>
          </div>
        </div>

        {/* Right: Prompt Preview */}
        <div className="lg:w-96">
          <div className="bg-gray-900 rounded-lg p-4 h-64 overflow-y-auto">
            <pre className="text-green-400 text-xs font-mono whitespace-pre-wrap">
              {showPreview ? prompt.content : `${prompt.content.substring(0, 500)}...`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

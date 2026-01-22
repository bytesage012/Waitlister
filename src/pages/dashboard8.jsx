import React, { useState, useEffect, useRef, useCallback } from 'react';

// Tabler Icons (lucide-react equivalents)
import { 
  Code2, Copy, Check, X, Download, Upload, Share2, Zap, 
  Palette, Settings, FileCode, Terminal, Sparkles, Lock, 
  Unlock, Eye, EyeOff, Minus, Maximize2, Minimize2, 
  GitBranch, Clock, MessageSquare, User, Mail, Bell, 
  BellOff, Wifi, Battery, Volume2, Sun, Moon, Coffee,
  Rocket, Atom, Cpu, Database, Network, Server, Shield,
  Play, Square, Folder, FolderOpen, ChevronRight, ChevronDown,
  Type, SplitSquareVertical, TestTube, Beaker,
  Image, Video, Music, Book, BookOpen, Calendar,
  Map, Globe, Compass, Navigation, Star, Heart,
  ThumbsUp, MessageCircle, Send, Edit, Trash2,
  Archive, Inbox, Filter, Search, BarChart3,
  PieChart, LineChart, TrendingUp, TrendingDown,
  CreditCard, DollarSign, ShoppingCart, Package,
  Truck, Users, UserPlus, UserCheck, UserX,
  Camera, Video as VideoIcon, Mic, Headphones,
  Monitor, Smartphone, Tablet, Laptop, Printer,
  HardDrive, Cloud, CloudRain, CloudSnow, CloudLightning,
  Sun as SunIcon, Moon as MoonIcon, Cloud as CloudIcon,
  Umbrella, Wind, Thermometer, Droplets
} from 'lucide-react';

// Global Modal System
const Modal = ({ isOpen, onClose, children, className = '', blurIntensity = 'lg' }) => {
  const modalRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen && !isVisible) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-${blurIntensity} transition-all duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
      <div
        ref={modalRef}
        className={`
          transform transition-all duration-500 ease-out
          ${isOpen ? 'scale-100 opacity-100 rotate-0' : 'scale-90 opacity-0 rotate-1'}
          ${className}
        `}
        style={{ transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
      >
        {children}
      </div>
    </div>
  );
};

// Enhanced CodeBlock with export functionality
const CodeBlock = ({ code, language = 'javascript', showLineNumbers = true, className = '', theme = 'dark', onExport }) => {
  const [copied, setCopied] = useState(false);
  const [exportFormat, setExportFormat] = useState('js');

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    if (onExport) {
      onExport(code, exportFormat);
    }
  };

  const syntaxHighlight = (code, lang) => {
    const keywords = {
      javascript: ['function', 'const', 'let', 'var', 'return', 'if', 'else', 'for', 'while', 'async', 'await'],
      python: ['def', 'class', 'import', 'from', 'return', 'if', 'else', 'for', 'while', 'async', 'await'],
      html: ['<!DOCTYPE', '<html', '<head', '<body', '<div', '<span', '<button', '<script'],
      css: ['.', '#', '@media', '@keyframes', 'flex', 'grid', 'position']
    };

    return code.split('\n').map((line, lineIndex) => (
      <div key={lineIndex} className="flex">
        {showLineNumbers && (
          <span className="text-gray-500 select-none mr-4 w-8 text-right">{lineIndex + 1}</span>
        )}
        <span className="flex-1">
          {line.split(' ').map((word, wordIndex) => {
            const isKeyword = keywords[lang]?.some(kw => word.includes(kw));
            const isString = word.match(/['"`].*?['"`]/);
            const isComment = word.startsWith('//') || word.startsWith('#');
            const isNumber = word.match(/\b\d+\b/);
            
            let colorClass = 'text-gray-300';
            if (isKeyword) colorClass = 'text-blue-400';
            if (isString) colorClass = 'text-green-400';
            if (isComment) colorClass = 'text-gray-500';
            if (isNumber) colorClass = 'text-orange-400';
            if (word.includes('<') && word.includes('>')) colorClass = 'text-orange-400';

            return (
              <span key={wordIndex} className={colorClass}>
                {word}{' '}
              </span>
            );
          })}
        </span>
      </div>
    ));
  };

  return (
    <div className={`relative rounded-lg border ${theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200'} ${className}`}>
      <div className={`flex items-center justify-between px-4 py-3 ${theme === 'dark' ? 'bg-gray-800 border-b border-gray-700' : 'bg-gray-100 border-b border-gray-200'} rounded-t-lg`}>
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <span className={`text-sm font-mono ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {language}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <select 
            value={exportFormat}
            onChange={(e) => setExportFormat(e.target.value)}
            className={`text-sm rounded border ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 text-gray-300' 
                : 'bg-white border-gray-300 text-gray-700'
            } px-2 py-1`}
          >
            <option value="js">.js</option>
            <option value="ts">.ts</option>
            <option value="jsx">.jsx</option>
            <option value="tsx">.tsx</option>
            <option value="json">.json</option>
          </select>
          <button
            onClick={handleExport}
            className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded-md transition-all ${
              theme === 'dark' 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            <Download size={14} />
            Export
          </button>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded-md transition-all ${
              theme === 'dark' 
                ? 'text-gray-300 hover:text-white hover:bg-gray-700' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
            }`}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
      <pre className={`p-4 overflow-x-auto font-mono text-sm ${theme === 'dark' ? 'text-gray-100' : 'text-gray-800'}`}>
        {syntaxHighlight(code, language)}
      </pre>
    </div>
  );
};

// Complex Export Modal Templates

const VSCodeExportModal = ({ onClose }) => {
  const [files, setFiles] = useState([
    { name: 'src', type: 'folder', open: true, children: [
      { name: 'components', type: 'folder', open: true, children: [
        { name: 'Button.jsx', type: 'file', content: `export const Button = ({ children }) => {\n  return <button className="btn">{children}</button>;\n};` },
        { name: 'Modal.jsx', type: 'file', content: `export const Modal = ({ isOpen, children }) => {\n  return isOpen ? <div className="modal">{children}</div> : null;\n};` },
      ]},
      { name: 'utils', type: 'folder', children: [
        { name: 'helpers.js', type: 'file', content: `export const formatDate = (date) => {\n  return new Date(date).toLocaleDateString();\n};` },
      ]},
      { name: 'App.jsx', type: 'file', content: `import { Button } from './components/Button';\n\nexport default function App() {\n  return <Button>Click me</Button>;\n}` },
    ]},
    { name: 'package.json', type: 'file', content: `{\n  "name": "my-app",\n  "version": "1.0.0",\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build"\n  }\n}` },
  ]);

  const [selectedFiles, setSelectedFiles] = useState(new Set());
  const [exportType, setExportType] = useState('zip');
  const [includeDependencies, setIncludeDependencies] = useState(true);

  const FileTree = ({ data, level = 0, onSelect }) => {
    return (
      <div className="select-none">
        {data.map((item, index) => (
          <div key={index}>
            <div 
              className={`flex items-center gap-2 py-1 px-2 cursor-pointer rounded ${
                selectedFiles.has(item.name) ? 'bg-blue-500/20 text-blue-300' : 'text-gray-400 hover:text-gray-300'
              }`}
              style={{ paddingLeft: `${level * 16 + 8}px` }}
              onClick={() => {
                if (item.type === 'file') {
                  const newSelected = new Set(selectedFiles);
                  if (newSelected.has(item.name)) {
                    newSelected.delete(item.name);
                  } else {
                    newSelected.add(item.name);
                  }
                  setSelectedFiles(newSelected);
                }
              }}
            >
              {item.type === 'folder' && (
                <ChevronRight size={14} className={`transform ${item.open ? 'rotate-90' : ''}`} />
              )}
              <span className="mr-2">{item.type === 'folder' ? '📁' : '📄'}</span>
              <span className="text-sm">{item.name}</span>
              {item.type === 'file' && (
                <input 
                  type="checkbox" 
                  checked={selectedFiles.has(item.name)}
                  onChange={() => {}}
                  className="ml-auto"
                />
              )}
            </div>
            {item.type === 'folder' && item.open && item.children && (
              <FileTree data={item.children} level={level + 1} onSelect={onSelect} />
            )}
          </div>
        ))}
      </div>
    );
  };

  const handleExport = () => {
    const exportedFiles = files.flatMap(getSelectedFiles).filter(f => selectedFiles.has(f.name));
    console.log('Exporting files:', exportedFiles);
    // In a real app, this would trigger a download
    alert(`Exporting ${exportedFiles.length} files as ${exportType}`);
  };

  const getSelectedFiles = (item) => {
    if (item.type === 'file') {
      return [item];
    }
    if (item.children) {
      return item.children.flatMap(getSelectedFiles);
    }
    return [];
  };

  return (
    <Modal isOpen={true} onClose={onClose} className="w-full max-w-6xl h-[90vh]">
      <div className="flex h-full bg-[#1e1e1e] rounded-lg border border-gray-700 overflow-hidden">
        {/* Activity Bar */}
        <div className="w-12 bg-[#333333] flex flex-col items-center py-4">
          {[FileCode, Download, Settings].map((Icon, i) => (
            <div key={i} className="p-3 text-gray-400 hover:text-white cursor-pointer">
              <Icon size={20} />
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="w-80 bg-[#252526] border-r border-gray-700 flex flex-col">
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-white font-semibold">EXPORT WORKSPACE</h3>
          </div>
          
          <div className="flex-1 overflow-auto">
            <FileTree data={files} />
          </div>

          <div className="p-4 border-t border-gray-700">
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-300 mb-1 block">Export Format</label>
                <select 
                  value={exportType}
                  onChange={(e) => setExportType(e.target.value)}
                  className="w-full bg-[#3c3c3c] border border-gray-600 rounded px-3 py-2 text-white text-sm"
                >
                  <option value="zip">ZIP Archive</option>
                  <option value="tar">TAR Ball</option>
                  <option value="git">Git Repository</option>
                </select>
              </div>
              
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="deps"
                  checked={includeDependencies}
                  onChange={(e) => setIncludeDependencies(e.target.checked)}
                  className="rounded"
                />
                <label htmlFor="deps" className="text-sm text-gray-300">
                  Include node_modules
                </label>
              </div>

              <button
                onClick={handleExport}
                disabled={selectedFiles.size === 0}
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Export Selected ({selectedFiles.size} files)
              </button>
            </div>
          </div>
        </div>

        {/* Main Editor */}
        <div className="flex-1 flex flex-col">
          <div className="border-b border-gray-700 bg-[#2d2d2d]">
            <div className="flex items-center justify-between px-4 py-2">
              <div className="text-white text-sm">
                Selected: {selectedFiles.size} files
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span>Total Size: 2.4MB</span>
                <span>Compressed: 1.1MB</span>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-auto">
            <div className="grid grid-cols-2 gap-6">
              {files.flatMap(getSelectedFiles)
                .filter(f => selectedFiles.has(f.name))
                .map((file, index) => (
                  <div key={index} className="bg-[#2d2d2d] rounded-lg border border-gray-600 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2 bg-[#3c3c3c] border-b border-gray-600">
                      <div className="flex items-center gap-2 text-white text-sm">
                        <FileCode size={14} />
                        {file.name}
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="text-gray-400 hover:text-white">
                          <Copy size={14} />
                        </button>
                        <button className="text-gray-400 hover:text-white">
                          <Download size={14} />
                        </button>
                      </div>
                    </div>
                    <CodeBlock 
                      code={file.content} 
                      language={file.name.split('.').pop()}
                      className="border-0 rounded-none h-48"
                      onExport={(code, format) => {
                        console.log(`Exporting ${file.name} as ${format}`);
                      }}
                    />
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

const MultiFormatExportModal = ({ onClose }) => {
  const [code, setCode] = useState(`function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}`);

  const [exportSettings, setExportSettings] = useState({
    format: 'js',
    minify: true,
    includeComments: false,
    includeSourceMap: true,
    target: 'es2022'
  });

  const formats = [
    { id: 'js', name: 'JavaScript', icon: '🟨', extensions: ['.js', '.mjs'] },
    { id: 'ts', name: 'TypeScript', icon: '🔷', extensions: ['.ts', '.d.ts'] },
    { id: 'jsx', name: 'JSX', icon: '⚛️', extensions: ['.jsx'] },
    { id: 'tsx', name: 'TSX', icon: '⚛️🔷', extensions: ['.tsx'] },
    { id: 'json', name: 'JSON', icon: '📋', extensions: ['.json'] },
    { id: 'html', name: 'HTML', icon: '🌐', extensions: ['.html'] },
    { id: 'css', name: 'CSS', icon: '��', extensions: ['.css'] },
  ];

  const transformCode = (code, settings) => {
    let transformed = code;
    
    if (settings.format === 'ts') {
      transformed = code.replace(/function/g, 'function')
        .replace(/(\w+)\(([^)]+)\)/g, '$1($2): number');
    }
    
    if (settings.format === 'json') {
      transformed = JSON.stringify({ code: code }, null, 2);
    }
    
    if (settings.minify) {
      transformed = transformed.replace(/\/\/.*$/gm, '')
        .replace(/\s+/g, ' ')
        .replace(/\s*([{}();,])\s*/g, '$1')
        .trim();
    }
    
    if (!settings.includeComments) {
      transformed = transformed.replace(/\/\/.*$/gm, '')
        .replace(/\/\*[\s\S]*?\*\//g, '');
    }
    
    return transformed;
  };

  const handleExport = () => {
    const transformed = transformCode(code, exportSettings);
    const blob = new Blob([transformed], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${exportSettings.format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Modal isOpen={true} onClose={onClose} className="w-full max-w-5xl">
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Multi-Format Code Export</h2>
          <p className="text-gray-600 dark:text-gray-400">Export your code in multiple formats with custom settings</p>
        </div>

        <div className="grid grid-cols-3 gap-6 p-6">
          {/* Format Selection */}
          <div className="col-span-1 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Export Formats</h3>
              <div className="space-y-2">
                {formats.map((format) => (
                  <button
                    key={format.id}
                    onClick={() => setExportSettings(prev => ({ ...prev, format: format.id }))}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all ${
                      exportSettings.format === format.id
                        ? 'bg-blue-500 text-white border-blue-500 shadow-lg'
                        : 'text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-blue-500'
                    }`}
                  >
                    <span className="text-xl">{format.icon}</span>
                    <div className="text-left">
                      <div className="font-medium">{format.name}</div>
                      <div className="text-xs opacity-75">{format.extensions.join(', ')}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Export Settings */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Export Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-700 dark:text-gray-300">Minify Code</label>
                  <input
                    type="checkbox"
                    checked={exportSettings.minify}
                    onChange={(e) => setExportSettings(prev => ({ ...prev, minify: e.target.checked }))}
                    className="rounded"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-700 dark:text-gray-300">Include Comments</label>
                  <input
                    type="checkbox"
                    checked={exportSettings.includeComments}
                    onChange={(e) => setExportSettings(prev => ({ ...prev, includeComments: e.target.checked }))}
                    className="rounded"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-700 dark:text-gray-300">Source Maps</label>
                  <input
                    type="checkbox"
                    checked={exportSettings.includeSourceMap}
                    onChange={(e) => setExportSettings(prev => ({ ...prev, includeSourceMap: e.target.checked }))}
                    className="rounded"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300 mb-2 block">Target</label>
                  <select
                    value={exportSettings.target}
                    onChange={(e) => setExportSettings(prev => ({ ...prev, target: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="es5">ES5</option>
                    <option value="es6">ES6</option>
                    <option value="es2022">ES2022</option>
                    <option value="latest">Latest</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Code Preview */}
          <div className="col-span-2">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Preview</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Exporting as: <span className="font-mono">code.{exportSettings.format}</span>
              </p>
            </div>
            
            <CodeBlock 
              code={transformCode(code, exportSettings)}
              language={exportSettings.format}
              theme="light"
              className="h-96"
              onExport={handleExport}
            />

            <div className="mt-4 flex justify-between items-center">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Estimated size: {Math.round(transformCode(code, exportSettings).length / 1024 * 100) / 100} KB
              </div>
              <button
                onClick={handleExport}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold flex items-center gap-2"
              >
                <Download size={20} />
                Export as .{exportSettings.format}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

const CloudExportModal = ({ onClose }) => {
  const [code, setCode] = useState(`import React from 'react';

export const AdvancedComponent = ({ data }) => {
  const [state, setState] = useState([]);
  
  useEffect(() => {
    // Component logic here
    processData(data);
  }, [data]);

  return (
    <div className="advanced-component">
      {state.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
};`);

  const [exportDestinations, setExportDestinations] = useState([
    { id: 'github', name: 'GitHub', icon: '🐙', connected: true },
    { id: 'gitlab', name: 'GitLab', icon: '🦊', connected: false },
    { id: 'bitbucket', name: 'Bitbucket', icon: '🚀', connected: true },
    { id: 'gist', name: 'GitHub Gist', icon: '💾', connected: true },
    { id: 'npm', name: 'NPM Package', icon: '📦', connected: false },
    { id: 'vercel', name: 'Vercel', icon: '▲', connected: true },
    { id: 'netlify', name: 'Netlify', icon: '🌐', connected: false },
  ]);

  const [selectedDestination, setSelectedDestination] = useState('github');
  const [exportSettings, setExportSettings] = useState({
    makePublic: true,
    includeReadme: true,
    addLicense: true,
    createRepo: true,
    deploy: false
  });

  const handleCloudExport = () => {
    const destination = exportDestinations.find(d => d.id === selectedDestination);
    alert(`Exporting to ${destination.name}...\n\nThis would trigger a real cloud export in production.`);
  };

  return (
    <Modal isOpen={true} onClose={onClose} className="w-full max-w-4xl">
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 rounded-xl border border-blue-200 dark:border-blue-800 overflow-hidden">
        <div className="p-6 border-b border-blue-200 dark:border-blue-800 bg-white/50 dark:bg-gray-800/50">
          <div className="flex items-center gap-3">
            <Cloud size={32} className="text-blue-500" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Cloud Export</h2>
              <p className="text-gray-600 dark:text-gray-400">Deploy your code directly to cloud platforms</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6 p-6">
          {/* Destinations */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Destinations</h3>
            <div className="space-y-2">
              {exportDestinations.map((destination) => (
                <button
                  key={destination.id}
                  onClick={() => setSelectedDestination(destination.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all ${
                    selectedDestination === destination.id
                      ? 'bg-blue-500 text-white border-blue-500 shadow-lg'
                      : destination.connected
                      ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-blue-500'
                      : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!destination.connected}
                >
                  <span className="text-xl">{destination.icon}</span>
                  <span className="font-medium">{destination.name}</span>
                  {destination.connected && (
                    <div className="w-2 h-2 bg-green-500 rounded-full ml-auto"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Export Settings</h3>
            <div className="space-y-4">
              {Object.entries(exportSettings).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <label className="text-sm text-gray-700 dark:text-gray-300 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </label>
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setExportSettings(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="rounded"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Export Summary</h4>
              <div className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                <div>• Create new repository</div>
                <div>• Generate README.md</div>
                <div>• Add MIT License</div>
                <div>• Push initial commit</div>
                {exportSettings.deploy && <div>• Auto-deploy to production</div>}
              </div>
            </div>
          </div>

          {/* Code Preview */}
          <div className="col-span-2">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Code Preview</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Ready for {exportDestinations.find(d => d.id === selectedDestination)?.name}
              </p>
            </div>

            <CodeBlock 
              code={code}
              language="javascript"
              theme="light"
              className="h-64"
            />

            <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Ready to Export</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    All checks passed
                  </p>
                </div>
                <button
                  onClick={handleCloudExport}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold flex items-center gap-2"
                >
                  <Cloud size={20} />
                  Deploy to Cloud
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

const AdvancedExportDashboardModal = ({ onClose }) => {
  const [exportHistory, setExportHistory] = useState([
    { id: 1, name: 'utils.js', format: 'js', size: '2.1KB', date: '2024-01-15', status: 'completed' },
    { id: 2, name: 'components.zip', format: 'zip', size: '45.2KB', date: '2024-01-14', status: 'completed' },
    { id: 3, name: 'api.ts', format: 'ts', size: '3.8KB', date: '2024-01-14', status: 'failed' },
    { id: 4, name: 'styles.css', format: 'css', size: '1.2KB', date: '2024-01-13', status: 'completed' },
  ]);

  const [analytics, setAnalytics] = useState({
    totalExports: 147,
    successfulExports: 142,
    failedExports: 5,
    totalSize: '2.4MB',
    mostExported: 'JavaScript'
  });

  return (
    <Modal isOpen={true} onClose={onClose} className="w-full max-w-6xl h-[90vh]">
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 h-full flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Export Dashboard</h2>
              <p className="text-gray-600 dark:text-gray-400">Manage and track your code exports</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                <Settings size={20} />
              </button>
              <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                New Export
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="grid grid-cols-4 h-full">
            {/* Sidebar */}
            <div className="col-span-1 border-r border-gray-200 dark:border-gray-700 p-6">
              <nav className="space-y-2">
                {['All Exports', 'Recent', 'Favorites', 'Templates', 'Settings'].map((item) => (
                  <button
                    key={item}
                    className="w-full text-left px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    {item}
                  </button>
                ))}
              </nav>

              {/* Quick Stats */}
              <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Quick Stats</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Total Exports</span>
                    <span className="font-semibold">{analytics.totalExports}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Success Rate</span>
                    <span className="font-semibold text-green-500">
                      {Math.round((analytics.successfulExports / analytics.totalExports) * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Total Size</span>
                    <span className="font-semibold">{analytics.totalSize}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="col-span-3 p-6 overflow-auto">
              {/* Analytics Cards */}
              <div className="grid grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-xl">
                  <div className="text-2xl font-bold">{analytics.totalExports}</div>
                  <div className="text-blue-100 text-sm">Total Exports</div>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 rounded-xl">
                  <div className="text-2xl font-bold">{analytics.successfulExports}</div>
                  <div className="text-green-100 text-sm">Successful</div>
                </div>
                <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-4 rounded-xl">
                  <div className="text-2xl font-bold">{analytics.failedExports}</div>
                  <div className="text-red-100 text-sm">Failed</div>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 rounded-xl">
                  <div className="text-2xl font-bold">{analytics.mostExported}</div>
                  <div className="text-purple-100 text-sm">Most Used</div>
                </div>
              </div>

              {/* Export History */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Exports</h3>
                <div className="bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-600">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">File</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Format</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Size</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Date</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                      {exportHistory.map((item) => (
                        <tr key={item.id}>
                          <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{item.name}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{item.format}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{item.size}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{item.date}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              item.status === 'completed' 
                                ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                                : 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <button className="text-blue-600 hover:text-blue-800">
                                <Download size={16} />
                              </button>
                              <button className="text-gray-600 hover:text-gray-800">
                                <Share2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

// Mock data for export modal templates
const exportModalTemplates = [
  {
    id: 1,
    name: 'VSCode Export',
    description: 'Full workspace export with file selection',
    category: 'Development',
    icon: FileCode,
    component: VSCodeExportModal,
    complexity: 'high'
  },
  {
    id: 2,
    name: 'Multi-Format Export',
    description: 'Export code in multiple formats with transformations',
    category: 'Development',
    icon: Download,
    component: MultiFormatExportModal,
    complexity: 'medium'
  },
  {
    id: 3,
    name: 'Cloud Export',
    description: 'Deploy directly to cloud platforms and repositories',
    category: 'Cloud',
    icon: Cloud,
    component: CloudExportModal,
    complexity: 'high'
  },
  {
    id: 4,
    name: 'Export Dashboard',
    description: 'Manage and track all your exports with analytics',
    category: 'Analytics',
    icon: BarChart3,
    component: AdvancedExportDashboardModal,
    complexity: 'high'
  }
];

const categories = ['All', 'Development', 'Cloud', 'Analytics'];

// Main App Component
export default function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isGalleryView, setIsGalleryView] = useState(true);

  const filteredTemplates = activeCategory === 'All' 
    ? exportModalTemplates 
    : exportModalTemplates.filter(template => template.category === activeCategory);

  const ActiveModalComponent = activeModal?.component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Download size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                CodeExport Studio
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsGalleryView(true)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isGalleryView 
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Gallery
              </button>
              <button
                onClick={() => setIsGalleryView(false)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  !isGalleryView 
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Showcase
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isGalleryView ? (
          // Gallery View
          <>
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-4">
                Advanced Code Export
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Professional code export modals with multi-format support, cloud deployment, and advanced features
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex rounded-lg border border-gray-200 dark:border-gray-700 p-1 bg-white dark:bg-gray-800">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeCategory === category
                        ? 'bg-blue-500 text-white shadow'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Modal Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredTemplates.map((template) => {
                const Icon = template.icon;
                return (
                  <div
                    key={template.id}
                    className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
                    onClick={() => setActiveModal(template)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon size={24} className="text-white" />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        template.complexity === 'high' 
                          ? 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100'
                      }`}>
                        {template.complexity}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {template.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                      {template.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {template.category}
                      </span>
                      <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-sm">Preview</span>
                        <Zap size={16} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          // Showcase View
          <div className="flex gap-8">
            {/* Sidebar */}
            <div className="w-64 flex-shrink-0">
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sticky top-8">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        activeCategory === category
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="grid gap-6">
                {filteredTemplates.map((template) => {
                  const Icon = template.icon;
                  return (
                    <div
                      key={template.id}
                      className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <Icon size={20} className="text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                              {template.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {template.category}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveModal(template)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Preview
                        </button>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {template.description}
                      </p>
                      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {template.name.includes('VSCode') && (
                            <div className="font-mono">
                              <div className="text-green-600">📁 Select files to export</div>
                              <div className="text-blue-600">⚡ Multiple format support</div>
                            </div>
                          )}
                          {template.name.includes('Multi-Format') && (
                            <div className="font-mono">
                              <div className="text-purple-600">🔄 Transform code on export</div>
                              <div className="text-orange-600">🎯 Multiple targets</div>
                            </div>
                          )}
                          {template.name.includes('Cloud') && (
                            <div className="font-mono">
                              <div className="text-blue-600">☁️ Deploy to cloud platforms</div>
                              <div className="text-green-600">🚀 Automatic deployment</div>
                            </div>
                          )}
                          {template.name.includes('Dashboard') && (
                            <div className="font-mono">
                              <div className="text-indigo-600">📊 Export analytics</div>
                              <div className="text-yellow-600">📈 Performance tracking</div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Active Modal */}
      {ActiveModalComponent && (
        <ActiveModalComponent onClose={() => setActiveModal(null)} />
      )}
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { Code, Users, Play, Share2, Zap, Brain, GitBranch, Sparkles, Cpu, Terminal, Eye, EyeOff, Copy, Check } from 'lucide-react';

const App = () => {
  // Core state
  const [code, setCode] = useState(`// Welcome to Quantum Playground
function quantumSort(arr) {
  // Quantum-inspired probabilistic sorting
  return arr.sort((a, b) => {
    const superposition = Math.random() - 0.5;
    return a - b + superposition;
  });
}

// Neural network visualization
class NeuralCanvas {
  constructor(canvas) {
    this.ctx = canvas.getContext('2d');
    this.neurons = [];
    this.connections = [];
  }
  
  addNeuron(x, y, activation) {
    this.neurons.push({ x, y, activation, value: Math.random() });
  }
}`);

  const [visualNodes, setVisualNodes] = useState([
    { id: 1, type: 'input', x: 100, y: 100, data: { label: 'Input Data' } },
    { id: 2, type: 'processing', x: 300, y: 100, data: { label: 'Neural Layer' } },
    { id: 3, type: 'output', x: 500, y: 100, data: { label: 'Prediction' } },
    { id: 4, type: 'transform', x: 300, y: 250, data: { label: 'Feature Engineering' } }
  ]);

  const [connections, setConnections] = useState([
    { id: 1, source: 1, target: 2, animated: true },
    { id: 2, source: 2, target: 3, animated: true },
    { id: 3, source: 1, target: 4, animated: false }
  ]);

  const [collaborators, setCollaborators] = useState([
    { id: 1, name: 'You', color: 'bg-blue-500', online: true, cursor: { line: 5, column: 10 } },
    { id: 2, name: 'Alex', color: 'bg-green-500', online: true, cursor: { line: 12, column: 3 } },
    { id: 3, name: 'Taylor', color: 'bg-purple-500', online: false, cursor: null }
  ]);

  const [executionResult, setExecutionResult] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeTab, setActiveTab] = useState('code');
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [copied, setCopied] = useState(false);

  const codeEditorRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // AI Code Generation Simulation
  const generateAISuggestion = async () => {
    setIsGeneratingAI(true);
    // Simulate AI thinking
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const suggestions = [
      "// AI Suggestion: Consider adding error handling for edge cases",
      "// Try optimizing with Web Workers for better performance",
      "// You could implement a caching mechanism here",
      "// Consider using a more efficient algorithm for large datasets"
    ];
    
    setAiSuggestion(suggestions[Math.floor(Math.random() * suggestions.length)]);
    setIsGeneratingAI(false);
  };

  // Execute Code Simulation
  const executeCode = async () => {
    setIsExecuting(true);
    setExecutionResult('');
    
    // Simulate code execution
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setExecutionResult(`✓ Code executed successfully
📊 Performance: 1.2ms
🧠 Memory usage: 45.6MB
🔍 Issues found: 0
🎯 Optimization score: 92%`);
    
    setIsExecuting(false);
  };

  // Visual Programming Interactions
  const addNode = (type) => {
    const newNode = {
      id: visualNodes.length + 1,
      type,
      x: 200 + Math.random() * 300,
      y: 150 + Math.random() * 200,
      data: { label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node` }
    };
    setVisualNodes(prev => [...prev, newNode]);
  };

  const onNodeDrag = (nodeId, x, y) => {
    setVisualNodes(prev => prev.map(node =>
      node.id === nodeId ? { ...node, x, y } : node
    ));
  };

  // Collaborative Cursor Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setCollaborators(prev => prev.map(collab => 
        collab.online ? {
          ...collab,
          cursor: {
            line: Math.floor(Math.random() * 20) + 1,
            column: Math.floor(Math.random() * 40) + 1
          }
        } : collab
      ));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Animation loop for visual programming
  useEffect(() => {
    const animate = () => {
      setConnections(prev => prev.map(conn => ({
        ...conn,
        animated: Math.random() > 0.3
      })));
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const Node = ({ node, onDrag }) => {
    const [isDragging, setIsDragging] = useState(false);

    const getNodeColor = () => {
      switch (node.type) {
        case 'input': return 'from-green-400 to-emerald-500';
        case 'output': return 'from-purple-400 to-pink-500';
        case 'processing': return 'from-blue-400 to-cyan-500';
        default: return 'from-orange-400 to-red-500';
      }
    };

    return (
      <div
        className={`absolute w-32 h-20 rounded-2xl bg-gradient-to-br ${getNodeColor()} shadow-lg border-2 border-white/20 cursor-move transform transition-transform ${
          isDragging ? 'scale-105 shadow-xl' : 'scale-100'
        }`}
        style={{ left: node.x, top: node.y }}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={(e) => {
          if (isDragging) {
            onDrag(node.id, e.clientX, e.clientY);
          }
        }}
      >
        <div className="p-3 text-white text-center">
          <div className="text-xs font-semibold mb-1">{node.data.label}</div>
          <div className="text-xs opacity-75">{node.type}</div>
        </div>
      </div>
    );
  };

  const ConnectionLine = ({ connection, nodes }) => {
    const sourceNode = nodes.find(n => n.id === connection.source);
    const targetNode = nodes.find(n => n.id === connection.target);

    if (!sourceNode || !targetNode) return null;

    return (
      <svg className="absolute inset-0 pointer-events-none">
        <line
          x1={sourceNode.x + 64}
          y1={sourceNode.y + 40}
          x2={targetNode.x + 64}
          y2={targetNode.y + 40}
          stroke={connection.animated ? "#06b6d4" : "#6b7280"}
          strokeWidth="2"
          strokeDasharray={connection.animated ? "5,5" : "none"}
        >
          {connection.animated && (
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="10"
              dur="1s"
              repeatCount="indefinite"
            />
          )}
        </line>
      </svg>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 flex items-center justify-center gap-4">
            <Zap className="w-12 h-12 md:w-16 md:h-16 text-yellow-400" />
            Quantum Playground
            <Brain className="w-12 h-12 md:w-16 md:h-16 text-cyan-400" />
          </h1>
          <p className="text-gray-400 text-lg md:text-xl">
            Real-Time Collaborative Code Editor + Visual Programming Interface
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-[600px]">
          
          {/* Left Panel - Code Editor */}
          <div className="xl:col-span-2 flex flex-col">
            <div className="bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-cyan-500/20 flex-1 flex flex-col">
              
              {/* Editor Header */}
              <div className="p-4 border-b border-gray-700/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                      {['code', 'visual'].map(tab => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                            activeTab === tab
                              ? 'bg-cyan-500 text-white shadow-lg'
                              : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                          }`}
                        >
                          {tab === 'code' ? <Code className="w-4 h-4 inline mr-2" /> : <GitBranch className="w-4 h-4 inline mr-2" />}
                          {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Users className="w-4 h-4" />
                      <span>{collaborators.filter(c => c.online).length} online</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={copyToClipboard}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setShowAIPanel(!showAIPanel)}
                      className="px-4 py-2 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-lg hover:bg-purple-500/30 transition-all duration-300 flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      AI Assist
                    </button>
                  </div>
                </div>
              </div>

              {/* Code Editor Area */}
              <div className="flex-1 flex">
                {activeTab === 'code' ? (
                  <div className="flex-1 flex flex-col">
                    <div className="flex-1 relative">
                      <textarea
                        ref={codeEditorRef}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="w-full h-full bg-gray-900/50 text-gray-100 font-mono text-sm p-6 resize-none focus:outline-none leading-6"
                        spellCheck="false"
                      />
                      
                      {/* Collaborative Cursors */}
                      {collaborators.filter(c => c.online && c.cursor).map(collab => (
                        <div
                          key={collab.id}
                          className={`absolute w-2 h-6 ${collab.color} rounded-sm transform -translate-x-1`}
                          style={{
                            top: `${(collab.cursor.line - 1) * 24 + 12}px`,
                            left: `${collab.cursor.column * 8 + 16}px`
                          }}
                        >
                          <div className="absolute -top-6 left-2 text-xs text-white bg-gray-800 px-2 py-1 rounded whitespace-nowrap">
                            {collab.name}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* AI Panel */}
                    {showAIPanel && (
                      <div className="border-t border-gray-700/50 p-4 bg-gray-800/50">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-white font-semibold flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-purple-400" />
                            AI Assistant
                          </h4>
                          <button
                            onClick={generateAISuggestion}
                            disabled={isGeneratingAI}
                            className="px-3 py-1 bg-purple-600 text-white rounded text-sm hover:bg-purple-700 transition-colors disabled:opacity-50"
                          >
                            {isGeneratingAI ? 'Thinking...' : 'Suggest'}
                          </button>
                        </div>
                        {aiSuggestion && (
                          <div className="text-cyan-300 text-sm font-mono bg-cyan-500/10 p-3 rounded border border-cyan-500/20">
                            {aiSuggestion}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Visual Programming Interface */
                  <div className="flex-1 relative bg-gray-900/30">
                    {connections.map(conn => (
                      <ConnectionLine key={conn.id} connection={conn} nodes={visualNodes} />
                    ))}
                    {visualNodes.map(node => (
                      <Node key={node.id} node={node} onDrag={onNodeDrag} />
                    ))}
                    
                    {/* Node Palette */}
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      {['input', 'processing', 'output', 'transform'].map(type => (
                        <button
                          key={type}
                          onClick={() => addNode(type)}
                          className="px-3 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors text-sm"
                        >
                          + {type}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Execution Results */}
              <div className="border-t border-gray-700/50">
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-white font-semibold flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-green-400" />
                      Execution Results
                    </h4>
                    <button
                      onClick={executeCode}
                      disabled={isExecuting}
                      className="px-4 py-2 bg-green-500/20 text-green-400 border border-green-500/30 rounded-lg hover:bg-green-500/30 transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
                    >
                      {isExecuting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-green-400 border-t-transparent rounded-full animate-spin" />
                          Running...
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          Execute
                        </>
                      )}
                    </button>
                  </div>
                  {executionResult && (
                    <div className="text-green-300 text-sm font-mono bg-green-500/10 p-3 rounded border border-green-500/20 whitespace-pre-wrap">
                      {executionResult}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Collaboration & Tools */}
          <div className="xl:col-span-1 space-y-6">
            
            {/* Live Collaboration */}
            <div className="bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/20 h-64">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-400" />
                Live Collaboration
              </h3>
              
              <div className="space-y-3">
                {collaborators.map(collab => (
                  <div key={collab.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${collab.color} ${collab.online ? 'animate-pulse' : 'opacity-50'}`} />
                      <span className={`text-sm ${collab.online ? 'text-white' : 'text-gray-500'}`}>
                        {collab.name}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">
                      {collab.online && collab.cursor && `L${collab.cursor.line}:C${collab.cursor.column}`}
                    </div>
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-4 py-2 px-4 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-500/30 transition-all duration-300 flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" />
                Invite Collaborators
              </button>
            </div>

            {/* Real-time Analytics */}
            <div className="bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 h-64">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-purple-400" />
                Performance Analytics
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>CPU Usage</span>
                    <span>42%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '42%' }} />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>Memory</span>
                    <span>156MB</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '65%' }} />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>Network</span>
                    <span>24ms</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 border border-green-500/20">
              <h3 className="text-white font-semibold mb-4">Quick Actions</h3>
              
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 bg-gray-700/50 rounded-lg hover:bg-gray-600/50 transition-colors text-gray-300 text-sm">
                  Export Project
                </button>
                <button className="p-3 bg-gray-700/50 rounded-lg hover:bg-gray-600/50 transition-colors text-gray-300 text-sm">
                  Deploy
                </button>
                <button className="p-3 bg-gray-700/50 rounded-lg hover:bg-gray-600/50 transition-colors text-gray-300 text-sm">
                  Share Snapshot
                </button>
                <button className="p-3 bg-gray-700/50 rounded-lg hover:bg-gray-600/50 transition-colors text-gray-300 text-sm">
                  Documentation
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Real-time Collaboration • Visual Programming • AI-Powered Development • Quantum-Inspired Algorithms
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;

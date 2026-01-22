import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, RotateCcw, Brain, Zap, Cpu, Layers, Sparkles, Target, Network } from 'lucide-react';

const App = () => {
  // Neural network state
  const [network, setNetwork] = useState({
    layers: [
      { id: 1, neurons: 4, activation: 'relu', type: 'input' },
      { id: 2, neurons: 8, activation: 'relu', type: 'hidden' },
      { id: 3, neurons: 6, activation: 'relu', type: 'hidden' },
      { id: 4, neurons: 3, activation: 'softmax', type: 'output' }
    ],
    connections: [],
    isTraining: false,
    epoch: 0,
    loss: 0.85,
    accuracy: 0.72
  });

  const [particles, setParticles] = useState([]);
  const [activeNeuron, setActiveNeuron] = useState(null);
  const [visualizationMode, setVisualizationMode] = useState('activations');
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Initialize connections and particles
  useEffect(() => {
    generateConnections();
    startParticleAnimation();
    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  const generateConnections = () => {
    const connections = [];
    for (let i = 0; i < network.layers.length - 1; i++) {
      const currentLayer = network.layers[i];
      const nextLayer = network.layers[i + 1];
      
      for (let j = 0; j < currentLayer.neurons; j++) {
        for (let k = 0; k < nextLayer.neurons; k++) {
          connections.push({
            id: `${i}-${j}-${k}`,
            from: { layer: i, neuron: j },
            to: { layer: i + 1, neuron: k },
            weight: Math.random() * 2 - 1,
            active: false
          });
        }
      }
    }
    setNetwork(prev => ({ ...prev, connections }));
  };

  const startParticleAnimation = () => {
    const newParticles = [];
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        life: Math.random() * 100,
        size: Math.random() * 3 + 1
      });
    }
    setParticles(newParticles);
  };

  const animateParticles = () => {
    setParticles(prev => prev.map(p => ({
      ...p,
      x: (p.x + p.vx + 100) % 100,
      y: (p.y + p.vy + 100) % 100,
      life: (p.life + 0.5) % 100
    })));
    animationRef.current = requestAnimationFrame(animateParticles);
  };

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animateParticles);
    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  const toggleTraining = () => {
    setNetwork(prev => ({ ...prev, isTraining: !prev.isTraining }));
    
    if (!network.isTraining) {
      // Simulate training progress
      const interval = setInterval(() => {
        setNetwork(prev => ({
          ...prev,
          epoch: prev.epoch + 1,
          loss: Math.max(0.1, prev.loss - Math.random() * 0.02),
          accuracy: Math.min(0.95, prev.accuracy + Math.random() * 0.01)
        }));
      }, 500);
      
      setTimeout(() => clearInterval(interval), 10000);
    }
  };

  const addLayer = () => {
    const newLayer = {
      id: network.layers.length + 1,
      neurons: 6,
      activation: 'relu',
      type: 'hidden'
    };
    
    setNetwork(prev => ({
      ...prev,
      layers: [...prev.layers.slice(0, -1), newLayer, prev.layers[prev.layers.length - 1]]
    }));
    
    setTimeout(generateConnections, 100);
  };

  const updateLayer = (layerId, updates) => {
    setNetwork(prev => ({
      ...prev,
      layers: prev.layers.map(layer => 
        layer.id === layerId ? { ...layer, ...updates } : layer
      )
    }));
  };

  const simulateActivation = () => {
    // Simulate neural activation propagation
    const newConnections = network.connections.map(conn => ({
      ...conn,
      active: Math.random() > 0.7
    }));
    
    setNetwork(prev => ({ ...prev, connections: newConnections }));
    
    setTimeout(() => {
      setNetwork(prev => ({
        ...prev,
        connections: prev.connections.map(conn => ({ ...conn, active: false }))
      }));
    }, 1000);
  };

  const Neuron = ({ layerIndex, neuronIndex, layer, isActive }) => {
    const getNeuronColor = () => {
      if (isActive) return 'from-cyan-400 to-blue-500';
      if (layer.type === 'input') return 'from-green-400 to-emerald-500';
      if (layer.type === 'output') return 'from-purple-400 to-pink-500';
      return 'from-gray-400 to-gray-600';
    };

    return (
      <div
        className={`w-8 h-8 rounded-full bg-gradient-to-br ${getNeuronColor()} shadow-lg transform transition-all duration-300 ${
          isActive ? 'scale-110 shadow-cyan-500/50' : 'scale-100'
        } cursor-pointer border-2 border-white/20`}
        onMouseEnter={() => setActiveNeuron({ layerIndex, neuronIndex })}
        onMouseLeave={() => setActiveNeuron(null)}
      />
    );
  };

  const Connection = ({ connection, fromPos, toPos }) => {
    const getConnectionColor = () => {
      if (connection.active) return 'stroke-cyan-400';
      return connection.weight > 0 ? 'stroke-green-400' : 'stroke-red-400';
    };

    const getStrokeWidth = () => {
      return Math.abs(connection.weight) * 2 + 0.5;
    };

    return (
      <line
        x1={fromPos.x}
        y1={fromPos.y}
        x2={toPos.x}
        y2={toPos.y}
        className={`${getConnectionColor()} transition-all duration-500`}
        strokeWidth={getStrokeWidth()}
        opacity={connection.active ? 1 : 0.3}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 flex items-center justify-center gap-4">
            <Brain className="w-12 h-12 md:w-16 md:h-16 text-cyan-400" />
            Neural Playground
            <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-purple-400" />
          </h1>
          <p className="text-gray-400 text-lg md:text-xl">
            Interactive Neural Network Visualization & Training Simulation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Control Panel */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Training Controls */}
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                Training Controls
              </h3>
              
              <div className="space-y-4">
                <button
                  onClick={toggleTraining}
                  className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                    network.isTraining
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30'
                      : 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30'
                  }`}
                >
                  {network.isTraining ? (
                    <>
                      <Pause className="w-5 h-5" />
                      Stop Training
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      Start Training
                    </>
                  )}
                </button>

                <button
                  onClick={simulateActivation}
                  className="w-full py-3 px-4 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-xl font-semibold transition-all duration-300 hover:bg-purple-500/30 flex items-center justify-center gap-2"
                >
                  <Zap className="w-5 h-5" />
                  Fire Neurons
                </button>

                <button
                  onClick={addLayer}
                  className="w-full py-3 px-4 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-xl font-semibold transition-all duration-300 hover:bg-blue-500/30 flex items-center justify-center gap-2"
                >
                  <Layers className="w-5 h-5" />
                  Add Layer
                </button>
              </div>
            </div>

            {/* Network Architecture */}
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Network className="w-5 h-5 text-purple-400" />
                Architecture
              </h3>
              
              <div className="space-y-3">
                {network.layers.map((layer, index) => (
                  <div key={layer.id} className="bg-gray-700/30 rounded-lg p-3 border border-gray-600/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-medium">
                        {layer.type.charAt(0).toUpperCase() + layer.type.slice(1)} Layer
                      </span>
                      <span className="text-cyan-400 text-sm">{layer.neurons} neurons</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <select
                        value={layer.activation}
                        onChange={(e) => updateLayer(layer.id, { activation: e.target.value })}
                        className="flex-1 bg-gray-600/50 border border-gray-500 rounded px-2 py-1 text-white text-xs focus:outline-none focus:border-cyan-500"
                      >
                        <option value="relu">ReLU</option>
                        <option value="sigmoid">Sigmoid</option>
                        <option value="tanh">Tanh</option>
                        <option value="softmax">Softmax</option>
                      </select>
                      
                      <input
                        type="number"
                        value={layer.neurons}
                        onChange={(e) => updateLayer(layer.id, { neurons: parseInt(e.target.value) || 1 })}
                        min="1"
                        max="20"
                        className="w-16 bg-gray-600/50 border border-gray-500 rounded px-2 py-1 text-white text-xs focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Training Metrics */}
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-green-500/20">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-green-400" />
                Training Metrics
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>Epoch</span>
                    <span>{network.epoch}</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>Loss</span>
                    <span>{network.loss.toFixed(4)}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-red-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${network.loss * 100}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>Accuracy</span>
                    <span>{(network.accuracy * 100).toFixed(2)}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${network.accuracy * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Neural Network Visualization */}
          <div className="lg:col-span-3">
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20 h-[600px] relative overflow-hidden">
              
              {/* Background Particles */}
              <div className="absolute inset-0">
                {particles.map(particle => (
                  <div
                    key={particle.id}
                    className="absolute rounded-full bg-cyan-400/20"
                    style={{
                      left: `${particle.x}%`,
                      top: `${particle.y}%`,
                      width: `${particle.size}px`,
                      height: `${particle.size}px`,
                      opacity: Math.sin(particle.life * 0.1) * 0.5 + 0.5
                    }}
                  />
                ))}
              </div>

              {/* Neural Network SVG */}
              <svg
                width="100%"
                height="100%"
                className="absolute inset-0"
              >
                {/* Render connections */}
                {network.connections.map(connection => {
                  const fromLayer = network.layers[connection.from.layer];
                  const toLayer = network.layers[connection.to.layer];
                  
                  const fromPos = {
                    x: (connection.from.layer + 1) * (100 / (network.layers.length + 1)) + '%',
                    y: ((connection.from.neuron + 0.5) / fromLayer.neurons) * 100 + '%'
                  };
                  
                  const toPos = {
                    x: (connection.to.layer + 1) * (100 / (network.layers.length + 1)) + '%',
                    y: ((connection.to.neuron + 0.5) / toLayer.neurons) * 100 + '%'
                  };

                  return (
                    <Connection
                      key={connection.id}
                      connection={connection}
                      fromPos={fromPos}
                      toPos={toPos}
                    />
                  );
                })}
              </svg>

              {/* Render neurons */}
              <div className="absolute inset-0">
                {network.layers.map((layer, layerIndex) => (
                  <div
                    key={layer.id}
                    className="absolute top-0 bottom-0 flex flex-col justify-around items-center"
                    style={{
                      left: `${(layerIndex + 1) * (100 / (network.layers.length + 1))}%`,
                      width: `${100 / (network.layers.length + 1)}%`
                    }}
                  >
                    {Array.from({ length: layer.neurons }).map((_, neuronIndex) => (
                      <Neuron
                        key={neuronIndex}
                        layerIndex={layerIndex}
                        neuronIndex={neuronIndex}
                        layer={layer}
                        isActive={activeNeuron?.layerIndex === layerIndex && activeNeuron?.neuronIndex === neuronIndex}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Active Neuron Info */}
              {activeNeuron && (
                <div className="absolute top-4 left-4 bg-gray-900/90 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30">
                  <div className="text-cyan-400 text-sm font-semibold">
                    Layer {activeNeuron.layerIndex + 1}, Neuron {activeNeuron.neuronIndex + 1}
                  </div>
                  <div className="text-gray-400 text-xs">
                    {network.layers[activeNeuron.layerIndex].type} • {network.layers[activeNeuron.layerIndex].activation}
                  </div>
                </div>
              )}

              {/* Visualization Mode Selector */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {['activations', 'weights', 'gradients'].map(mode => (
                  <button
                    key={mode}
                    onClick={() => setVisualizationMode(mode)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      visualizationMode === mode
                        ? 'bg-cyan-500 text-white shadow-lg'
                        : 'bg-gray-700/50 text-gray-400 hover:bg-gray-600/50'
                    }`}
                  >
                    {mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Built with React & SVG • Real-time Neural Network Simulation • Interactive Machine Learning Visualization
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;


import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Save, Undo, Redo, ZoomIn, ZoomOut, 
  Grid, Layers, Type, Image as ImageIcon,
  Move, Crop, Filter, Palette, TextCursor,
  Trash2, Copy, RotateCw, Download,
  Eye,
  Lock,
  ChevronLeft, ChevronRight, Settings
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const ManualDesign = () => {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [activeTool, setActiveTool] = useState('select');
  const [zoom, setZoom] = useState(100);
  const [pages, setPages] = useState([
    { id: 1, title: 'Cover', elements: [] },
    { id: 2, title: 'Page 1', elements: [] },
    { id: 3, title: 'Page 2', elements: [] },
    { id: 4, title: 'Page 3', elements: [] },
  ]);
  const [activePage, setActivePage] = useState(2);
  const [showGrid, setShowGrid] = useState(true);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const tools = [
    { id: 'select', name: 'Select', icon: <Move /> },
    { id: 'text', name: 'Text', icon: <TextCursor /> },
    { id: 'image', name: 'Image', icon: <ImageIcon /> },
    { id: 'crop', name: 'Crop', icon: <Crop /> },
    { id: 'filter', name: 'Filter', icon: <Filter /> },
    { id: 'shape', name: 'Shape', icon: <Layers /> },
  ];

  const elements = [
    { type: 'text', content: 'Add text here', style: 'text-lg' },
    { type: 'image', src: '', style: 'rounded-lg' },
    { type: 'shape', shape: 'rectangle', style: 'bg-primary-500' },
  ];

  const handleAddElement = (type) => {
    const newElement = {
      id: Date.now(),
      type,
      x: 100,
      y: 100,
      width: type === 'text' ? 200 : 150,
      height: type === 'text' ? 50 : 100,
      rotation: 0,
      ...elements.find(e => e.type === type)
    };

    const updatedPages = pages.map(page => 
      page.id === activePage 
        ? { ...page, elements: [...page.elements, newElement] }
        : page
    );
    
    setPages(updatedPages);
    saveToHistory(updatedPages);
    toast.success(`${type} element added`);
  };

  const saveToHistory = (newPages) => {
    const newHistory = [...history.slice(0, historyIndex + 1), newPages];
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setPages(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setPages(history[historyIndex + 1]);
    }
  };

  const handleSave = () => {
    toast.success('Design saved successfully!');
  };

  const handleExport = () => {
    toast.success('Export started. You will be notified when ready.');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  return (
    <div className="pt-20 h-screen flex flex-col bg-gray-50">
      {/* Top Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/create-album')}
              className="flex items-center space-x-2 text-gray-600 hover:text-primary-600"
            >
              <ChevronLeft />
              <span>Back to Builder</span>
            </button>
            
            <div className="h-6 w-px bg-gray-300" />
            
            <div className="flex items-center space-x-2">
              <button
                onClick={undo}
                disabled={historyIndex <= 0}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                <Undo className="w-5 h-5" />
              </button>
              <button
                onClick={redo}
                disabled={historyIndex >= history.length - 1}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                <Redo className="w-5 h-5" />
              </button>
            </div>
            
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              <Save className="w-5 h-5" />
              <span>Save</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setZoom(Math.max(50, zoom - 10))}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <ZoomOut className="w-5 h-5" />
              </button>
              <span className="px-3 py-1 bg-gray-100 rounded-lg">{zoom}%</span>
              <button
                onClick={() => setZoom(Math.min(200, zoom + 10))}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
            </div>
            
            <button
              onClick={() => setShowGrid(!showGrid)}
              className={`p-2 rounded-lg ${showGrid ? 'bg-primary-100 text-primary-600' : 'hover:bg-gray-100'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Editor */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Tools */}
        <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-4">
          {tools.map(tool => (
            <motion.button
              key={tool.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTool(tool.id)}
              className={`p-3 rounded-xl ${activeTool === tool.id ? 'bg-primary-100 text-primary-600' : 'hover:bg-gray-100'}`}
              title={tool.name}
            >
              {tool.icon}
            </motion.button>
          ))}
          
          <div className="h-px w-8 bg-gray-200 my-2" />
          
          <button className="p-3 rounded-xl hover:bg-gray-100" title="Settings">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* Elements Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
          <h3 className="font-semibold text-gray-900 mb-4">Elements</h3>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Add Element</label>
              <div className="grid grid-cols-2 gap-2">
                {elements.map(element => (
                  <motion.button
                    key={element.type}
                    whileHover={{ y: -2 }}
                    onClick={() => handleAddElement(element.type)}
                    className="p-3 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50"
                  >
                    <div className="text-center">
                      {element.type === 'text' && <Type className="w-5 h-5 mx-auto mb-1" />}
                      {element.type === 'image' && <ImageIcon className="w-5 h-5 mx-auto mb-1" />}
                      {element.type === 'shape' && <Layers className="w-5 h-5 mx-auto mb-1" />}
                      <span className="text-xs capitalize">{element.type}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Properties</label>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600">Font Size</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option>Small</option>
                    <option>Medium</option>
                    <option>Large</option>
                  </select>
                </div>
                
                <div>
                  <label className="text-xs text-gray-600">Color</label>
                  <div className="flex space-x-2">
                    {['#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#3B82F6'].map(color => (
                      <button
                        key={color}
                        className="w-8 h-8 rounded-full border-2 border-white shadow"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Canvas */}
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-4xl mx-auto">
            {/* Pages Navigation */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setActivePage(Math.max(1, activePage - 1))}
                disabled={activePage === 1}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex space-x-2">
                {pages.map(page => (
                  <button
                    key={page.id}
                    onClick={() => setActivePage(page.id)}
                    className={`px-4 py-2 rounded-lg ${activePage === page.id ? 'bg-primary-600 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                  >
                    {page.title}
                  </button>
                ))}
                <button className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              
              <button
                onClick={() => setActivePage(Math.min(pages.length, activePage + 1))}
                disabled={activePage === pages.length}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Canvas */}
            <div className="relative">
              {/* Grid Background */}
              {showGrid && (
                <div className="absolute inset-0 pointer-events-none" 
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, #e5e7eb 1px, transparent 1px),
                      linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px'
                  }}
                />
              )}
              
              {/* Album Page */}
              <motion.div 
                animate={{ scale: zoom / 100 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="relative w-full h-[600px] bg-white shadow-2xl rounded-2xl overflow-hidden mx-auto border-2 border-gray-200"
              >
                {/* Page Content */}
                <div className="absolute inset-8">
                  {activePage === 1 ? (
                    // Cover Page
                    <div className="h-full bg-gradient-album-cover rounded-xl flex items-center justify-center">
                      <div className="text-center text-white">
                        <h1 className="text-5xl font-bold mb-4">Wedding Album</h1>
                        <p className="text-xl opacity-90">John & Sarah</p>
                        <p className="mt-8 text-sm opacity-75">Spring 2024</p>
                      </div>
                    </div>
                  ) : (
                    // Content Page
                    <div className="h-full p-8">
                      <div className="grid grid-cols-2 gap-8 h-full">
                        <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center">
                          <ImageIcon className="w-12 h-12 text-blue-400" />
                        </div>
                        <div className="flex flex-col justify-center">
                          <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            Beautiful Memories
                          </h2>
                          <p className="text-gray-600">
                            This is where your photos and text will appear. Drag and drop elements to customize.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Elements on Page */}
                {pages.find(p => p.id === activePage)?.elements.map(element => (
                  <motion.div
                    key={element.id}
                    drag
                    dragMomentum={false}
                    className="absolute border-2 border-dashed border-primary-400 bg-white/80 backdrop-blur-sm p-4 rounded-lg cursor-move"
                    style={{
                      left: element.x,
                      top: element.y,
                      width: element.width,
                      height: element.height,
                      rotate: element.rotation
                    }}
                  >
                    {element.type === 'text' && (
                      <div className="text-lg font-medium">Sample Text</div>
                    )}
                    {element.type === 'image' && (
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 rounded flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-gray-400" />
                      </div>
                    )}
                    {element.type === 'shape' && (
                      <div className="w-full h-full bg-gradient-primary rounded"></div>
                    )}
                  </motion.div>
                ))}
              </motion.div>

              {/* Canvas Controls */}
              <div className="absolute bottom-4 right-4 flex space-x-2">
                <button className="p-2 bg-white rounded-lg shadow-md hover:shadow-lg">
                  <Eye className="w-5 h-5" />
                </button>
                <button className="p-2 bg-white rounded-lg shadow-md hover:shadow-lg">
                  <Lock className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Page Status */}
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Page {activePage} of {pages.length} • {pages.find(p => p.id === activePage)?.elements.length || 0} elements
              </p>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Properties */}
        <div className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto">
          <h3 className="font-semibold text-gray-900 mb-4">Page Properties</h3>
          
          <div className="space-y-6">
            {/* Background */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Background
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['#FFFFFF', '#F5F5F5', '#FEF3C7', '#E0E7FF'].map(color => (
                  <button
                    key={color}
                    className="h-10 rounded-lg border-2 border-gray-200"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Layout Templates */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Layout Templates
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[1, 2, 3, 4].map(num => (
                  <div key={num} className="aspect-square bg-gray-100 rounded-lg border-2 border-gray-300 hover:border-primary-400">
                    <div className="p-2">
                      <div className="grid grid-cols-2 gap-1">
                        {[1, 2, 3, 4].map(cell => (
                          <div key={cell} className="aspect-square bg-gray-300 rounded"></div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleExport}
                className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-primary text-white rounded-lg font-semibold"
              >
                <Download className="w-5 h-5" />
                <span>Export Page</span>
              </motion.button>
              
              <button
                onClick={handleShare}
                className="w-full py-3 border-2 border-primary-600 text-primary-600 rounded-lg font-semibold hover:bg-primary-50"
              >
                Share for Feedback
              </button>
            </div>

            {/* Page Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Page Notes
              </label>
              <textarea
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
                placeholder="Add notes for this page..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <span>Tool: {tools.find(t => t.id === activeTool)?.name}</span>
            <span>•</span>
            <span>Zoom: {zoom}%</span>
            <span>•</span>
            <span>Undo History: {historyIndex + 1}/{history.length}</span>
          </div>
          <div>
            <span>Auto-save: 2 minutes ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManualDesign;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, FileText, Image, Link2, LayoutList,
  Bold, Italic, Strikethrough, Link as LinkIcon, 
  Image as ImageIcon, Video, List, ListOrdered, 
  Quote, Code, MoreHorizontal, ChevronDown, Trash2
} from 'lucide-react';
import { communities } from '../data/communities';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [pollDuration, setPollDuration] = useState(3);
  const [mediaFiles, setMediaFiles] = useState([]);
  const [activeTab, setActiveTab] = useState('text');
  const [selectedCommunity, setSelectedCommunity] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [communitySearch, setCommunitySearch] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const userStr = localStorage.getItem('user');
      const user = userStr ? JSON.parse(userStr) : { username: 'Anonymous' };
      
      const newPost = {
        _id: Date.now().toString(),
        title,
        postType: activeTab,
        content: activeTab === 'text' ? content : '',
        linkUrl: activeTab === 'link' ? linkUrl : null,
        poll: activeTab === 'poll' ? { options: pollOptions.filter(o => o.trim()), duration: pollDuration } : null,
        media: activeTab === 'media' ? mediaFiles.map(f => f.name || f) : [],
        community: selectedCommunity ? selectedCommunity.name : null,
        author: { username: user.username },
        createdAt: new Date().toISOString(),
        upvotes: 0,
        downvotes: 0
      };

      const existingPosts = JSON.parse(localStorage.getItem('mockPosts')) || [];
      localStorage.setItem('mockPosts', JSON.stringify([newPost, ...existingPosts]));

      navigate('/');
    } catch (err) {
      console.error('Failed to create post');
    }
  };

  const tabs = [
    { id: 'text', label: 'Post', icon: <FileText size={18} /> },
    { id: 'media', label: 'Images & Video', icon: <Image size={18} /> },
    { id: 'link', label: 'Link', icon: <Link2 size={18} /> },
    { id: 'poll', label: 'Poll', icon: <LayoutList size={18} /> },
  ];

  return (
    <div className="max-w-[740px] mx-auto mt-6 px-4 mb-20">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 border-b border-gray-300 pb-4">
        <h2 className="text-xl font-bold text-gray-900">Create a post</h2>
        <button className="text-blue-600 font-bold text-sm bg-gray-100 hover:bg-gray-200 px-4 py-1.5 rounded-full tracking-wide transition-colors">
          Drafts <span className="bg-gray-300 text-gray-700 px-1.5 rounded-sm ml-1 text-xs">0</span>
        </button>
      </div>

      {/* Community Selector */}
      <div className="mb-4 relative z-50">
        {!selectedCommunity ? (
          <div className="relative inline-flex items-center">
            <Search size={18} className="absolute left-3 text-gray-500" />
            <input 
              type="text" 
              placeholder="Choose a community"
              value={communitySearch}
              onChange={(e) => setCommunitySearch(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
              className="bg-white border border-gray-300 rounded-md pl-10 pr-4 py-2 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-black w-[300px] shadow-sm hover:bg-gray-50 transition-colors placeholder:text-gray-800"
            />
          </div>
        ) : (
          <div 
            onClick={() => setShowDropdown(!showDropdown)}
            className="inline-flex items-center gap-2 bg-white border border-gray-300 rounded-full px-3 py-1.5 cursor-pointer hover:bg-gray-50 shadow-sm transition-colors"
          >
            <div className={`w-5 h-5 rounded-full ${selectedCommunity.color} flex-shrink-0`}></div>
            <span className="text-sm font-bold">{selectedCommunity.name}</span>
            <ChevronDown size={16} className="text-gray-500" />
          </div>
        )}

        {showDropdown && (
          <div className="absolute top-12 left-0 w-[300px] bg-white border border-gray-300 shadow-lg rounded-md overflow-hidden max-h-60 overflow-y-auto">
            {communities.filter(c => c.name.toLowerCase().includes(communitySearch.toLowerCase())).length > 0 ? (
              communities.filter(c => c.name.toLowerCase().includes(communitySearch.toLowerCase())).map(c => (
                <div 
                  key={c.id} 
                  onClick={() => {
                    setSelectedCommunity(c);
                    setShowDropdown(false);
                    setCommunitySearch('');
                  }}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors"
                >
                  <div className={`w-8 h-8 rounded-full ${c.color} flex-shrink-0`}></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-900">{c.name}</span>
                    <span className="text-xs text-gray-500">{c.members} members</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-gray-500 text-center">No community found</div>
            )}
          </div>
        )}
      </div>

      {/* Main Post Box */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-300 overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-gray-300">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold border-b-2 transition-colors ${
                activeTab === tab.id 
                  ? 'border-blue-500 text-blue-500' 
                  : 'border-transparent text-gray-500 hover:bg-blue-50 hover:text-blue-500'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="p-4 flex flex-col gap-3">
          {/* Title Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Title*"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={300}
              autoFocus
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-[15px] focus:outline-none focus:border-black focus:ring-1 focus:ring-black font-semibold text-gray-800 pr-16 shadow-sm placeholder:text-gray-400 placeholder:font-normal"
            />
            <span className="absolute right-3 top-[10px] text-xs text-gray-400 font-medium">
              {title.length}/300
            </span>
          </div>

          {/* Add Tags */}
          <div className="flex gap-2 mt-1">
            <button className="flex items-center gap-1 border border-gray-300 rounded-full px-4 py-1.5 text-[13px] font-bold text-gray-500 hover:bg-gray-100 transition-colors">
              OC
            </button>
            <button className="flex items-center gap-1 border border-gray-300 rounded-full px-4 py-1.5 text-[13px] font-bold text-gray-500 hover:bg-gray-100 transition-colors">
              Spoiler
            </button>
            <button className="flex items-center gap-1 border border-gray-300 rounded-full px-4 py-1.5 text-[13px] font-bold text-gray-500 hover:bg-gray-100 transition-colors">
              NSFW
            </button>
            <button className="border border-gray-300 rounded-full px-4 py-1.5 text-[13px] font-bold text-blue-600 hover:bg-gray-100 transition-colors">
              + Add tags
            </button>
          </div>

          {/* Rich Text Editor */}
          {activeTab === 'text' && (
            <div className="border border-gray-300 rounded-md focus-within:border-black focus-within:ring-1 focus-within:ring-black flex flex-col mt-2 overflow-hidden shadow-sm">
              <div className="flex flex-wrap items-center gap-1 bg-gray-50 border-b border-gray-300 p-1">
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><Bold size={16} /></button>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><Italic size={16} /></button>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><LinkIcon size={16} /></button>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><Strikethrough size={16} /></button>
                <div className="w-px h-5 bg-gray-300 mx-1"></div>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded text-sm font-serif italic font-bold">S</button>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><Code size={16} /></button>
                <div className="w-px h-5 bg-gray-300 mx-1"></div>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><ImageIcon size={16} /></button>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><Video size={16} /></button>
                <div className="w-px h-5 bg-gray-300 mx-1"></div>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><List size={16} /></button>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><ListOrdered size={16} /></button>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><Quote size={16} /></button>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><MoreHorizontal size={16} /></button>
              </div>
              <textarea
                placeholder="Text (optional)"
                className="w-full min-h-[220px] p-4 py-3 focus:outline-none resize-y text-[14px] text-gray-800"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          )}

          {activeTab === 'media' && (
            <div className="border border-gray-300 border-dashed rounded-md min-h-[220px] flex flex-col items-center justify-center bg-gray-50 mt-2 p-6">
               <input 
                 type="file" 
                 multiple 
                 accept="image/*,video/*"
                 id="media-upload"
                 className="hidden" 
                 onChange={(e) => setMediaFiles([...mediaFiles, ...Array.from(e.target.files)])}
               />
               
               {mediaFiles.length === 0 ? (
                 <>
                   <p className="text-gray-600 mb-4 font-medium text-[15px]">Drag and drop images or</p>
                   <label htmlFor="media-upload" className="px-5 py-2 border border-blue-500 text-blue-600 font-bold rounded-full hover:bg-blue-50 cursor-pointer transition-colors text-sm">
                     Upload
                   </label>
                 </>
               ) : (
                 <div className="flex flex-col items-center w-full">
                    <div className="flex gap-2 mb-4 overflow-x-auto w-full max-w-full pb-2">
                       {mediaFiles.map((f, i) => (
                         <div key={i} className="bg-white border border-gray-300 p-2 rounded flex-shrink-0 text-sm shadow-sm">
                           {f.name}
                         </div>
                       ))}
                    </div>
                    <label htmlFor="media-upload" className="px-5 py-1.5 bg-gray-200 text-black font-bold rounded-full hover:bg-gray-300 cursor-pointer transition-colors text-sm">
                      Add more
                    </label>
                 </div>
               )}
            </div>
          )}

          {activeTab === 'link' && (
             <div className="mt-2">
                <textarea
                  placeholder="Url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-4 min-h-[120px] focus:outline-none focus:border-black focus:ring-1 focus:ring-black resize-y text-[14px]"
                />
             </div>
          )}

          {activeTab === 'poll' && (
             <div className="mt-2 border border-gray-300 rounded-md p-4 bg-white shadow-sm flex flex-col gap-3">
                {pollOptions.map((opt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input 
                      type="text" 
                      placeholder={`Option ${i + 1}`} 
                      value={opt}
                      onChange={(e) => {
                        const newOpts = [...pollOptions];
                        newOpts[i] = e.target.value;
                        setPollOptions(newOpts);
                      }}
                      className="flex-1 border border-gray-300 rounded-md px-4 py-2 text-[14px] focus:outline-none focus:border-black focus:ring-1 focus:ring-black"
                    />
                    {pollOptions.length > 2 && (
                      <button 
                        onClick={() => setPollOptions(pollOptions.filter((_, idx) => idx !== i))}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-gray-100 rounded transition-colors"
                        title="Remove Option"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                ))}
                {pollOptions.length < 6 && (
                  <button 
                    onClick={() => setPollOptions([...pollOptions, ''])}
                    className="self-start text-blue-600 font-bold hover:bg-blue-50 px-4 py-2 rounded-full transition-colors text-sm"
                  >
                    Add Option
                  </button>
                )}
                <div className="flex items-center gap-4 border-t border-gray-200 pt-3 mt-1">
                   <span className="text-[14px] font-bold text-gray-800">Voting length:</span>
                   <select 
                     value={pollDuration} 
                     onChange={(e) => setPollDuration(Number(e.target.value))}
                     className="border border-gray-300 rounded bg-white px-3 py-1 text-[14px] focus:outline-none"
                   >
                     {[1, 2, 3, 4, 5, 6, 7].map(d => <option key={d} value={d}>{d} Days</option>)}
                   </select>
                </div>
             </div>
          )}

          {/* Bottom Actions */}
          <div className="flex justify-end gap-3 mt-4 pt-1 mb-1">
            <button className="px-5 py-1.5 border border-blue-500 text-blue-600 font-bold rounded-full hover:bg-blue-50 transition-colors text-sm">
              Save Draft
            </button>
            <button
              onClick={handleSubmit}
              disabled={!title.trim()}
              className="px-5 py-1.5 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors text-sm"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;

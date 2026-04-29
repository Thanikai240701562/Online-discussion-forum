import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowDown, MessageSquare, Home as HomeIcon, TrendingUp, Newspaper, Compass, PlusCircle, Share2, MoreHorizontal, Image as ImageIcon } from 'lucide-react';
import axios from 'axios';
import { communities } from '../data/communities';

const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days} days ago`;
  if (hours > 0) return `${hours} hours ago`;
  if (minutes > 0) return `${minutes} minutes ago`;
  return 'just now';
};

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [activeCommunity, setActiveCommunity] = useState(null);
  const [activeFeed, setActiveFeed] = useState('Home');
  const [sortBy, setSortBy] = useState('Best');
  const [joined, setJoined] = useState({});
  const token = localStorage.getItem('token');

  const toggleJoin = (id) => {
    setJoined(prev => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/posts');
        const mockPosts = JSON.parse(localStorage.getItem('mockPosts')) || [];
        setPosts([...mockPosts, ...res.data]);
      } catch (err) {
        console.error(err);
        const mockPosts = JSON.parse(localStorage.getItem('mockPosts')) || [];
        setPosts(mockPosts);
      }
    };
    fetchPosts();
  }, []);

  const getDisplayedPosts = () => {
    let filtered = posts;
    if (activeCommunity) {
      filtered = filtered.filter(p => p.community === activeCommunity);
    } else if (activeFeed === 'News') {
      filtered = filtered.filter(p => p.community === 'r/Technology' || p.community === 'r/Sports');
      if (filtered.length === 0) filtered = posts; 
    } else if (activeFeed === 'Explore') {
      filtered = [...posts].reverse();
    }

    let sorted = [...filtered];
    const currentSort = activeFeed === 'Popular' ? 'Top' : sortBy;
    
    if (currentSort === 'New') {
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (currentSort === 'Top') {
      sorted.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes));
    } else {
      sorted.sort((a, b) => {
        const scoreA = (a.upvotes - a.downvotes) + (a.comments?.length || 0);
        const scoreB = (b.upvotes - b.downvotes) + (b.comments?.length || 0);
        return scoreB - scoreA;
      });
    }

    return sorted;
  };

  const displayedPosts = getDisplayedPosts();

  return (
    <div className="flex flex-col md:flex-row justify-center gap-6 mt-4 md:mt-0">
      {/* Left sidebar */}
      <div className="hidden lg:block w-[280px] flex-shrink-0">
        <div className="sticky top-[80px] flex flex-col gap-4 max-h-[calc(100vh-80px)] overflow-y-auto w-full pb-4 pr-2">
          <div>
            <ul className="text-sm font-medium text-gray-800 space-y-1">
              <li 
                className={`p-2.5 rounded-lg cursor-pointer flex items-center gap-3 ${activeFeed === 'Home' && !activeCommunity ? 'bg-gray-200 text-black' : 'hover:bg-gray-200'}`}
                onClick={() => { setActiveFeed('Home'); setActiveCommunity(null); }}
              >
                <HomeIcon size={22} strokeWidth={activeFeed === 'Home' && !activeCommunity ? 2.5 : 2} />
                Home
              </li>
              <li 
                className={`p-2.5 rounded-lg cursor-pointer flex items-center gap-3 ${activeFeed === 'Popular' && !activeCommunity ? 'bg-gray-200 text-black' : 'hover:bg-gray-200'}`}
                onClick={() => { setActiveFeed('Popular'); setActiveCommunity(null); setSortBy('Top'); }}
              >
                <TrendingUp size={22} strokeWidth={activeFeed === 'Popular' && !activeCommunity ? 2.5 : 2} />
                Popular
              </li>
              <li 
                className={`p-2.5 rounded-lg cursor-pointer flex items-center gap-3 ${activeFeed === 'News' && !activeCommunity ? 'bg-gray-200 text-black' : 'hover:bg-gray-200'}`}
                onClick={() => { setActiveFeed('News'); setActiveCommunity(null); }}
              >
                <Newspaper size={22} strokeWidth={activeFeed === 'News' && !activeCommunity ? 2.5 : 2} />
                News
              </li>
              <li 
                className={`p-2.5 rounded-lg cursor-pointer flex items-center gap-3 ${activeFeed === 'Explore' && !activeCommunity ? 'bg-gray-200 text-black' : 'hover:bg-gray-200'}`}
                onClick={() => { setActiveFeed('Explore'); setActiveCommunity(null); }}
              >
                <Compass size={22} strokeWidth={activeFeed === 'Explore' && !activeCommunity ? 2.5 : 2} />
                Explore
              </li>
            </ul>
          </div>
          
          <div className="border-t border-gray-300 pt-4">
             <ul className="text-sm font-medium text-gray-800 space-y-1">
               <li 
                 className="p-2.5 rounded-lg cursor-pointer flex items-center gap-3 hover:bg-gray-200"
                 onClick={() => alert("Start a community feature is coming soon!")}
               >
                 <PlusCircle size={22} />
                 Start a community
               </li>
             </ul>
          </div>

          <div className="border-t border-gray-300 pt-4">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Recent Communities</h2>
            <ul className="text-sm text-gray-800 space-y-1">
              {communities.slice(0, 5).map(c => (
                <li 
                  key={c.id} 
                  className={`p-2 rounded-lg cursor-pointer flex items-center gap-2 ${activeCommunity === c.name ? 'bg-gray-200 text-black' : 'hover:bg-gray-200'}`}
                  onClick={() => setActiveCommunity(c.name)}
                >
                  <div className={`w-6 h-6 rounded-full ${c.color} flex-shrink-0`}></div>
                  <span className="truncate">{c.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Main feed center */}
      <div className="flex-1 w-full max-w-[700px] min-w-0 pb-10">
        {token && (
          <div className="bg-white border border-gray-300 rounded-md p-2 mb-4 flex items-center gap-2 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
            <Link to="/submit" className="flex-1 bg-gray-50 hover:bg-white border border-gray-200 hover:border-blue-500 rounded-md py-2 px-4 transition flex items-center text-gray-500 text-sm">
              Create Post
            </Link>
            <Link to="/submit" className="p-2 text-gray-500 hover:bg-gray-100 rounded-md"><ImageIcon size={20}/></Link>
          </div>
        )}
        
        {/* Sort */}
        <div className="bg-white border border-gray-300 rounded-md p-2 mb-4 flex items-center gap-1 shadow-sm text-sm font-bold text-gray-500 px-3">
          {['Best', 'New', 'Top'].map(sortType => (
            <button 
              key={sortType}
              onClick={() => { setSortBy(sortType); if (activeFeed === 'Popular') setActiveFeed('Home'); }}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-colors ${sortBy === sortType && activeFeed !== 'Popular' ? 'bg-gray-100 text-blue-600' : 'hover:bg-gray-100'} ${activeFeed === 'Popular' && sortType === 'Top' ? 'bg-gray-100 text-blue-600' : ''}`}
            >
               {sortType}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          {displayedPosts.length === 0 ? (
            <div className="bg-white p-10 text-center rounded-md border border-gray-300 text-gray-500 shadow-sm">
              {activeCommunity ? `No posts yet in ${activeCommunity}. Be the first to post!` : 'No posts yet. Be the first to post!'}
            </div>
          ) : (
            displayedPosts.map(post => (
              <div key={post._id} className="bg-white border border-gray-300 sm:rounded-xl flex flex-col hover:border-gray-400 cursor-pointer shadow-sm transition-colors mb-1 overflow-hidden group">
                {/* Header */}
                <div className="flex items-center gap-2 p-3 pb-2 text-xs">
                  <div className={`w-8 h-8 rounded-full bg-orange-500 flex-shrink-0 flex items-center justify-center text-white font-bold`}>
                     {post.community ? post.community[2]?.toUpperCase() || 'R' : 'R'}
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:gap-1.5">
                    <span className="font-bold hover:underline text-black text-sm">{post.community || 'r/DiscussNow'}</span>
                    <span className="text-gray-400 hidden sm:inline">•</span>
                    <span className="text-gray-500 text-[13px]">{timeAgo(post.createdAt)}</span>
                  </div>
                  <button className="ml-auto bg-blue-600 text-white px-3.5 py-1.5 rounded-full font-bold hover:bg-blue-700 transition-colors">Join</button>
                </div>
                
                {/* Content */}
                <div className="px-4 py-1">
                  <h3 className="text-lg font-semibold text-black leading-tight mb-2 pr-4">{post.title}</h3>
                  <p className="text-sm text-gray-800 line-clamp-4">{post.content}</p>
                </div>

                {/* Bottom Actions */}
                <div className="px-3 py-2 flex items-center gap-1 sm:gap-2 text-gray-500 text-xs sm:text-sm font-bold mt-1">
                  {/* Votes */}
                  <div className="flex items-center bg-gray-100 rounded-full">
                    <button className="p-1.5 px-2 hover:bg-gray-200 rounded-l-full hover:text-orange-500 flex items-center justify-center focus:outline-none transition-colors">
                      <ArrowUp size={20} strokeWidth={2.5} />
                    </button>
                    <span className="px-1 text-black min-w-[20px] text-center">{post.upvotes - post.downvotes || 0}</span>
                    <button className="p-1.5 px-2 hover:bg-gray-200 rounded-r-full hover:text-blue-500 flex items-center justify-center focus:outline-none transition-colors">
                      <ArrowDown size={20} strokeWidth={2.5} />
                    </button>
                  </div>
                  
                  {/* Comments */}
                  <button className="flex items-center gap-1.5 hover:bg-gray-100 px-3 py-1.5 rounded-full transition-colors ml-1">
                    <MessageSquare size={18} />
                    <span>0 <span className="hidden sm:inline">Comments</span></span>
                  </button>

                  {/* Share */}
                  <button className="flex items-center gap-1.5 hover:bg-gray-100 px-3 py-1.5 rounded-full transition-colors">
                    <Share2 size={18} />
                    <span className="hidden sm:inline">Share</span>
                  </button>

                  {/* More */}
                  <button className="flex items-center gap-1.5 hover:bg-gray-100 p-1.5 rounded-full transition-colors ml-auto sm:ml-2">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right trending */}
      <div className="hidden lg:block w-[320px] flex-shrink-0 pb-10">
        <div className="bg-white border border-gray-300 rounded-xl shadow-sm sticky top-[80px]">
          <div className="h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-t-xl flex items-center px-4">
             <TrendingUp size={20} className="text-white mr-2"/>
            <span className="text-white font-bold">Trending Communities</span>
          </div>
          <div className="p-4 flex flex-col gap-4">
            {communities.filter(c => c.isTrending).slice(0, 5).map(c => (
              <div key={c.id} className="flex items-center gap-3 group/item">
                <div className={`w-9 h-9 rounded-full ${c.color} flex-shrink-0`} />
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-sm font-bold text-gray-900 truncate group-hover/item:underline cursor-pointer">{c.name}</span>
                  <span className="text-xs text-gray-500">{c.members} members</span>
                </div>
                <button 
                  onClick={() => toggleJoin(c.id)}
                  className={`text-sm font-semibold rounded-full px-4 py-1.5 transition-colors ${
                    joined[c.id] 
                      ? 'bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-100' 
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {joined[c.id] ? 'Joined' : 'Join'}
                </button>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-gray-100 bg-gray-50 rounded-b-xl text-center">
            <button className="text-blue-600 font-bold text-sm hover:underline">View All</button>
          </div>
        </div>
        
        {/* Optional Custom Feeds card */}
        <div className="bg-white border border-gray-300 rounded-xl shadow-sm mt-4 p-4 sticky top-[480px]">
           <div className="flex items-center gap-2 mb-3">
             <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                <Compass size={18} className="text-orange-500" />
             </div>
             <span className="font-bold text-gray-900">Custom Feeds</span>
           </div>
           <p className="text-sm text-gray-600 mb-4 leading-relaxed">
             Create a custom feed of your favorite communities to stay up to date.
           </p>
           <button className="w-full bg-gray-100 hover:bg-gray-200 text-black font-bold py-2 rounded-full transition-colors border border-gray-300">
             Create Custom Feed
           </button>
        </div>
      </div>
    </div>
  );
};

export default Home;

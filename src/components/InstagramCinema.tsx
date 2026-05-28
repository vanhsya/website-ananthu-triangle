import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Heart, MessageCircle, MapPin, Sparkles, AlertCircle, Share2, Check, Grid, Facebook, AtSign, Plus, Trash2, RotateCcw, Camera, UploadCloud, Radio, Youtube, MessageSquare } from 'lucide-react';
import { INSTAGRAM_FEED, InstagramPost } from '../data/creatorData';
import { soundEngine } from '../lib/audio';
import { cn } from '../lib/utils';

export default function InstagramCinema() {
  const [posts, setPosts] = useState<InstagramPost[]>(() => {
    const saved = localStorage.getItem('ANANTHU_INSTAGRAM_FEED');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback to initial
      }
    }
    return INSTAGRAM_FEED;
  });

  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Form State Configuration
  const [showIntegrator, setShowIntegrator] = useState(false);
  const [newCaption, setNewCaption] = useState(
    'Captured a premium brand story today—clean lighting, intentional framing, and social-first edits built for engagement.'
  );
  const [newCategory, setNewCategory] = useState<InstagramPost['category']>('Corporate Alignments');
  const [newLocation, setNewLocation] = useState('Marina Bay Creative Studio, Singapore');
  const [newImageUrl, setNewImageUrl] = useState('/input_file_1.png');
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [newLikes, setNewLikes] = useState('184K');
  const [newComments, setNewComments] = useState('2.4K');
  const [newAspect, setNewAspect] = useState<'square' | 'portrait'>('portrait');

  const [isPublishing, setIsPublishing] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleCardHover = (id: string | null) => {
    setHoveredId(id);
    if (id) {
      soundEngine.playHover();
    }
  };

  const handleOpenPost = (post: InstagramPost) => {
    soundEngine.playClick();
    setSelectedPost(post);
  };

  const shareInstagram = (id: string) => {
    soundEngine.playClick();
    navigator.clipboard.writeText(`https://www.instagram.com/ananthu_ca_triangle/`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePublishPost = (e: any) => {
    e.preventDefault();
    if (!newCaption.trim()) {
      setErrorText('A majestic caption description is required.');
      return;
    }
    if (!newLocation.trim()) {
      setErrorText('A shoot location alignment is required.');
      return;
    }

    setErrorText('');
    setIsPublishing(true);
    soundEngine.playClick();

    setTimeout(() => {
      const finalImage = customImageUrl.trim() || newImageUrl;
      const formattedPost: InstagramPost = {
        id: `custom-post-${Date.now()}`,
        imageUrl: finalImage,
        caption: newCaption,
        date: 'JUST NOW',
        likes: newLikes || '120K',
        comments: newComments || '1.3K',
        category: newCategory,
        location: newLocation,
        aspect: newAspect
      };

      const updatedPosts = [formattedPost, ...posts];
      setPosts(updatedPosts);
      localStorage.setItem('ANANTHU_INSTAGRAM_FEED', JSON.stringify(updatedPosts));

      setIsPublishing(false);
      setFormSuccess(true);
      soundEngine.playHover();

      setNewCaption('Fresh campaign frames exported and ready for launch. Designed for reach, retention, and premium brand recall.');
      setCustomImageUrl('');

      setTimeout(() => {
        setFormSuccess(false);
        setShowIntegrator(false);
        const anchor = document.getElementById('sovereign-feed-anchor');
        if (anchor) {
          anchor.scrollIntoView({ behavior: 'smooth' });
        }
      }, 1500);
    }, 1400);
  };

  const handleResetFeed = () => {
    soundEngine.playClick();
    if (window.confirm('Revert dynamic feed to default original database? Custom posts will be erased.')) {
      setPosts(INSTAGRAM_FEED);
      localStorage.removeItem('ANANTHU_INSTAGRAM_FEED');
      soundEngine.playHover();
    }
  };

  return (
    <section id="instagram-portfolio" className="py-32 relative z-10 w-full overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black border-y border-white/5">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-[40px] border-white/5 p-8 sm:p-12 mb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-white/5 pointer-events-none">
            <Instagram className="w-48 h-48" />
          </div>

          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-14 relative z-10">
            <div className="relative">
              <div className="absolute -inset-2.5 rounded-full bg-gradient-to-tr from-amber-500 via-purple-600 to-indigo-600 animate-spin-slow" />
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border-[5px] border-black overflow-hidden bg-neutral-900 shadow-2xl">
                <img referrerPolicy="no-referrer" src="/uploads/profile-main.png" alt="Ananthu CA Avatar" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="text-center lg:text-left space-y-6 flex-1">
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <h2 className="text-3xl font-display font-bold tracking-tight text-white uppercase flex items-center gap-2">
                  ananthu_ca_triangle
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-500 text-white">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                    </svg>
                  </span>
                </h2>

                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  <a
                    href="https://www.instagram.com/ananthu_ca_triangle/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 border border-white/5 active:scale-95 transition-all"
                  >
                    <Instagram className="w-3.5 h-3.5 text-white" />
                    <span>Instagram</span>
                  </a>

                  <a
                    href="https://www.threads.com/@ananthu_ca_triangle"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 border border-white/5 active:scale-95 transition-all"
                  >
                    <AtSign className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Threads</span>
                  </a>

                  <a
                    href="https://www.facebook.com/Ananthu.Ca.Triangle"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 border border-white/5 active:scale-95 transition-all"
                  >
                    <Facebook className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Facebook</span>
                  </a>

                  <a
                    href="https://www.youtube.com/@Ananthu_ca_triangle"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 border border-white/5 active:scale-95 transition-all"
                  >
                    <Youtube className="w-3.5 h-3.5 text-red-400" />
                    <span>YouTube</span>
                  </a>

                  <a
                    href="https://chat.whatsapp.com/HGNaLK2X7FdDKUJaF9BPRi"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 border border-white/5 active:scale-95 transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    onClick={() => shareInstagram('profile')}
                    className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex items-center justify-center border border-white/5"
                  >
                    {copiedId === 'profile' ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 py-6 border-y border-white/5 max-w-lg mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-display font-black text-white">420+</div>
                  <div className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Posts Broadcast</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-display font-black text-gradient-purple">3.4M</div>
                  <div className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Followers</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-display font-black text-gradient-gold">19.4%</div>
                  <div className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Engagement Rate</div>
                </div>
              </div>

              <div className="space-y-2 text-sm sm:text-base leading-relaxed text-gray-400 max-w-2xl font-light">
                <div className="font-bold text-white uppercase tracking-wider text-xs">Ananthu CA • Visual Director • Triangle Universe</div>
                <p className="text-xs sm:text-sm">
                  Deconstructing the traditional creative boundaries. Delivering luxurious cinematic narratives, premium visual campaigns, and deep storytelling frameworks for global giants.
                </p>
                <div className="text-cyan-400 font-mono text-xs pt-1 flex items-center justify-center lg:justify-start gap-1">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  <span>Verified Creator Index: #092C-TRN</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20 glass-panel rounded-[40px] p-6 sm:p-12 border border-white/5 bg-zinc-950/60 relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-b from-amber-500/10 to-transparent rounded-full blur-[100px] pointer-events-none" />
          <div className="max-w-4xl mx-auto space-y-8 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/5 pb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <UploadCloud className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-gray-500 font-bold">SOVEREIGN GRAPHICS INTEGRATOR</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-medium text-white uppercase tracking-tight">LIVE INSTAGRAM CONTENT STUDIO</h3>
                <p className="text-gray-400 text-xs font-light">Publish custom photo posts to the live portfolio feed with clean captions, location tags, and realistic engagement.</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setShowIntegrator(!showIntegrator);
                  }}
                  className="px-6 py-3.5 rounded-xl bg-white text-black font-semibold text-[10px] uppercase tracking-wider hover:bg-amber-400 active:scale-95 transition-all flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showIntegrator ? 'Close Studio Form' : 'Open Studio Form'}</span>
                </button>

                <button
                  onClick={handleResetFeed}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors border border-white/5"
                  title="Reset to Curated Originals"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <AnimatePresence>
              {showIntegrator && (
                <motion.form
                  key="form-panel"
                  onSubmit={handlePublishPost}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 pt-2 overflow-hidden"
                >
                  {errorText && (
                    <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errorText}</span>
                    </div>
                  )}

                  {formSuccess && (
                    <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-xs font-mono flex items-center gap-2 animate-bounce">
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>POST RESOLVED AND BROADCASTED TO LIVE FEED SUCCESSFULLY!</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block font-bold">1. Active Shoot Caption</label>
                        <textarea
                          rows={3}
                          value={newCaption}
                          onChange={(e) => setNewCaption(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 rounded-xl p-3.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-amber-400 min-h-[90px] font-light leading-relaxed resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block font-bold">2. Shoot Location</label>
                          <input
                            type="text"
                            value={newLocation}
                            onChange={(e) => setNewLocation(e.target.value)}
                            className="w-full bg-black/60 border border-white/10 rounded-xl p-3.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-amber-400 font-light"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block font-bold">3. Shoot Category</label>
                          <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value as InstagramPost['category'])}
                            className="w-full bg-black/60 border border-white/10 rounded-xl p-3.5 text-xs text-white focus:outline-none focus:border-amber-400"
                          >
                            <option value="Corporate Alignments">Corporate Alignments</option>
                            <option value="Behind The Scenes">Behind The Scenes</option>
                            <option value="Cinematography">Cinematography</option>
                            <option value="Lifestyle">Lifestyle</option>
                            <option value="Masterclass">Masterclass</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block font-bold mb-2">7. Align Portrait Image File Reference</span>
                        <div className="grid grid-cols-4 gap-2.5">
                          {[
                            { name: 'Executive Portrait', url: '/uploads/profile-main.png' },
                            { name: 'Profile Alternate', url: '/uploads/profile-alt.png' },
                            { name: 'Neon Street Portrait', url: 'https://images.unsplash.com/photo-1516726817505-f5ed825624d8?auto=format&fit=crop&q=80&w=800' },
                            { name: 'Golden Hour Drive', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800' }
                          ].map((item) => (
                            <button
                              key={item.name}
                              type="button"
                              onClick={() => {
                                soundEngine.playClick();
                                setNewImageUrl(item.url);
                                setCustomImageUrl('');
                              }}
                              className={cn(
                                'relative aspect-square rounded-xl overflow-hidden border-2 transition-all bg-neutral-900 group',
                                newImageUrl === item.url && !customImageUrl ? 'border-amber-400 scale-[1.02] shadow-xl' : 'border-transparent opacity-65 hover:opacity-100'
                              )}
                            >
                              <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                            </button>
                          ))}
                        </div>
                      </div>

                      <input
                        type="text"
                        value={customImageUrl}
                        onChange={(e) => setCustomImageUrl(e.target.value)}
                        className="w-full bg-black/60 border border-white/10 rounded-xl p-3.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-amber-400 font-mono"
                        placeholder="https://images.unsplash.com/your-custom-image-url"
                      />

                      <button
                        type="submit"
                        disabled={isPublishing}
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white font-mono text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 glow-gold disabled:opacity-50"
                      >
                        {isPublishing ? 'Broadcasting To Media Stream...' : 'Deploy Shoot To Instagram Portfolio'}
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <Radio className="w-4 h-4 text-rose-400" />
            <h3 className="text-white font-mono text-[10px] uppercase tracking-[0.28em] font-bold">Live Highlights</h3>
            <span className="text-[10px] text-rose-300 bg-rose-500/10 border border-rose-500/30 px-2 py-0.5 rounded-full font-mono">Now Streaming</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {[
              { title: 'Behind The Scenes', image: '/uploads/profile-main.png', meta: 'Camera prep • 12 min ago' },
              { title: 'Profile Alternate', image: '/uploads/profile-alt.png', meta: 'Live profile update • 34 min ago' },
              { title: 'Brand Story Shoot', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=900', meta: 'On-location update • 1h ago' }
            ].map((item) => (
              <div key={item.title} className="group relative h-40 rounded-2xl overflow-hidden border border-white/10 bg-black shadow-lg">
                <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white text-xs font-semibold uppercase tracking-[0.16em]">{item.title}</p>
                  <p className="text-gray-300 text-[10px] font-mono">{item.meta}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

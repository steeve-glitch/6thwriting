import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Bug, Pencil, ArrowRight, CheckCircle, PlayCircle, PenLine, BookOpen } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import logo from '../assets/StJohnsLogo.png';

const ProgressRing = ({ percentage, size = 48, strokeWidth = 4 }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative" style={{ width: size, height: size }}>
            <svg className="transform -rotate-90" width={size} height={size}>
                <circle
                    className="text-white/20"
                    strokeWidth={strokeWidth}
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
                <circle
                    className="text-white transition-all duration-500"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                {percentage === 100 ? (
                    <CheckCircle className="w-5 h-5 text-white" />
                ) : (
                    <span className="text-xs font-bold text-white">{percentage}%</span>
                )}
            </div>
        </div>
    );
};

const BookCard = ({ title, author, video, onClick, delay, variant, bookId, isFirstBook, hasAnyProgress }) => {
    const { getBookPercentage } = useProgress();
    const percentage = getBookPercentage(bookId);
    const showStartHere = isFirstBook && !hasAnyProgress;
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(true);

    // Gradient overlays based on genre for text readability
    const overlays = {
        'noir': "from-black/95 via-green-900/40 to-slate-900/30 mix-blend-multiply",
        'historical': "from-blue-950/90 to-amber-900/30",
        'sketch': "from-orange-700/90 to-purple-900/30"
    };

    const overlay = overlays[variant] || overlays['noir'];

    const handleMouseEnter = () => {
        if (videoRef.current) {
            videoRef.current.play().catch(e => console.log('Hover play error:', e));
            setIsPlaying(true);
        }
    };

    const handleMouseLeave = () => {
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0; // Reset to first frame
            setIsPlaying(false);
        }
    };

    // Touch handler for mobile - tap to toggle play
    const handleTouchStart = (e) => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
                setIsPlaying(false);
            } else {
                videoRef.current.play().catch(e => console.log('Touch play error:', e));
                setIsPlaying(true);
            }
        }
    };

    return (
        <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay, duration: 0.4 }}
            whileHover={{ scale: 1.03 }}
            onClick={onClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            className="relative group w-full h-[280px] sm:h-[340px] md:h-[400px] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 bg-slate-900"
        >
            {/* Background Video (Always visible, paused on first frame by default) */}
            <div className="absolute inset-0 z-0">
                {video && (
                    <video
                        ref={videoRef}
                        src={video}
                        playsInline
                        autoPlay
                        muted
                        loop
                        preload="auto"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                )}
                
                {/* Gradient Overlay (Always visible for text readability) */}
                <div className={`absolute inset-0 bg-gradient-to-t ${overlay} opacity-90 transition-opacity pointer-events-none z-10`} />
            </div>

            {/* Progress Ring - Top Right */}
            <div className="absolute top-4 right-4 z-30 pointer-events-none">
                <ProgressRing percentage={percentage} />
            </div>

            {/* Start Here Badge */}
            {showStartHere && (
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: delay + 0.3, type: 'spring' }}
                    className="absolute top-4 left-4 z-30 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg pointer-events-none"
                >
                    Start Here
                </motion.div>
            )}

            {/* Content */}
            <div className="absolute inset-0 p-5 sm:p-6 md:p-8 flex flex-col justify-end text-left z-30 pointer-events-none">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl sm:text-2xl md:text-3xl font-black text-white leading-tight mb-1 sm:mb-2 drop-shadow-lg">
                        {title}
                    </h3>
                    <p className="text-base sm:text-lg text-white/90 font-medium font-serif tracking-wide mb-4 sm:mb-6">
                        {author}
                    </p>

                    <div className="flex items-center gap-2 text-white/0 group-hover:text-white font-bold tracking-widest uppercase text-xs transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                        {percentage > 0 && percentage < 100 ? 'Continue' : percentage === 100 ? 'Review' : 'Start Adventure'}
                        <ArrowRight className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </motion.button>
    );
};

const BOOK_TITLES = {
    'bug-muldoon': 'Bug Muldoon',
    'number-the-stars': 'Number the Stars',
    'sticks-and-stones': 'Sticks and Stones'
};

const Dashboard = ({ user, onSelectBook, onOpenLibrary, onOpenPractice }) => {
    const { getContinuePoint, hasAnyProgress } = useProgress();
    const continuePoint = getContinuePoint();
    const anyProgress = hasAnyProgress();

    const books = [
        {
            id: 'bug-muldoon',
            title: "Bug Muldoon",
            author: "Paul Shipton",
            video: "/animations/Animated_Bug_Muldoon_Module_Card.mp4",
            icon: Bug,
            variant: "noir",
        },
        {
            id: 'number-the-stars',
            title: "Number the Stars",
            author: "Lois Lowry",
            video: "/animations/Video_Generation_Based_on_Image.mp4",
            icon: Star,
            variant: "historical",
        },
        {
            id: 'sticks-and-stones',
            title: "Sticks and Stones",
            author: "Abby Cooper",
            video: "/animations/Animated_Positive_Words_Video_Ready.mp4",
            icon: Pencil,
            variant: "sketch",
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-y-auto font-sans selection:bg-indigo-100">
            {/* Header Section */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
                <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 sm:gap-4">
                        <a href="https://stjohnsenglish.com" title="Back to St John's English" aria-label="Back to St John's English home page">
                            <img src={logo} alt="St John's School crest" className="h-10 sm:h-12 w-auto object-contain" />
                        </a>
                        <div>
                            <p className="text-[10px] sm:text-xs text-slate-500 font-bold tracking-wider uppercase">Student Dashboard</p>
                            <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                                Welcome, <span className="text-indigo-600">{user.name}</span>
                            </h1>
                        </div>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-12">
                {/* Continue Button */}
                {continuePoint && (
                    <motion.button
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => onSelectBook && onSelectBook(continuePoint.bookId)}
                        className="w-full mb-4 sm:mb-8 p-3 sm:p-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl sm:rounded-2xl text-white flex items-center justify-between shadow-lg hover:shadow-xl transition-shadow group"
                    >
                        <div className="flex items-center gap-2 sm:gap-3">
                            <PlayCircle className="w-6 h-6 sm:w-8 sm:h-8" />
                            <div className="text-left">
                                <p className="text-xs sm:text-sm opacity-80">Continue where you left off</p>
                                <p className="text-base sm:text-lg font-bold">{BOOK_TITLES[continuePoint.bookId]}</p>
                            </div>
                        </div>
                        <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transform group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                    {/* Book Cards */}
                    {books.map((book, index) => (
                        <BookCard
                            key={book.id}
                            {...book}
                            bookId={book.id}
                            delay={index * 0.1 + 0.2}
                            onClick={() => onSelectBook && onSelectBook(book.id)}
                            isFirstBook={index === 0}
                            hasAnyProgress={anyProgress}
                        />
                    ))}
                </div>

                {onOpenPractice && (
                    <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            { kind: 'grammar', label: 'Grammar practice', desc: 'Present and past tenses, questions, connectors.', Icon: PenLine },
                            { kind: 'vocabulary', label: 'Vocabulary builder', desc: 'The words from your units and novels.', Icon: BookOpen },
                        ].map(({ kind, label, desc, Icon }) => (
                            <button
                                key={kind}
                                onClick={() => onOpenPractice(kind)}
                                className="text-left bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4 hover:border-pink-400 hover:shadow-md transition group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center shrink-0">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-slate-900">{label}</p>
                                    <p className="text-sm text-slate-600">{desc}</p>
                                </div>
                                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-pink-600 transition" />
                            </button>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;

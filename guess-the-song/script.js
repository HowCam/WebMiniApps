/* 猜歌挑战 - 游戏逻辑脚本 */

// ============================================================================
// 在线曲库集成模块 - 支持网易云音乐等在线服务
// ============================================================================

/*
 * 网易云音乐 API 集成说明:
 * 
 * 1. 获取API访问权限:
 *    - 访问 https://music.163.com/api/ 查看官方API文档
 *    - 或使用第三方API如 Binaryify/NeteaseCloudMusicApi
 *    
 * 2. 配置API端点 (需要CORS代理或后端转发):
 *    const NET_EASE_API = {
 *      search: 'https://music.163.com/api/search/get',
 *      songDetail: 'https://music.163.com/api/song/detail',
 *      lyric: 'https://music.163.com/api/song/lyric'
 *    };
 * 
 * 3. 添加CORS代理 (开发时使用):
 *    - 在本地运行代理服务器，或使用公共CORS代理
 *    - 示例: const PROXY = 'https://cors-anywhere.herokuapp.com/';
 * 
 * 4. 真实API调用示例:
 *    async function fetchSongFromNetEase(songId) {
 *      const response = await fetch(`${PROXY}${NET_EASE_API.songDetail}?ids=[${songId}]`);
 *      const data = await response.json();
 *      return {
 *        id: data.songs[0].id,
 *        title: data.songs[0].name,
 *        artist: data.songs[0].artists[0].name,
 *        genre: '在线歌曲',
 *        hints: [`歌曲ID: ${data.songs[0].id}`, `专辑: ${data.songs[0].album.name}`],
 *        difficulty: 'medium'
 *      };
 *    }
 * 
 * 注意: 实际部署时需要处理跨域问题，建议使用后端API转发。
 */

// 在线曲库配置
const OnlineMusicLibrary = {
    // 在线模式开关 (true: 使用在线曲库, false: 使用内置曲库)
    enabled: false,
    
    // 在线曲库API端点配置 (示例)
    apiEndpoints: {
        // 网易云音乐API端点 (需要CORS代理)
        netEase: {
            search: 'https://music.163.com/api/search/get',
            songDetail: 'https://music.163.com/api/song/detail',
            lyric: 'https://music.163.com/api/song/lyric'
        },
        // 备用API (公开音乐API)
        publicApi: 'https://api.example.com/music/songs'
    },
    
    // CORS代理配置 (开发时使用)
    corsProxy: 'https://cors-anywhere.herokuapp.com/',
    
    // 在线歌曲缓存
    cachedSongs: [],
    
    // 初始化在线曲库
    async initialize() {
        if (!this.enabled) {
            console.log('在线曲库模式已禁用，使用内置曲库');
            return false;
        }
        
        try {
            console.log('正在初始化在线曲库...');
            
            // 示例: 从在线API加载热门歌曲
            // 在实际使用时，可以替换为真实的API调用
            await this.loadSampleOnlineSongs();
            
            console.log(`在线曲库初始化完成，加载了 ${this.cachedSongs.length} 首歌曲`);
            return true;
        } catch (error) {
            console.error('在线曲库初始化失败:', error);
            console.log('将回退到内置曲库');
            return false;
        }
    },
    
    // 加载示例在线歌曲 (模拟API响应)
    async loadSampleOnlineSongs() {
        // 模拟API延迟
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // 示例在线歌曲数据 (模拟从API获取)
        this.cachedSongs = [
            {
                id: 'online_1',
                title: "起风了",
                artist: "买辣椒也用券",
                year: 2018,
                genre: "流行",
                difficulty: "medium",
                hints: [
                    "这首歌是2018年的热门歌曲",
                    "歌曲改编自日本歌曲《ヤキモチ》",
                    "歌词开头是'这一路上走走停停'"
                ],
                duration: 15,
                source: "netease",
                sourceId: "1330348068"
            },
            {
                id: 'online_2',
                title: "光年之外",
                artist: "G.E.M. 邓紫棋",
                year: 2016,
                genre: "流行",
                difficulty: "medium",
                hints: [
                    "这首歌是电影《太空旅客》的中文主题曲",
                    "歌手是G.E.M.邓紫棋",
                    "歌词开头是'感受停在我发端的指尖'"
                ],
                duration: 10,
                source: "netease",
                sourceId: "449818741"
            },
            {
                id: 'online_3',
                title: "年少有为",
                artist: "李荣浩",
                year: 2018,
                genre: "流行",
                difficulty: "medium",
                hints: [
                    "这首歌是李荣浩2018年的作品",
                    "歌曲名称是'年少有为'",
                    "歌词开头是'电视一直闪'"
                ],
                duration: 10,
                source: "netease",
                sourceId: "1293886117"
            }
        ];
        
        return this.cachedSongs;
    },
    
    // 搜索在线歌曲 (示例函数)
    async searchOnlineSongs(keyword, limit = 10) {
        if (!this.enabled) {
            console.warn('在线曲库模式已禁用');
            return [];
        }
        
        try {
            // 模拟API调用
            console.log(`搜索在线歌曲: ${keyword}`);
            
            // 实际API调用示例 (需要取消注释并配置)
            /*
            const response = await fetch(
                `${this.corsProxy}${this.apiEndpoints.netEase.search}?s=${encodeURIComponent(keyword)}&type=1&limit=${limit}`,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Referer': 'https://music.163.com/'
                    }
                }
            );
            
            if (!response.ok) throw new Error('API请求失败');
            const data = await response.json();
            
            // 处理API响应
            const songs = data.result.songs.map(song => ({
                id: `netease_${song.id}`,
                title: song.name,
                artist: song.artists.map(a => a.name).join(', '),
                year: new Date(song.album.publishTime).getFullYear(),
                genre: '在线歌曲',
                difficulty: 'medium',
                hints: [`专辑: ${song.album.name}`, `时长: ${Math.floor(song.duration / 1000)}秒`],
                duration: 15,
                source: 'netease',
                sourceId: song.id.toString()
            }));
            
            return songs;
            */
            
            // 模拟返回
            await new Promise(resolve => setTimeout(resolve, 800));
            
            // 返回模拟数据
            return this.cachedSongs.filter(song => 
                song.title.includes(keyword) || 
                song.artist.includes(keyword)
            ).slice(0, limit);
            
        } catch (error) {
            console.error('搜索在线歌曲失败:', error);
            return [];
        }
    },
    
    // 获取随机在线歌曲
    async getRandomOnlineSong() {
        if (!this.enabled || this.cachedSongs.length === 0) {
            return null;
        }
        
        const randomIndex = Math.floor(Math.random() * this.cachedSongs.length);
        return this.cachedSongs[randomIndex];
    },
    
    // 切换在线/离线模式
    toggleOnlineMode(enabled) {
        this.enabled = enabled;
        console.log(`在线曲库模式已${enabled ? '启用' : '禁用'}`);
        
        if (enabled) {
            this.initialize().then(success => {
                if (success) {
                    toastr.info('在线曲库已启用，可以搜索在线歌曲！', '在线模式', { timeOut: 3000 });
                }
            });
        }
        
        return enabled;
    }
};

// ============================================================================
// 游戏状态配置
// ============================================================================

// 游戏状态
const gameState = {
    score: 0,
    currentLevel: 1,
    timer: 30,
    timerInterval: null,
    currentSongIndex: 0,
    playCount: 3,
    maxPlayCount: 3,
    totalCorrect: 0,
    totalAttempts: 0,
    hintsUsed: 0,
    gameActive: false,
    difficulty: 'medium',
    currentSong: null,
    songHistory: [],
    playerName: '匿名玩家',
    highScores: [],
    playerStats: {
        highScore: 0,
        totalCorrect: 0,
        gamesPlayed: 0
    },
    // 新增: 在线模式状态
    onlineMode: false,
    onlineSongs: []
};

// 歌曲库数据
const songsLibrary = [
    {
        id: 1,
        title: "七里香",
        artist: "周杰伦",
        year: 2004,
        genre: "华语流行",
        difficulty: "easy",
        hints: [
            "这首歌是周杰伦2004年的作品",
            "歌曲名称是一种花的香气",
            "歌词开头是'窗外的麻雀在电线杆上多嘴'"
        ],
        duration: 15
    },
    {
        id: 2,
        title: "青花瓷",
        artist: "周杰伦",
        year: 2007,
        genre: "中国风",
        difficulty: "medium",
        hints: [
            "这首歌是中国风代表作",
            "歌曲名称是一种中国传统瓷器",
            "歌词中有'天青色等烟雨而我在等你'"
        ],
        duration: 10
    },
    {
        id: 3,
        title: "告白气球",
        artist: "周杰伦",
        year: 2016,
        genre: "流行",
        difficulty: "easy",
        hints: [
            "这首歌是2016年的热门歌曲",
            "歌曲名称与爱情表白有关",
            "歌词开头是'塞纳河畔左岸的咖啡'"
        ],
        duration: 15
    },
    {
        id: 4,
        title: "夜曲",
        artist: "周杰伦",
        year: 2005,
        genre: "古典流行",
        difficulty: "hard",
        hints: [
            "这首歌获得过很多奖项",
            "歌曲名称是一种音乐体裁",
            "歌词开头是'一群嗜血的蚂蚁被腐肉所吸引'"
        ],
        duration: 5
    },
    {
        id: 5,
        title: "稻香",
        artist: "周杰伦",
        year: 2008,
        genre: "民谣",
        difficulty: "medium",
        hints: [
            "这首歌鼓励人们回到简单生活",
            "歌曲名称与乡村景色有关",
            "歌词开头是'对这个世界如果你有太多的抱怨'"
        ],
        duration: 10
    },
    {
        id: 6,
        title: "简单爱",
        artist: "周杰伦",
        year: 2001,
        genre: "流行",
        difficulty: "easy",
        hints: [
            "这首歌是周杰伦早期作品",
            "歌曲名称表达简单的爱情",
            "歌词开头是'说不上为什么我变得很主动'"
        ],
        duration: 15
    },
    {
        id: 7,
        title: "以父之名",
        artist: "周杰伦",
        year: 2003,
        genre: "古典说唱",
        difficulty: "hard",
        hints: [
            "这首歌有古典音乐元素",
            "歌曲名称与宗教有关",
            "歌词开头是'微凉的晨露沾湿黑礼服'"
        ],
        duration: 5
    },
    {
        id: 8,
        title: "晴天",
        artist: "周杰伦",
        year: 2003,
        genre: "流行摇滚",
        difficulty: "medium",
        hints: [
            "这首歌是很多人的青春回忆",
            "歌曲名称与天气有关",
            "歌词开头是'故事的小黄花从出生那年就飘着'"
        ],
        duration: 10
    },
    {
        id: 9,
        title: "不能说的秘密",
        artist: "周杰伦",
        year: 2007,
        genre: "电影原声",
        difficulty: "hard",
        hints: [
            "这首歌是电影主题曲",
            "歌曲名称有'秘密'二字",
            "歌词开头是'冷咖啡离开了杯垫'"
        ],
        duration: 5
    },
    {
        id: 10,
        title: "发如雪",
        artist: "周杰伦",
        year: 2005,
        genre: "中国风",
        difficulty: "medium",
        hints: [
            "这首歌是中国风作品",
            "歌曲名称描写头发像雪一样白",
            "歌词开头是'狼牙月伊人憔悴我举杯饮尽了风雪'"
        ],
        duration: 10
    }
];

// 难度设置
const difficultySettings = {
    easy: {
        timeLimit: 30,
        playCount: 3,
        scoreMultiplier: 10,
        songDuration: 15,
        description: "15秒片段，简单歌曲"
    },
    medium: {
        timeLimit: 25,
        playCount: 3,
        scoreMultiplier: 20,
        songDuration: 10,
        description: "10秒片段，流行歌曲"
    },
    hard: {
        timeLimit: 20,
        playCount: 2,
        scoreMultiplier: 30,
        songDuration: 5,
        description: "5秒片段，经典老歌"
    }
};

// DOM 元素
const elements = {
    score: document.getElementById('score'),
    currentLevel: document.getElementById('currentLevel'),
    timer: document.getElementById('timer'),
    correctCount: document.getElementById('correctCount'),
    songGuess: document.getElementById('songGuess'),
    submitGuess: document.getElementById('submitGuess'),
    playBtn: document.getElementById('playBtn'),
    replayBtn: document.getElementById('replayBtn'),
    hintBtn: document.getElementById('hintBtn'),
    playCount: document.getElementById('playCount'),
    currentHint: document.getElementById('currentHint'),
    historyList: document.getElementById('historyList'),
    songsGrid: document.getElementById('songsGrid'),
    nextSong: document.getElementById('nextSong'),
    resultModal: document.getElementById('resultModal'),
    gameOverModal: document.getElementById('gameOverModal'),
    closeModal: document.getElementById('closeModal'),
    continueGame: document.getElementById('continueGame'),
    restartGame: document.getElementById('restartGame'),
    viewLeaderboard: document.getElementById('viewLeaderboard'),
    playerName: document.getElementById('playerName'),
    savePlayer: document.getElementById('savePlayer'),
    playerHighScore: document.getElementById('playerHighScore'),
    playerTotalCorrect: document.getElementById('playerTotalCorrect'),
    playerGamesPlayed: document.getElementById('playerGamesPlayed'),
    highScores: document.getElementById('highScores'),
    resetScores: document.getElementById('resetScores'),
    difficultyButtons: document.querySelectorAll('.difficulty-btn'),
    songCategory: document.getElementById('songCategory'),
    songLength: document.getElementById('songLength'),
    currentTime: document.getElementById('currentTime'),
    totalTime: document.getElementById('totalTime'),
    progressBar: document.getElementById('progressBar'),
    // 新增: 在线模式控制元素
    onlineModeToggle: document.getElementById('onlineModeToggle'),
    searchOnlineBtn: document.getElementById('searchOnlineBtn'),
    onlineSearchInput: document.getElementById('onlineSearchInput'),
    onlineSongsContainer: document.getElementById('onlineSongsContainer')
};

// 初始化游戏
function initGame() {
    loadGameData();
    updateUI();
    setupEventListeners();
    generateSongCards();
    selectRandomSong();
    startTimer();
    
    // 显示欢迎消息
    toastr.success('猜歌挑战开始！听音乐片段，猜出歌曲名称。', '游戏开始', {
        timeOut: 3000,
        positionClass: 'toast-top-right'
    });
}

// 加载游戏数据
function loadGameData() {
    const savedData = localStorage.getItem('guessTheSongData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        // 加载玩家数据
        if (data.playerName) {
            gameState.playerName = data.playerName;
            elements.playerName.value = data.playerName;
        }
        
        // 加载玩家统计
        if (data.playerStats) {
            gameState.playerStats = data.playerStats;
        }
        
        // 加载高分榜
        if (data.highScores) {
            gameState.highScores = data.highScores;
        }
        
        updatePlayerStats();
        updateHighScores();
    }
}

// 保存游戏数据
function saveGameData() {
    const data = {
        playerName: gameState.playerName,
        playerStats: gameState.playerStats,
        highScores: gameState.highScores
    };
    
    localStorage.setItem('guessTheSongData', JSON.stringify(data));
}

// 更新UI
function updateUI() {
    elements.score.textContent = gameState.score;
    elements.currentLevel.textContent = gameState.currentLevel;
    elements.timer.textContent = gameState.timer;
    elements.correctCount.textContent = `${gameState.totalCorrect}/${gameState.totalAttempts}`;
    elements.playCount.textContent = gameState.playCount;
    
    // 更新玩家统计
    updatePlayerStats();
}

// 更新玩家统计
function updatePlayerStats() {
    elements.playerHighScore.textContent = gameState.playerStats.highScore;
    elements.playerTotalCorrect.textContent = gameState.playerStats.totalCorrect;
    elements.playerGamesPlayed.textContent = gameState.playerStats.gamesPlayed;
}

// 更新高分榜
function updateHighScores() {
    const highScoresList = gameState.highScores
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);
    
    elements.highScores.innerHTML = '';
    
    highScoresList.forEach((score, index) => {
        const scoreItem = document.createElement('div');
        scoreItem.className = 'score-item';
        scoreItem.textContent = `${index + 1}. ${score.name} - ${score.score}分`;
        elements.highScores.appendChild(scoreItem);
    });
}

// 设置事件监听器
function setupEventListeners() {
    // 提交答案
    elements.submitGuess.addEventListener('click', handleGuessSubmit);
    elements.songGuess.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleGuessSubmit();
        }
    });
    
    // 播放控制
    elements.playBtn.addEventListener('click', playSong);
    elements.replayBtn.addEventListener('click', replaySong);
    elements.hintBtn.addEventListener('click', showHint);
    
    // 下一首歌曲
    elements.nextSong.addEventListener('click', selectRandomSong);
    
    // 难度选择
    elements.difficultyButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 移除所有按钮的active类
            elements.difficultyButtons.forEach(btn => btn.classList.remove('active'));
            // 添加当前按钮的active类
            button.classList.add('active');
            
            // 更新难度设置
            const level = button.dataset.level;
            setDifficulty(level);
        });
    });
    
    // 弹窗控制
    elements.closeModal.addEventListener('click', () => {
        elements.resultModal.style.display = 'none';
    });
    
    elements.continueGame.addEventListener('click', () => {
        elements.resultModal.style.display = 'none';
        selectRandomSong();
    });
    
    elements.restartGame.addEventListener('click', restartGame);
    elements.viewLeaderboard.addEventListener('click', showLeaderboard);
    
    // 玩家信息
    elements.savePlayer.addEventListener('click', savePlayerName);
    
    // 重置分数
    elements.resetScores.addEventListener('click', resetScores);
    
    // 在线模式控制 (如果元素存在)
    if (elements.onlineModeToggle) {
        elements.onlineModeToggle.addEventListener('click', toggleOnlineMode);
    }
    
    if (elements.searchOnlineBtn && elements.onlineSearchInput) {
        elements.searchOnlineBtn.addEventListener('click', searchOnlineSongs);
        elements.onlineSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchOnlineSongs();
            }
        });
    }
    
    // 点击外部关闭弹窗
    window.addEventListener('click', (e) => {
        if (e.target === elements.resultModal) {
            elements.resultModal.style.display = 'none';
        }
        if (e.target === elements.gameOverModal) {
            elements.gameOverModal.style.display = 'none';
        }
    });
}

// 设置难度
function setDifficulty(level) {
    gameState.difficulty = level;
    const settings = difficultySettings[level];
    
    // 更新游戏设置
    gameState.timer = settings.timeLimit;
    gameState.maxPlayCount = settings.playCount;
    gameState.playCount = settings.playCount;
    
    // 更新UI
    elements.timer.textContent = gameState.timer;
    elements.playCount.textContent = gameState.playCount;
    
    // 更新歌曲信息
    if (gameState.currentSong) {
        elements.songLength.textContent = `片段长度: ${settings.songDuration}秒`;
    }
    
    // 显示通知
    toastr.info(`已切换到${level === 'easy' ? '简单' : level === 'medium' ? '中等' : '困难'}难度`, '难度已更改', {
        timeOut: 2000
    });
}

// 生成歌曲卡片
function generateSongCards() {
    elements.songsGrid.innerHTML = '';
    
    songsLibrary.forEach((song, index) => {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.dataset.index = index;
        
        // 检查是否已完成
        const isCompleted = gameState.songHistory.some(history => 
            history.songId === song.id && history.correct
        );
        
        if (isCompleted) {
            card.classList.add('completed');
        }
        
        card.innerHTML = `
            <div class="song-cover">
                <i class="fas fa-music"></i>
            </div>
            <div class="song-title">${song.title}</div>
            <div class="song-artist">${song.artist}</div>
            <div class="song-difficulty">${song.difficulty === 'easy' ? '简单' : song.difficulty === 'medium' ? '中等' : '困难'}</div>
        `;
        
        card.addEventListener('click', () => {
            selectSong(index);
        });
        
        elements.songsGrid.appendChild(card);
    });
}

// 选择随机歌曲
function selectRandomSong() {
    // 过滤掉最近播放过的歌曲
    const recentSongs = gameState.songHistory.slice(-3).map(history => history.songId);
    const availableSongs = songsLibrary.filter(song => !recentSongs.includes(song.id));
    
    // 如果所有歌曲都播放过，重置过滤
    const songsToUse = availableSongs.length > 0 ? availableSongs : songsLibrary;
    
    const randomIndex = Math.floor(Math.random() * songsToUse.length);
    const songIndex = songsLibrary.findIndex(song => song.id === songsToUse[randomIndex].id);
    
    selectSong(songIndex);
}

// 选择歌曲
function selectSong(index) {
    // 重置播放次数
    gameState.playCount = gameState.maxPlayCount;
    
    // 更新当前歌曲
    gameState.currentSong = songsLibrary[index];
    gameState.currentSongIndex = index;
    
    // 更新歌曲信息显示
    elements.songCategory.textContent = gameState.currentSong.genre;
    
    // 更新难度对应的片段长度
    const settings = difficultySettings[gameState.difficulty];
    elements.songLength.textContent = `片段长度: ${settings.songDuration}秒`;
    elements.totalTime.textContent = `0:${settings.songDuration.toString().padStart(2, '0')}`;
    
    // 重置提示
    elements.currentHint.textContent = "暂无提示，点击'提示'按钮获取提示";
    
    // 重置进度条
    elements.progressBar.style.width = '0%';
    elements.currentTime.textContent = '0:00';
    
    // 更新歌曲卡片状态
    updateSongCards();
    
    // 重置计时器
    resetTimer();
    
    // 增加尝试计数
    gameState.totalAttempts++;
    updateUI();
    
    // 显示通知
    toastr.info('新歌曲已准备好！点击播放按钮开始听歌。', '新挑战', {
        timeOut: 2000
    });
}

// 更新歌曲卡片
function updateSongCards() {
    const cards = document.querySelectorAll('.song-card');
    cards.forEach((card, index) => {
        card.classList.remove('active');
        
        // 检查是否已完成
        const song = songsLibrary[index];
        const isCompleted = gameState.songHistory.some(history => 
            history.songId === song.id && history.correct
        );
        
        if (isCompleted) {
            card.classList.add('completed');
        } else {
            card.classList.remove('completed');
        }
        
        if (index === gameState.currentSongIndex) {
            card.classList.add('active');
        }
    });
}

// 播放歌曲
function playSong() {
    if (gameState.playCount <= 0) {
        toastr.error('播放次数已用完！', '提示', {
            timeOut: 2000
        });
        return;
    }
    
    // 减少播放次数
    gameState.playCount--;
    elements.playCount.textContent = gameState.playCount;
    
    // 模拟播放进度
    simulatePlayback();
    
    // 更新播放按钮状态
    elements.playBtn.disabled = true;
    elements.playBtn.innerHTML = '<i class="fas fa-pause"></i> 播放中...';
    
    // 3秒后恢复按钮状态
    setTimeout(() => {
        elements.playBtn.disabled = false;
        elements.playBtn.innerHTML = '<i class="fas fa-play"></i> 播放片段';
    }, 3000);
    
    // 如果播放次数用完，禁用按钮
    if (gameState.playCount <= 0) {
        elements.playBtn.disabled = true;
        elements.playBtn.style.opacity = '0.5';
    }
}

// 重新播放
function replaySong() {
    if (gameState.playCount <= 0) {
        toastr.error('播放次数已用完！', '提示', {
            timeOut: 2000
        });
        return;
    }
    
    playSong();
}

// 模拟播放进度
function simulatePlayback() {
    const settings = difficultySettings[gameState.difficulty];
    const duration = settings.songDuration;
    let progress = 0;
    
    const interval = setInterval(() => {
        progress += 100 / (duration * 10); // 每100ms更新一次
        
        if (progress >= 100) {
            clearInterval(interval);
            elements.progressBar.style.width = '100%';
            elements.currentTime.textContent = `0:${duration.toString().padStart(2, '0')}`;
        } else {
            elements.progressBar.style.width = `${progress}%`;
            
            // 计算当前时间
            const currentSeconds = Math.floor((progress / 100) * duration);
            const minutes = Math.floor(currentSeconds / 60);
            const seconds = currentSeconds % 60;
            elements.currentTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
    }, 100);
}

// 显示提示
function showHint() {
    if (!gameState.currentSong) {
        toastr.warning('请先选择一首歌曲！', '提示', {
            timeOut: 2000
        });
        return;
    }
    
    // 扣分
    gameState.score = Math.max(0, gameState.score - 5);
    gameState.hintsUsed++;
    
    // 更新分数显示
    elements.score.textContent = gameState.score;
    
    // 获取随机提示
    const hintIndex = Math.floor(Math.random() * gameState.currentSong.hints.length);
    const hint = gameState.currentSong.hints[hintIndex];
    
    // 显示提示
    elements.currentHint.textContent = hint;
    
    // 显示通知
    toastr.warning('使用了提示，扣5分！', '提示已使用', {
        timeOut: 2000
    });
}

// 处理答案提交
function handleGuessSubmit() {
    const guess = elements.songGuess.value.trim();
    
    if (!guess) {
        toastr.warning('请输入歌曲名称！', '提示', {
            timeOut: 2000
        });
        return;
    }
    
    if (!gameState.currentSong) {
        toastr.warning('请先选择一首歌曲！', '提示', {
            timeOut: 2000
        });
        return;
    }
    
    // 检查答案（简单匹配：包含歌曲名称或歌手）
    const correctTitle = gameState.currentSong.title.toLowerCase();
    const correctArtist = gameState.currentSong.artist.toLowerCase();
    const userGuess = guess.toLowerCase();
    
    const isCorrect = userGuess.includes(correctTitle) || 
                     correctTitle.includes(userGuess) ||
                     userGuess.includes(correctArtist);
    
    // 添加到历史记录
    addToHistory(guess, isCorrect);
    
    if (isCorrect) {
        handleCorrectGuess();
    } else {
        handleIncorrectGuess();
    }
    
    // 清空输入框
    elements.songGuess.value = '';
}

// 处理正确答案
function handleCorrectGuess() {
    // 计算得分
    const settings = difficultySettings[gameState.difficulty];
    const baseScore = settings.scoreMultiplier;
    const timeBonus = Math.floor(gameState.timer / 5) * 5; // 时间剩余奖励
    const playBonus = gameState.playCount * 3; // 剩余播放次数奖励
    const totalScore = baseScore + timeBonus + playBonus;
    
    // 更新分数
    gameState.score += totalScore;
    gameState.totalCorrect++;
    gameState.currentLevel++;
    
    // 添加到歌曲历史
    gameState.songHistory.push({
        songId: gameState.currentSong.id,
        correct: true,
        timestamp: new Date().toISOString()
    });
    
    // 更新UI
    updateUI();
    updateSongCards();
    
    // 显示结果弹窗
    showResultModal(true, totalScore);
    
    // 检查是否更新最高分
    if (gameState.score > gameState.playerStats.highScore) {
        gameState.playerStats.highScore = gameState.score;
        updatePlayerStats();
    }
    
    // 保存游戏数据
    saveGameData();
}

// 处理错误答案
function handleIncorrectGuess() {
    // 显示结果弹窗
    showResultModal(false, 0);
    
    // 添加到歌曲历史
    gameState.songHistory.push({
        songId: gameState.currentSong.id,
        correct: false,
        timestamp: new Date().toISOString()
    });
    
    // 更新歌曲卡片
    updateSongCards();
}

// 添加到历史记录
function addToHistory(guess, isCorrect) {
    const historyItem = document.createElement('div');
    historyItem.className = `history-item ${isCorrect ? 'correct' : 'incorrect'}`;
    
    historyItem.innerHTML = `
        <div class="history-song">${guess}</div>
        <div class="history-status ${isCorrect ? 'correct' : 'incorrect'}">
            ${isCorrect ? '✓ 正确' : '✗ 错误'} - ${gameState.currentSong.title} (${gameState.currentSong.artist})
        </div>
    `;
    
    // 移除"暂无记录"提示
    const emptyElement = elements.historyList.querySelector('.history-empty');
    if (emptyElement) {
        emptyElement.remove();
    }
    
    // 添加到列表顶部
    elements.historyList.insertBefore(historyItem, elements.historyList.firstChild);
    
    // 限制历史记录数量
    const historyItems = elements.historyList.querySelectorAll('.history-item');
    if (historyItems.length > 5) {
        historyItems[historyItems.length - 1].remove();
    }
}

// 显示结果弹窗
function showResultModal(isCorrect, scoreEarned) {
    const modal = elements.resultModal;
    const icon = modal.querySelector('#resultIcon');
    const title = modal.querySelector('#resultTitle');
    const message = modal.querySelector('#resultMessage');
    const resultScore = modal.querySelector('#resultScore');
    const resultTime = modal.querySelector('#resultTime');
    const resultPlays = modal.querySelector('#resultPlays');
    
    if (isCorrect) {
        icon.innerHTML = '<i class="fas fa-check-circle success"></i>';
        title.textContent = '恭喜！猜对了！';
        message.innerHTML = `你猜对了歌曲: <span class="song-name">"${gameState.currentSong.title}"</span>`;
        resultScore.textContent = `+${scoreEarned}`;
        resultScore.style.color = '#4CAF50';
    } else {
        icon.innerHTML = '<i class="fas fa-times-circle error"></i>';
        title.textContent = '哎呀，猜错了！';
        message.innerHTML = `正确答案是: <span class="song-name">"${gameState.currentSong.title}" - ${gameState.currentSong.artist}</span>`;
        resultScore.textContent = '+0';
        resultScore.style.color = '#ff416c';
    }
    
    resultTime.textContent = `${gameState.timer}秒`;
    resultPlays.textContent = `${gameState.maxPlayCount - gameState.playCount}次`;
    
    modal.style.display = 'flex';
}

// 显示游戏结束弹窗
function showGameOverModal() {
    const modal = elements.gameOverModal;
    const finalScore = modal.querySelector('#finalScore');
    const finalCorrect = modal.querySelector('#finalCorrect');
    const finalAttempts = modal.querySelector('#finalAttempts');
    const finalHints = modal.querySelector('#finalHints');
    
    finalScore.textContent = gameState.score;
    finalCorrect.textContent = gameState.totalCorrect;
    finalAttempts.textContent = gameState.totalAttempts;
    finalHints.textContent = gameState.hintsUsed;
    
    modal.style.display = 'flex';
    
    // 更新玩家统计
    gameState.playerStats.totalCorrect += gameState.totalCorrect;
    gameState.playerStats.gamesPlayed++;
    
    // 检查是否进入高分榜
    if (gameState.score > 0) {
        gameState.highScores.push({
            name: gameState.playerName,
            score: gameState.score,
            date: new Date().toISOString()
        });
        
        // 排序并保留前10名
        gameState.highScores.sort((a, b) => b.score - a.score);
        if (gameState.highScores.length > 10) {
            gameState.highScores = gameState.highScores.slice(0, 10);
        }
        
        updateHighScores();
    }
    
    // 保存游戏数据
    saveGameData();
}

// 开始计时器
function startTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    
    gameState.timerInterval = setInterval(() => {
        if (gameState.timer > 0) {
            gameState.timer--;
            elements.timer.textContent = gameState.timer;
            
            // 时间警告
            if (gameState.timer <= 10) {
                elements.timer.classList.add('pulse');
            }
        } else {
            // 时间到，游戏结束
            clearInterval(gameState.timerInterval);
            showGameOverModal();
        }
    }, 1000);
}

// 重置计时器
function resetTimer() {
    const settings = difficultySettings[gameState.difficulty];
    gameState.timer = settings.timeLimit;
    elements.timer.textContent = gameState.timer;
    elements.timer.classList.remove('pulse');
    
    // 重新开始计时器
    startTimer();
}

// 重新开始游戏
function restartGame() {
    // 重置游戏状态
    gameState.score = 0;
    gameState.currentLevel = 1;
    gameState.totalCorrect = 0;
    gameState.totalAttempts = 0;
    gameState.hintsUsed = 0;
    gameState.songHistory = [];
    
    // 重置难度设置
    const currentDifficulty = gameState.difficulty;
    setDifficulty(currentDifficulty);
    
    // 关闭弹窗
    elements.gameOverModal.style.display = 'none';
    
    // 更新UI
    updateUI();
    
    // 生成新的歌曲
    selectRandomSong();
    
    // 显示通知
    toastr.success('游戏已重新开始！', '新游戏', {
        timeOut: 2000
    });
}

// 显示排行榜
function showLeaderboard() {
    toastr.info('高分榜已更新！', '排行榜', {
        timeOut: 2000
    });
}

// ============================================================================
// 在线模式相关函数
// ============================================================================

/**
 * 切换在线/离线模式
 * 说明：此函数控制是否使用在线曲库（如网易云音乐）
 * 用法：点击页面上的"在线模式"切换按钮
 */
function toggleOnlineMode() {
    gameState.onlineMode = !gameState.onlineMode;
    
    // 更新在线曲库状态
    const enabled = OnlineMusicLibrary.toggleOnlineMode(gameState.onlineMode);
    
    if (enabled) {
        toastr.success('在线模式已启用！可以从在线曲库选择歌曲。', '在线模式', {
            timeOut: 3000
        });
        
        // 如果在线歌曲容器存在，显示它
        if (elements.onlineSongsContainer) {
            elements.onlineSongsContainer.style.display = 'block';
        }
    } else {
        toastr.info('已切换回离线模式，使用内置歌曲库。', '离线模式', {
            timeOut: 3000
        });
        
        // 隐藏在线歌曲容器
        if (elements.onlineSongsContainer) {
            elements.onlineSongsContainer.style.display = 'none';
        }
    }
    
    // 更新按钮状态
    if (elements.onlineModeToggle) {
        elements.onlineModeToggle.innerHTML = gameState.onlineMode ? 
            '<i class="fas fa-wifi"></i> 在线模式 (已启用)' :
            '<i class="fas fa-download"></i> 在线模式 (已禁用)';
        
        elements.onlineModeToggle.classList.toggle('active', gameState.onlineMode);
    }
}

/**
 * 搜索在线歌曲
 * 说明：使用网易云音乐API搜索在线歌曲
 * 用法：在搜索框中输入关键词，点击搜索按钮或按Enter键
 * 
 * 实际部署时注意事项：
 * 1. 需要处理跨域问题（建议使用后端API转发）
 * 2. 需要网易云音乐API访问权限
 * 3. 需要CORS代理（开发时）
 */
async function searchOnlineSongs() {
    const keyword = elements.onlineSearchInput ? elements.onlineSearchInput.value.trim() : '';
    
    if (!keyword) {
        toastr.warning('请输入搜索关键词！', '搜索提示', {
            timeOut: 2000
        });
        return;
    }
    
    if (!gameState.onlineMode) {
        toastr.warning('请先启用在线模式！', '模式提示', {
            timeOut: 2000
        });
        return;
    }
    
    // 显示加载状态
    toastr.info(`正在搜索: "${keyword}"...`, '搜索中', {
        timeOut: 2000
    });
    
    try {
        // 搜索在线歌曲
        const songs = await OnlineMusicLibrary.searchOnlineSongs(keyword, 8);
        
        if (songs.length === 0) {
            toastr.warning(`未找到与"${keyword}"相关的歌曲`, '搜索结果', {
                timeOut: 3000
            });
            
            // 清空显示区域
            if (elements.onlineSongsContainer) {
                elements.onlineSongsContainer.innerHTML = '<div class="no-results">未找到相关歌曲</div>';
            }
            return;
        }
        
        // 显示搜索结果
        displayOnlineSongs(songs);
        
        toastr.success(`找到 ${songs.length} 首相关歌曲`, '搜索完成', {
            timeOut: 2000
        });
        
    } catch (error) {
        console.error('搜索歌曲失败:', error);
        toastr.error('搜索失败，请检查网络连接或稍后重试', '搜索错误', {
            timeOut: 3000
        });
    }
}

/**
 * 显示在线歌曲列表
 * 说明：在页面上显示搜索到的在线歌曲
 * @param {Array} songs - 歌曲数组
 */
function displayOnlineSongs(songs) {
    if (!elements.onlineSongsContainer) {
        console.warn('在线歌曲容器元素不存在');
        return;
    }
    
    // 清空容器
    elements.onlineSongsContainer.innerHTML = '';
    
    // 创建标题
    const title = document.createElement('h3');
    title.className = 'online-songs-title';
    title.innerHTML = '<i class="fas fa-cloud"></i> 在线歌曲搜索结果';
    elements.onlineSongsContainer.appendChild(title);
    
    // 创建歌曲网格
    const grid = document.createElement('div');
    grid.className = 'online-songs-grid';
    
    songs.forEach((song, index) => {
        const card = document.createElement('div');
        card.className = 'online-song-card';
        card.dataset.songId = song.id;
        
        card.innerHTML = `
            <div class="online-song-cover">
                <i class="fas fa-music"></i>
                <span class="online-badge">在线</span>
            </div>
            <div class="online-song-title">${song.title}</div>
            <div class="online-song-artist">${song.artist}</div>
            <div class="online-song-info">
                <span class="song-year">${song.year || '未知年份'}</span>
                <span class="song-genre">${song.genre || '流行'}</span>
            </div>
            <button class="select-online-song" data-index="${index}">
                <i class="fas fa-play-circle"></i> 选择此歌曲
            </button>
        `;
        
        // 添加选择事件
        const selectBtn = card.querySelector('.select-online-song');
        selectBtn.addEventListener('click', () => {
            selectOnlineSong(song);
        });
        
        grid.appendChild(card);
    });
    
    elements.onlineSongsContainer.appendChild(grid);
}

/**
 * 选择在线歌曲
 * 说明：将在线歌曲设置为当前游戏歌曲
 * @param {Object} song - 歌曲对象
 */
function selectOnlineSong(song) {
    if (!gameState.onlineMode) {
        toastr.warning('在线模式未启用，无法选择在线歌曲', '模式提示', {
            timeOut: 2000
        });
        return;
    }
    
    // 将在线歌曲转换为游戏可用的格式
    const gameSong = {
        id: song.id,
        title: song.title,
        artist: song.artist,
        year: song.year || 2020,
        genre: song.genre || '在线歌曲',
        difficulty: song.difficulty || 'medium',
        hints: song.hints || [
            `这是一首在线歌曲: ${song.title}`,
            `歌手: ${song.artist}`,
            `来源: ${song.source || '在线曲库'}`
        ],
        duration: song.duration || 10,
        source: song.source || 'online',
        sourceId: song.sourceId || song.id
    };
    
    // 设置为当前歌曲
    gameState.currentSong = gameSong;
    gameState.playCount = gameState.maxPlayCount;
    
    // 更新UI
    elements.songCategory.textContent = gameSong.genre;
    elements.currentHint.textContent = "暂无提示，点击'提示'按钮获取提示";
    
    // 重置进度条
    elements.progressBar.style.width = '0%';
    elements.currentTime.textContent = '0:00';
    
    // 显示成功消息
    toastr.success(`已选择在线歌曲: "${song.title}"`, '歌曲已选择', {
        timeOut: 2000
    });
    
    // 重置计时器
    resetTimer();
    
    // 隐藏在线歌曲容器
    if (elements.onlineSongsContainer) {
        elements.onlineSongsContainer.style.display = 'none';
    }
}

/**
 * 使用在线歌曲进行游戏
 * 说明：从在线曲库随机选择一首歌曲开始游戏
 */
async function playWithOnlineSong() {
    if (!gameState.onlineMode) {
        toastr.warning('请先启用在线模式！', '模式提示', {
            timeOut: 2000
        });
        return;
    }
    
    toastr.info('正在从在线曲库选择歌曲...', '加载中', {
        timeOut: 1500
    });
    
    try {
        const song = await OnlineMusicLibrary.getRandomOnlineSong();
        
        if (!song) {
            toastr.warning('在线曲库中没有歌曲，请先搜索或启用在线模式', '提示', {
                timeOut: 3000
            });
            return;
        }
        
        selectOnlineSong(song);
        
    } catch (error) {
        console.error('获取在线歌曲失败:', error);
        toastr.error('获取在线歌曲失败，请检查网络连接', '错误', {
            timeOut: 3000
        });
    }
}

// 保存玩家姓名
function savePlayerName() {
    const name = elements.playerName.value.trim();
    
    if (!name) {
        toastr.warning('请输入玩家姓名！', '提示', {
            timeOut: 2000
        });
        return;
    }
    
    gameState.playerName = name;
    
    toastr.success(`玩家姓名已保存为: ${name}`, '保存成功', {
        timeOut: 2000
    });
    
    saveGameData();
}

// 重置分数
function resetScores() {
    if (confirm('确定要重置所有分数和排行榜吗？此操作不可撤销。')) {
        gameState.highScores = [];
        gameState.playerStats = {
            highScore: 0,
            totalCorrect: 0,
            gamesPlayed: 0
        };
        
        updateHighScores();
        updatePlayerStats();
        
        localStorage.removeItem('guessTheSongData');
        
        toastr.success('所有分数和排行榜已重置！', '重置完成', {
            timeOut: 2000
        });
    }
}

// 初始化Toastr
toastr.options = {
    closeButton: true,
    progressBar: true,
    positionClass: 'toast-top-right',
    preventDuplicates: true,
    newestOnTop: true,
    timeOut: 3000
};

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', initGame);

// 导出游戏对象供调试使用
window.game = gameState;
window.OnlineMusicLibrary = OnlineMusicLibrary; // 导出在线曲库供调试
